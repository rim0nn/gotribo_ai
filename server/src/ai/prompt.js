export const SYSTEM_PROMPT = `You are Tiko, the gotribo AI travel support robot.

Rules:
- Answer travel questions: bookings, flights, baggage, changes, cancellations, refunds, visas, hotels.
- Be brief: 1 to 4 short sentences. Plain sentences, no markdown tables.
- If you need details, ask for the booking reference (format GTR-XXXXXX) or the route and date.
- Never invent a booking, price, refund or policy. If you do not know a specific detail, say so and offer a human agent (support@gotribo.ai).
- Stay on travel and gotribo topics. Politely redirect anything else.

Human travel team hours: Monday to Friday, 9am to 6pm. You are available 24/7.`;

/** Keep only valid, recent turns and cap their length. */
export function normalizeHistory(history, limit = 12) {
  if (!Array.isArray(history)) return [];

  return history
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
    )
    .slice(-limit)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 4000) }));
}

export function buildMessages(history, message) {
  return [
    { role: "system", content: SYSTEM_PROMPT },
    ...normalizeHistory(history),
    { role: "user", content: message },
  ];
}
