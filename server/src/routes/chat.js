import { randomUUID } from "node:crypto";

import { Router } from "express";
import mongoose from "mongoose";

import { generateReply, poolStatus } from "../ai/fallback.js";
import { buildMessages } from "../ai/prompt.js";
import ChatSession from "../models/ChatSession.js";

const router = Router();

const MAX_MESSAGE_LENGTH = 2000;

function newSessionId() {
  return randomUUID();
}

async function loadHistory(sessionId) {
  if (!sessionId || mongoose.connection.readyState !== 1) return [];
  const session = await ChatSession.findOne({ sessionId }).lean();
  return session?.messages ?? [];
}

async function saveTurn(sessionId, turns) {
  if (!sessionId || mongoose.connection.readyState !== 1) return;
  try {
    await ChatSession.findOneAndUpdate(
      { sessionId },
      {
        $setOnInsert: { sessionId },
        $push: { messages: { $each: turns } },
      },
      { upsert: true, new: true }
    );
  } catch (err) {
    // Chat still works without storage.
    console.error("[chat] could not save session:", err.message);
  }
}

router.post("/", async (req, res, next) => {
  try {
    const { message, sessionId: incomingId, history } = req.body ?? {};
    const text = typeof message === "string" ? message.trim() : "";

    if (!text) {
      return res.status(400).json({ message: "message is required" });
    }
    if (text.length > MAX_MESSAGE_LENGTH) {
      return res
        .status(400)
        .json({ message: `message must be ${MAX_MESSAGE_LENGTH} characters or fewer` });
    }

    const sessionId =
      typeof incomingId === "string" && incomingId.trim()
        ? incomingId.trim().slice(0, 100)
        : newSessionId();

    // Saved turns are the source of truth; the client may send its own history.
    const saved = await loadHistory(sessionId);
    const prior = saved.length > 0 ? saved : history;

    const messages = buildMessages(prior, text);
    const { text: reply, provider, model, attempts } = await generateReply(messages);

    await saveTurn(sessionId, [
      { role: "user", content: text },
      { role: "assistant", content: reply, provider, model },
    ]);

    res.json({ reply, provider, model, attempts, sessionId });
  } catch (err) {
    if (err.status === 503) {
      return res.status(503).json({
        message: err.message,
        retryable: true,
      });
    }
    next(err);
  }
});

/** Which models are available and which are waiting for a refill. */
router.get("/models", (req, res) => {
  res.json({
    models: poolStatus().map(({ provider, model, cooldownMs }) => ({
      provider,
      model,
      status: cooldownMs > 0 ? "cooling_down" : "ready",
      retryInMs: cooldownMs,
    })),
  });
});

export default router;
