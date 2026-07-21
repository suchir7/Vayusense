import { askAI, setJson } from "./_ai.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return setJson(res, 405, { error: "Method not allowed" });

  try {
    const { ward, city, aqi } = req.body || {};
    if (!ward || !city) return setJson(res, 400, { error: "Missing ward/city" });

    const prompt = `You are VayuSense, an air-quality intelligence assistant for Indian cities.
Write a concise (120-160 word) pollution source attribution report for this location.

Location: ${ward.name}, ${city.name}, ${city.state}
Current AQI: ${aqi}
PM2.5: ${ward.pm25} μg/m³
Source mix (%): vehicular ${ward.src.vehicular}, construction ${ward.src.construction}, industrial ${ward.src.industrial}, burning ${ward.src.burning}
Nearby vulnerable sites: ${ward.schools} schools, ${ward.hospitals} hospitals

Structure: 1) one-sentence summary of the dominant + secondary source, 2) 2-3 bullet points on what's driving it, 3) one concrete recommended enforcement/mitigation action a municipal body could take this week. Be specific and factual in tone, avoid hedging language, and do not repeat the raw numbers back verbatim more than once.`;

    const text = await askAI(prompt, { maxTokens: 400 });
    return setJson(res, 200, { text, source: "groq" });
  } catch (err) {
    console.error("attribution.js:", err.message);
    return setJson(res, 500, { error: err.message });
  }
}
