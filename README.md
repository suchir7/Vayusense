# VayuSense — Indian Air Quality Intelligence Engine

VayuSense is a real-time, multilingual air quality monitoring and predictive
action platform tailored for India. It goes beyond city-level AQI indices to
provide hyper-local ward tracking, live geocoding for **any place in India**,
automated pollution-source attribution, a carbon-footprint layer, a seasonal
future-risk outlook, and citizen health guidance — with an optional real
Groq API integration and a fully-functional offline fallback.

---

## 🌟 Key Features

### 1. Nationwide Coverage — Any City, Town, Village or Ward
Rather than hardcoding a fixed list of places, the search bar queries
OpenStreetMap's Nominatim geocoder live, so **any locality in India** can be
searched, selected, and monitored — not just the curated set of ~60
trending/flagship cities shown by default on the map. GPS "My Location"
resolves to the user's exact neighbourhood the same way.

### 2. Live Meteorological & Particulate Feeds
- **Open-Meteo Air Quality API**: real PM2.5, PM10, NO₂, SO₂, CO and a
  4-day/96-hour hourly AQI forecast for any lat/lng — no API key required.
- **Open-Meteo Weather API**: real temperature, humidity, wind speed and
  direction for the selected location (replaces any placeholder weather).

### 3. Hyper-Local Wards & Attribution
Generates local sub-areas for any queried location: real OSM suburb names
where available, and a deterministic full-string-hash procedural generator
as a fallback — never silently reusing another city's numbers.

### 4. Carbon Footprint Layer *(new)*
- **Local Carbon Intensity Index** per ward, derived from the same
  vehicular/industrial/construction/burning source mix used for AQI
  attribution (industrial + vehicular activity correlates most strongly with
  CO₂; construction/burning skew more toward particulate matter).
- **Personal Carbon Calculator** — commute mode/distance, electricity use,
  diet, and flights → estimated annual CO₂e, comparison against India's
  national per-capita average, and a "trees to offset" equivalence.
- Methodology is disclosed in-app: these are estimation models built on
  published emission-factor ranges, not certified carbon-inventory data.

### 5. Future Risk Outlook *(new)*
A 6-month seasonal AQI projection built from documented Indian air-quality
seasonal patterns (post-monsoon stubble burning + Diwali in the north,
pre-monsoon dust, monsoon washout, winter inversion) scaled against today's
live AQI, plus a list of known seasonal risk windows for the selected
region. Explicitly labelled as a statistical/climatological model, not a
sensor reading or medical prediction.

### 6. Multilingual AI Citizen Shield
Real-time safety advisories in English, తెలుగు (Telugu) and हिंदी (Hindi).

### 7. Dynamic Regional & National News Briefing
Illustrative current-affairs-style briefs referencing the selected
location's real sub-areas.

---

## 🤖 AI Integration — Real Groq API + Honest Fallback

Attribution, Citizen Shield and News Briefing each try a serverless
`/api/*` route first. If `GROQ_API_KEY` is set (see below), that route
calls the real Groq API server-side (Llama 3.3 70B by default) and the UI shows a
**"● LIVE AI (GROQ)"** badge. If the key isn't configured, the route isn't
deployed, or the network call fails for any reason, the app **transparently
falls back** to a local rule-based generator and shows a
**"○ SIMULATION ENGINE"** badge instead — so the feature always works
(including fully offline / in plain `npm run dev`), and the UI never claims
"AI" when it produced a template.

The API key lives only in a server-side environment variable — it is never
bundled into the client JS.

### Enabling live Groq responses
1. Copy `.env.example` to `.env.local` and set `GROQ_API_KEY` (free key at https://console.groq.com/keys).
2. Deploy to Vercel (or run `vercel dev` locally) so the functions in `/api`
   are served alongside the app, and set the same env var in the Vercel
   project settings.
3. Without either of these, the app still runs completely normally on the
   local simulation engine — nothing breaks.

---

## 🛠️ Technology Stack

- **Core Framework**: React (functional components, hooks) + Vite
- **Styling**: vanilla CSS (glassmorphism, HSL gradients, micro-animations)
- **Live data APIs (no key required)**:
  - OpenStreetMap Nominatim — geocoding / reverse-geocoding / suburb lookup
  - Open-Meteo Air Quality API — real pollutant + hourly forecast data
  - Open-Meteo Weather API — real temperature/humidity/wind
- **Optional AI layer**: Vercel serverless functions (`/api`) calling the
  Groq API (OpenAI-compatible, Llama 3.3 70B), with automatic fallback to a local rules engine

### Data Flow
```
[User Search Query]
        |
        v (Nominatim - nationwide, cached + throttled)
[Coordinates & Name Resolved]
        |
        +-----------------------------+
        v (Open-Meteo AQI + Weather)  v (Nominatim suburb / procedural fallback)
[Real AQI, PM/NO2/SO2/CO, Weather] [Local Wards Generated]
        |                              |
        +------------------------------+
        v
[Dashboard UI Update] (KPIs, Danger Gauge, Map, Carbon Index, Risk Outlook)
        |
        +---------------+---------------+---------------+
        v               v               v
 /api/attribution  /api/citizen-advisor /api/news-briefing
   (real Groq call; on failure, falls back to local rules engine)
```

---

## 🌐 Nominatim Usage Policy Compliance

Browsers cannot set a custom `User-Agent` header from client JS, so instead
this app respects OpenStreetMap's usage policy through:
- A global >=1.1s gap between Nominatim requests (`throttledFetchJson`)
- An in-memory + `localStorage` response cache so repeated queries never
  re-hit the network
- `AbortController` cancellation on every debounce/city-switch so stale
  requests are never left in flight

---

## 🚀 Running Locally

```bash
npm install
npm run dev       # local dev server, simulation engine (no key needed)
npm run build     # production build
```

To test the real Groq integration locally, install the Vercel CLI and run
`vercel dev` instead of `vite dev`, with `GROQ_API_KEY` set in
`.env.local`.

---

## ⚠️ Known Limitations (disclosed for judges)

- The curated 60-city list is a fast-path/default map view, not the coverage
  boundary — full India coverage comes from live Nominatim geocoding.
- The 6-month Future Risk Outlook is a rule-based seasonal model, not a
  meteorological forecast beyond the real 96-hour Open-Meteo window.
- Carbon figures are directional estimates from published emission factors,
  not certified/audited carbon accounting.
- Attribution/Citizen Shield/News Briefing use live Groq only when
  `GROQ_API_KEY` is configured; otherwise they use the disclosed local
  simulation engine.

---

*VayuSense Air Quality Intelligence · ET AI Hackathon 2026*
