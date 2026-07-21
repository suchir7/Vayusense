import { askAI, setJson } from "./_ai.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return setJson(res, 405, { error: "Method not allowed" });

  try {
    const { tabType, city, wards } = req.body || {};
    if (!city) return setJson(res, 400, { error: "Missing city" });

    const scope = tabType === "national"
      ? "a national-level Indian air quality briefing (policy, GRAP stages, industry clearances, transport bans)"
      : `a regional briefing for ${city.name}, ${city.state}, referencing its local areas: ${(wards || []).join(", ") || "the city's main sectors"}`;

    const prompt = `You are VayuSense's air-quality newsroom. Write ${scope}.

Keep it under 130 words: one summary sentence, 2-3 bullet points on developments (regulatory action, enforcement, or industry news — plausible and specific, framed as illustrative current-affairs style content, not claiming to be verbatim real news), and one "Key Action" recommendation line at the end. Tone: concise wire-service style, no hedging, no markdown headers.`;

    const text = await askAI(prompt, { maxTokens: 350 });
    return setJson(res, 200, { text, source: "groq" });
  } catch (err) {
    console.error("news-briefing.js:", err.message);
    return setJson(res, 500, { error: err.message });
  }
}
