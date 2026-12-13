"use client";

import { useEffect, useRef, useState } from "react";

import RoboMascot, { RoboAvatar } from "@/components/RoboMascot";

const QUICK_REPLIES = [
  "Where is my booking?",
  "Baggage allowance",
  "Change my flight",
  "Talk to a human",
];

const WELCOME = {
  role: "assistant",
  text: "Hey, I'm Tiko — your gotribo travel robo. Ask me about bookings, flights, baggage, changes or refunds.",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const SESSION_KEY = "gotribo-chat-session";

function readSessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id =
        globalThis.crypto?.randomUUID?.() ??
        `s-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
}

async function requestReply(message, history, signal) {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, sessionId: readSessionId() }),
    signal,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.message || "I could not reach the travel team just now. Please try again."
    );
  }
  return data.reply;
}

function CloseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function SendIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

let nextId = 1;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 0, ...WELCOME }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const pendingRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => () => {
    pendingRef.current?.abort();
  }, []);

  async function send(text) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const history = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.text }));

    setMessages((prev) => [...prev, { id: nextId++, role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);

    const controller = new AbortController();
    pendingRef.current = controller;

    let reply;
    try {
      reply = await requestReply(trimmed, history, controller.signal);
    } catch (err) {
      reply =
        err.message ||
        "I could not reach the travel team just now. Please try again in a moment.";
    } finally {
      setTyping(false);
      pendingRef.current = null;
    }

    setMessages((prev) => [
      ...prev,
      { id: nextId++, role: "assistant", text: reply },
    ]);
  }

  const showQuickReplies = messages.length === 1 && !typing;

  return (
    <>
      <RoboMascot open={open} onToggle={() => setOpen((v) => !v)} />

      {/* Panel */}
      {open && (
        <div
          id="gotribo-chat-panel"
          role="dialog"
          aria-label="gotribo travel support"
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
          className="chat-widget-enter fixed bottom-4 right-4 z-[60] flex h-[520px] max-h-[calc(100dvh-2rem)] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white font-heading shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] sm:bottom-6 sm:right-6"
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5 text-slate-900">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-50 ring-1 ring-slate-200">
              <RoboAvatar className="h-7 w-7" mood="happy" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-heading text-sm font-semibold tracking-tight">Tiko · travel robo</p>
              <p className="truncate text-xs text-slate-500">Online · ready for takeoff</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-white px-4 py-4"
          >
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && (
                  <div className="mr-2 mt-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <RoboAvatar className="h-5 w-5" />
                  </div>
                )}
                <p
                  className={`chat-message-enter max-w-[80%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-md bg-slate-900 text-white"
                      : "rounded-bl-md bg-slate-100 text-slate-700"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                  <RoboAvatar className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                </div>
              </div>
            )}

            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="relative bg-white px-3 pb-3 pt-4"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#2f27ce]/55 to-transparent"
            />
            <div className="flex items-end gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your trip…"
                aria-label="Message"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              Powered by gotribo AI · Tiko can make mistakes
            </p>
          </form>
        </div>
      )}
    </>
  );
}
