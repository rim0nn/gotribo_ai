import { PROVIDERS, buildModelChain } from "./providers.js";

/**
 * In-memory cooldown table keyed by "<provider>:<model>".
 * A model that answers 429 / quota / dead is skipped until `until`.
 */
const cooldowns = new Map();

const MAX_WAIT_MS = 20_000; // longest single wait while every model is refilling
const WAIT_BUDGET_MS = 90_000; // total time a request may spend waiting for a refill
const REQUEST_TIMEOUT_MS = 30_000;

function now() {
  return Date.now();
}

function setCooldown(key, ms, reason) {
  const until = now() + ms;
  cooldowns.set(key, until);
  const wait = Math.ceil(ms / 1000);
  console.warn(`[ai] ${key} cooling down for ${wait}s (${reason})`);
}

function cooldownLeft(key) {
  const until = cooldowns.get(key);
  if (!until) return 0;
  const left = until - now();
  if (left <= 0) {
    cooldowns.delete(key);
    return 0;
  }
  return left;
}

/** Read a retry delay from a header or an error message ("retry after 30s", "retryDelay": "31s"). */
function parseRetryAfter(text, headers) {
  const header = headers?.get?.("retry-after");
  if (header) {
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000;
  }

  const source = String(text || "");
  const seconds = source.match(/retry(?:Delay)?"?\s*[:=]?\s*"?(\d+(?:\.\d+)?)\s*s/i);
  if (seconds) return Math.min(Number(seconds[1]) * 1000, 15 * 60_000);

  const clock = source.match(/retry(?: after)?\s*(\d+)h(\d+)m(\d+)?s?/i);
  if (clock) {
    const h = Number(clock[1]);
    const m = Number(clock[2]);
    const s = Number(clock[3] || 0);
    return Math.min((h * 3600 + m * 60 + s) * 1000, 15 * 60_000);
  }

  const minutes = source.match(/retry(?:\s+after)?\s*(\d+)\s*m(?:in)?/i);
  if (minutes) return Math.min(Number(minutes[1]) * 60_000, 15 * 60_000);

  return null;
}

/** Decide if this failure means "this model is used up right now". */
function classify(status, body) {
  const text = (body || "").toLowerCase();

  if (status === 401 || status === 403) return "auth";
  if (status === 402) return "quota";
  if (status === 429) return "rate";
  if (status === 404) return "missing";
  if (status >= 500) return "server";

  if (/rate.?limit|too many requests|tokens per|token quota|quota|exhausted|resource_exhausted|credit|usage limit/.test(text)) {
    return "quota";
  }
  if (/not found|does not exist|decommissioned|no longer available|deprecated/.test(text)) {
    return "missing";
  }
  if (status >= 400) return "bad_request";

  return null;
}

function cooldownFor(kind, retryAfter) {
  switch (kind) {
    case "auth":
      return 60 * 60_000; // a bad key will not heal soon; skip for an hour
    case "missing":
      return 10 * 60_000;
    case "rate":
    case "quota":
      return retryAfter ?? 60_000;
    case "server":
      return 15_000;
    default:
      return 5_000;
  }
}

async function postJson(url, headers, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const raw = await res.text();
  let json = null;
  try {
    json = raw ? JSON.parse(raw) : null;
  } catch {
    // keep raw text for the error message
  }
  return { res, raw, json };
}

async function callGroqOrOpenRouter({ key, model }, url, messages, options) {
  const headers = { Authorization: `Bearer ${key}` };
  if (url.includes("openrouter.ai")) {
    headers["HTTP-Referer"] = process.env.CLIENT_ORIGIN?.split(",")[0] || "http://localhost:3000";
    headers["X-Title"] = "gotribo AI";
  }

  const { res, raw, json } = await postJson(
    url,
    headers,
    {
      model,
      messages,
      temperature: options.temperature,
      max_tokens: options.maxTokens,
    }
  );

  const text = json?.choices?.[0]?.message?.content?.trim();
  if (!res.ok) {
    const err = new Error(raw.slice(0, 400) || `HTTP ${res.status}`);
    err.status = res.status;
    err.body = raw;
    err.headers = res.headers;
    throw err;
  }
  if (!text) {
    const err = new Error("Empty completion");
    err.status = 502;
    err.body = raw;
    throw err;
  }
  return text;
}

async function callGemini({ key, model }, baseUrl, messages, options) {
  const system = messages
    .filter((m) => m.role === "system")
    .map((m) => m.content)
    .join("\n\n");

  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  const url = `${baseUrl}/${model}:generateContent?key=${encodeURIComponent(key)}`;
  const { res, raw, json } = await postJson(url, {}, {
    contents,
    ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
    generationConfig: {
      temperature: options.temperature,
      maxOutputTokens: options.maxTokens,
    },
  });

  const text = json?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text)
    .filter(Boolean)
    .join("")
    .trim();

  if (!res.ok) {
    const err = new Error(json?.error?.message || raw.slice(0, 400) || `HTTP ${res.status}`);
    err.status = res.status;
    err.body = raw;
    err.headers = res.headers;
    throw err;
  }
  if (!text) {
    const err = new Error("Empty completion");
    err.status = 502;
    err.body = raw;
    throw err;
  }
  return text;
}

function callModel(entry, messages, options) {
  const provider = PROVIDERS[entry.provider];
  if (entry.provider === "gemini") return callGemini(entry, provider.url, messages, options);
  return callGroqOrOpenRouter(entry, provider.url, messages, options);
}

/**
 * Ask the first healthy free model. On rate limits, quota errors and dead
 * models, move to the next one. When every model is cooling down, wait for
 * the soonest refill and start again.
 *
 * @returns {Promise<{ text: string, provider: string, model: string, attempts: number }>}
 */
export async function generateReply(messages, options = {}) {
  const chain = buildModelChain();
  if (chain.length === 0) {
    const err = new Error("No AI provider keys are configured");
    err.status = 503;
    throw err;
  }

  const opts = {
    temperature: options.temperature ?? 0.5,
    maxTokens: options.maxTokens ?? 700,
  };

  const deadline = now() + WAIT_BUDGET_MS;
  let attempts = 0;
  let lastError = null;

  while (now() < deadline) {
    // Healthy models first, then the ones that refill soonest.
    const healthy = chain.filter((e) => cooldownLeft(`${e.provider}:${e.model}`) === 0);
    const candidates = healthy.length > 0 ? healthy : [...chain].sort(
      (a, b) =>
        cooldownLeft(`${a.provider}:${a.model}`) - cooldownLeft(`${b.provider}:${b.model}`)
    );

    for (const entry of candidates) {
      const key = `${entry.provider}:${entry.model}`;
      const wait = cooldownLeft(key);
      if (wait > 0) continue;

      attempts += 1;
      try {
        const text = await callModel(entry, messages, opts);
        cooldowns.delete(key);
        if (attempts > 1) console.log(`[ai] reply from ${key} after ${attempts} attempts`);
        return { text, provider: entry.provider, model: entry.model, attempts };
      } catch (err) {
        lastError = err;
        const kind = classify(err.status, err.body || err.message);
        const retryAfter = parseRetryAfter(err.body || err.message, err.headers);
        const ms = cooldownFor(kind, retryAfter);

        if (kind === "bad_request") {
          // The request itself is bad; another model may still accept it,
          // so cool this one down only briefly.
          setCooldown(key, 30_000, `bad request: ${err.message.slice(0, 80)}`);
        } else {
          setCooldown(key, ms, `${err.status || "network"} ${kind || "error"}`);
        }
      }
    }

    // Every model is cooling down. Wait for the first refill, then retry.
    const soonest = Math.min(
      ...chain.map((e) => {
        const left = cooldownLeft(`${e.provider}:${e.model}`);
        return left === 0 ? 0 : left;
      })
    );
    if (soonest === 0) continue; // a model just came back within this pass
    if (now() + soonest > deadline) break;

    const nap = Math.min(soonest, MAX_WAIT_MS);
    console.log(`[ai] all models limited, waiting ${Math.ceil(nap / 1000)}s for a refill`);
    await new Promise((resolve) => setTimeout(resolve, nap + 250));
  }

  const err = new Error(
    "All free AI models are rate limited right now. Please try again in a moment."
  );
  err.status = 503;
  err.cause = lastError;
  throw err;
}

/** For debugging: which models are cooling down and for how long. */
export function poolStatus() {
  return buildModelChain().map((e) => {
    const key = `${e.provider}:${e.model}`;
    return { ...e, key: undefined, cooldownMs: cooldownLeft(key) };
  });
}
