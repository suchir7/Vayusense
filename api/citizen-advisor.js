import { askAI, setJson } from "./_ai.js";

const LANG_NAME = { english: "English", telugu: "Telugu (తెలుగు)", hindi: "Hindi (हिंदी)" };

export default async function handler(req, res) {
  if (req.method !== "POST") return setJson(res, 405, { error: "Method not allowed" });

  try {
    const { question, city, aqi, lang } = req.body || {};
    if (!question || !city) return setJson(res, 400, { error: "Missing question/city" });

    const langName = LANG_NAME[lang] || "English";
    const prompt = `You are VayuSense Citizen Shield, a public air-quality health advisor for India.

City: ${city.name}
Current AQI: ${aqi}
User question: "${question}"

Reply ENTIRELY in ${langName}. Keep it under 90 words, practical and specific to the current AQI level (do not give generic advice that ignores the AQI number). Include one concrete safety tip at the end. Do not give clinical/diagnostic advice — for anyone describing symptoms, advise seeing a doctor. Do not use markdown formatting, just plain sentences and a line break before the tip.`;

    const text = await askAI(prompt, { maxTokens: 300 });
    return setJson(res, 200, { text, source: "groq" });
  } catch (err) {
    console.error("citizen-advisor.js:", err.message);
    return setJson(res, 500, { error: err.message });
  }
}
