/**
 * Free-model pool across Groq, Google Gemini and OpenRouter.
 *
 * Order matters: the first model in the list is tried first. On a 429,
 * an exhausted quota or a dead model, the next entry is tried.
 */

export const PROVIDERS = {
  groq: {
    name: "groq",
    envKey: "GROQ_API_KEY",
    url: "https://api.groq.com/openai/v1/chat/completions",
    models: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"],
  },
  gemini: {
    name: "gemini",
    envKey: "GEMINI_API_KEY",
    url: "https://generativelanguage.googleapis.com/v1beta/models",
    models: ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.5-flash", "gemma-4-31b-it"],
  },
  openrouter: {
    name: "openrouter",
    envKey: "OPENROUTER_API_KEY",
    url: "https://openrouter.ai/api/v1/chat/completions",
    models: ["google/gemma-4-31b-it:free", "google/gemma-4-26b-a4b-it:free", "meta/muse-ember-1.1:free"],
  },
};

/** Flat fallback chain: [{ provider, model, key }] in try order. */
export function buildModelChain() {
  const chain = [];
  for (const provider of Object.values(PROVIDERS)) {
    const key = process.env[provider.envKey]?.trim();
    if (!key) continue;
    for (const model of provider.models) {
      chain.push({ provider: provider.name, model, key });
    }
  }
  return chain;
}
