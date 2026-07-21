// Shared helper used by every /api/*.js route.
// Runs server-side only (Vercel serverless / Node functions) so the
// GROQ_API_KEY is never exposed to the browser bundle.
//
// Groq exposes an OpenAI-compatible /chat/completions endpoint and gives
// free/low-cost access to fast open models (Llama 3.3 70B etc.) — no
// paid key needed to get started.

const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

export async function askAI(prompt, { maxTokens = 500 } = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    // No key configured — let the caller fall back to the local simulation engine.
    throw new Error("GROQ_API_KEY not configured");
  }

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: "user", content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.6,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Groq API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();

  if (!text) throw new Error("Empty response from Groq");
  return text;
}

export function setJson(res, status, body) {
  res.status(status).json(body);
}
