import { useState, useEffect, useRef, useMemo } from "react";

/* ── TOKENS ── */
const C = {
  white:"#FFFFFF",snow:"#F9F7F4",pearl:"#F2EEE8",silk:"#E8E2D9",smoke:"#D4CCC0",
  stone:"#9E9488",slate:"#6B6460",ink:"#1E1A16",
  saffron:"#F4650C",saffronL:"#F8874A",saffronD:"#C44E06",saffronBg:"#FEF3ED",
  red:"#DC3220",redBg:"#FEF0EE",amber:"#D97706",amberBg:"#FFFBEB",
  green:"#15803D",greenBg:"#F0FDF4",teal:"#0E7490",tealBg:"#ECFEFF",
  border:"#E6DFD6",borderD:"#CEC8BE",
};

/* ── 50 CITIES ── */
const CITIES = [
  {id:"delhi",name:"Delhi",state:"Delhi NCR",lat:28.63,lng:77.22,baseAQI:247,pm25:156,pm10:210,no2:88,so2:42,pop:"32M",region:"north"},
  {id:"mumbai",name:"Mumbai",state:"Maharashtra",lat:19.07,lng:72.87,baseAQI:156,pm25:84,pm10:130,no2:52,so2:18,pop:"21M",region:"west"},
  {id:"kolkata",name:"Kolkata",state:"West Bengal",lat:22.57,lng:88.36,baseAQI:189,pm25:102,pm10:158,no2:64,so2:28,pop:"15M",region:"east"},
  {id:"chennai",name:"Chennai",state:"Tamil Nadu",lat:13.08,lng:80.27,baseAQI:112,pm25:58,pm10:92,no2:38,so2:14,pop:"11M",region:"south"},
  {id:"bengaluru",name:"Bengaluru",state:"Karnataka",lat:12.97,lng:77.59,baseAQI:128,pm25:65,pm10:104,no2:44,so2:16,pop:"13M",region:"south"},
  {id:"hyderabad",name:"Hyderabad",state:"Telangana",lat:17.38,lng:78.48,baseAQI:168,pm25:89,pm10:140,no2:56,so2:22,pop:"10M",region:"south"},
  {id:"vijayawada",name:"Vijayawada",state:"Andhra Pradesh",lat:16.50,lng:80.64,baseAQI:178,pm25:92,pm10:148,no2:58,so2:24,pop:"1.5M",region:"south"},
  {id:"visakhapatnam",name:"Visakhapatnam",state:"Andhra Pradesh",lat:17.68,lng:83.21,baseAQI:134,pm25:68,pm10:110,no2:42,so2:18,pop:"2.1M",region:"south"},
  {id:"pune",name:"Pune",state:"Maharashtra",lat:18.52,lng:73.85,baseAQI:142,pm25:72,pm10:116,no2:48,so2:16,pop:"7M",region:"west"},
  {id:"ahmedabad",name:"Ahmedabad",state:"Gujarat",lat:23.02,lng:72.57,baseAQI:201,pm25:118,pm10:178,no2:68,so2:32,pop:"8M",region:"west"},
  {id:"jaipur",name:"Jaipur",state:"Rajasthan",lat:26.91,lng:75.78,baseAQI:223,pm25:138,pm10:196,no2:72,so2:38,pop:"4M",region:"north"},
  {id:"lucknow",name:"Lucknow",state:"Uttar Pradesh",lat:26.84,lng:80.94,baseAQI:267,pm25:178,pm10:240,no2:86,so2:44,pop:"4M",region:"north"},
  {id:"kanpur",name:"Kanpur",state:"Uttar Pradesh",lat:26.44,lng:80.33,baseAQI:289,pm25:196,pm10:262,no2:92,so2:52,pop:"3M",region:"north"},
  {id:"nagpur",name:"Nagpur",state:"Maharashtra",lat:21.14,lng:79.08,baseAQI:158,pm25:82,pm10:128,no2:52,so2:20,pop:"3M",region:"west"},
  {id:"patna",name:"Patna",state:"Bihar",lat:25.59,lng:85.13,baseAQI:278,pm25:188,pm10:248,no2:88,so2:46,pop:"2.5M",region:"east"},
  {id:"indore",name:"Indore",state:"Madhya Pradesh",lat:22.71,lng:75.85,baseAQI:167,pm25:88,pm10:138,no2:54,so2:22,pop:"3M",region:"central"},
  {id:"chandigarh",name:"Chandigarh",state:"Punjab",lat:30.73,lng:76.77,baseAQI:198,pm25:112,pm10:168,no2:64,so2:28,pop:"1.2M",region:"north"},
  {id:"kochi",name:"Kochi",state:"Kerala",lat:9.93,lng:76.26,baseAQI:88,pm25:44,pm10:72,no2:28,so2:8,pop:"2.5M",region:"south"},
  {id:"guwahati",name:"Guwahati",state:"Assam",lat:26.14,lng:91.73,baseAQI:143,pm25:72,pm10:118,no2:46,so2:18,pop:"1.5M",region:"northeast"},
  {id:"surat",name:"Surat",state:"Gujarat",lat:21.17,lng:72.83,baseAQI:185,pm25:98,pm10:152,no2:62,so2:28,pop:"7.1M",region:"west"},
  {id:"varanasi",name:"Varanasi",state:"Uttar Pradesh",lat:25.31,lng:82.97,baseAQI:312,pm25:212,pm10:278,no2:96,so2:58,pop:"1.7M",region:"north"},
  {id:"noida",name:"Noida",state:"Uttar Pradesh",lat:28.53,lng:77.39,baseAQI:268,pm25:182,pm10:238,no2:88,so2:44,pop:"0.6M",region:"north"},
  {id:"ranchi",name:"Ranchi",state:"Jharkhand",lat:23.34,lng:85.30,baseAQI:198,pm25:112,pm10:168,no2:64,so2:30,pop:"1.4M",region:"east"},
  {id:"bhopal",name:"Bhopal",state:"Madhya Pradesh",lat:23.25,lng:77.41,baseAQI:172,pm25:91,pm10:142,no2:56,so2:22,pop:"2.4M",region:"central"},
  {id:"amritsar",name:"Amritsar",state:"Punjab",lat:31.63,lng:74.87,baseAQI:214,pm25:128,pm10:182,no2:70,so2:36,pop:"1.3M",region:"north"},
  {id:"agra",name:"Agra",state:"Uttar Pradesh",lat:27.17,lng:78.01,baseAQI:298,pm25:202,pm10:268,no2:94,so2:52,pop:"1.8M",region:"north"},
  {id:"meerut",name:"Meerut",state:"Uttar Pradesh",lat:28.98,lng:77.70,baseAQI:278,pm25:188,pm10:248,no2:86,so2:46,pop:"1.6M",region:"north"},
  {id:"nashik",name:"Nashik",state:"Maharashtra",lat:20.00,lng:73.78,baseAQI:138,pm25:70,pm10:112,no2:46,so2:16,pop:"1.7M",region:"west"},
  {id:"coimbatore",name:"Coimbatore",state:"Tamil Nadu",lat:11.01,lng:76.97,baseAQI:104,pm25:52,pm10:84,no2:34,so2:12,pop:"2.5M",region:"south"},
  {id:"madurai",name:"Madurai",state:"Tamil Nadu",lat:9.92,lng:78.11,baseAQI:118,pm25:60,pm10:96,no2:38,so2:14,pop:"1.7M",region:"south"},
  {id:"thiruvananthapuram",name:"Thiruvananthapuram",state:"Kerala",lat:8.52,lng:76.93,baseAQI:82,pm25:38,pm10:64,no2:24,so2:6,pop:"1.1M",region:"south"},
  {id:"mysuru",name:"Mysuru",state:"Karnataka",lat:12.29,lng:76.63,baseAQI:96,pm25:48,pm10:78,no2:30,so2:10,pop:"1.2M",region:"south"},
  {id:"mangaluru",name:"Mangaluru",state:"Karnataka",lat:12.91,lng:74.85,baseAQI:92,pm25:46,pm10:74,no2:28,so2:8,pop:"0.8M",region:"south"},
  {id:"hubli",name:"Hubli-Dharwad",state:"Karnataka",lat:15.36,lng:75.12,baseAQI:122,pm25:62,pm10:100,no2:40,so2:14,pop:"1.1M",region:"south"},
  {id:"jodhpur",name:"Jodhpur",state:"Rajasthan",lat:26.29,lng:73.01,baseAQI:234,pm25:142,pm10:202,no2:74,so2:40,pop:"1.6M",region:"north"},
  {id:"kota",name:"Kota",state:"Rajasthan",lat:25.18,lng:75.84,baseAQI:242,pm25:152,pm10:212,no2:78,so2:42,pop:"1.2M",region:"north"},
  {id:"gwalior",name:"Gwalior",state:"Madhya Pradesh",lat:26.21,lng:78.18,baseAQI:267,pm25:176,pm10:236,no2:84,so2:44,pop:"1.2M",region:"central"},
  {id:"raipur",name:"Raipur",state:"Chhattisgarh",lat:21.25,lng:81.62,baseAQI:208,pm25:122,pm10:174,no2:66,so2:32,pop:"1.5M",region:"central"},
  {id:"bhubaneswar",name:"Bhubaneswar",state:"Odisha",lat:20.29,lng:85.82,baseAQI:148,pm25:76,pm10:122,no2:48,so2:18,pop:"1.0M",region:"east"},
  {id:"warangal",name:"Warangal",state:"Telangana",lat:17.97,lng:79.59,baseAQI:162,pm25:84,pm10:134,no2:52,so2:20,pop:"0.9M",region:"south"},
  {id:"thane",name:"Thane",state:"Maharashtra",lat:19.22,lng:72.98,baseAQI:171,pm25:90,pm10:144,no2:55,so2:21,pop:"1.9M",region:"west"},
  {id:"faridabad",name:"Faridabad",state:"Haryana",lat:28.41,lng:77.31,baseAQI:274,pm25:184,pm10:246,no2:89,so2:45,pop:"1.4M",region:"north"},
  {id:"ghaziabad",name:"Ghaziabad",state:"Uttar Pradesh",lat:28.67,lng:77.42,baseAQI:281,pm25:190,pm10:250,no2:90,so2:46,pop:"1.7M",region:"north"},
  {id:"vadodara",name:"Vadodara",state:"Gujarat",lat:22.31,lng:73.18,baseAQI:176,pm25:93,pm10:146,no2:57,so2:24,pop:"2.1M",region:"west"},
  {id:"gurugram",name:"Gurugram",state:"Haryana",lat:28.46,lng:77.03,baseAQI:262,pm25:176,pm10:234,no2:85,so2:42,pop:"1.2M",region:"north"},
  {id:"siliguri",name:"Siliguri",state:"West Bengal",lat:26.73,lng:88.43,baseAQI:132,pm25:66,pm10:108,no2:42,so2:16,pop:"0.7M",region:"east"},
  {id:"imphal",name:"Imphal",state:"Manipur",lat:24.82,lng:93.94,baseAQI:68,pm25:30,pm10:52,no2:20,so2:5,pop:"0.3M",region:"northeast"},
  {id:"panaji",name:"Panaji",state:"Goa",lat:15.49,lng:73.83,baseAQI:76,pm25:34,pm10:56,no2:22,so2:6,pop:"0.1M",region:"west"},
  {id:"puducherry",name:"Puducherry",state:"Puducherry",lat:11.94,lng:79.81,baseAQI:98,pm25:48,pm10:80,no2:30,so2:10,pop:"0.7M",region:"south"},
  {id:"aurangabad",name:"Aurangabad",state:"Maharashtra",lat:19.87,lng:75.34,baseAQI:168,pm25:88,pm10:140,no2:54,so2:22,pop:"1.4M",region:"west"},
  {id:"rajkot",name:"Rajkot",state:"Gujarat",lat:22.30,lng:70.80,baseAQI:194,pm25:110,pm10:162,no2:62,so2:28,pop:"1.6M",region:"west"},
  {id:"jabalpur",name:"Jabalpur",state:"Madhya Pradesh",lat:23.17,lng:79.94,baseAQI:188,pm25:102,pm10:158,no2:60,so2:26,pop:"1.4M",region:"central"},
  {id:"srinagar",name:"Srinagar",state:"J&K",lat:34.08,lng:74.79,baseAQI:108,pm25:54,pm10:88,no2:34,so2:10,pop:"1.5M",region:"north"},
  {id:"shimla",name:"Shimla",state:"Himachal Pradesh",lat:31.10,lng:77.17,baseAQI:72,pm25:32,pm10:58,no2:22,so2:6,pop:"0.2M",region:"north"},
  {id:"dehradun",name:"Dehradun",state:"Uttarakhand",lat:30.31,lng:78.03,baseAQI:162,pm25:84,pm10:134,no2:52,so2:20,pop:"0.8M",region:"north"},
  {id:"allahabad",name:"Prayagraj",state:"Uttar Pradesh",lat:25.43,lng:81.84,baseAQI:272,pm25:182,pm10:244,no2:88,so2:46,pop:"1.5M",region:"north"},
  {id:"ludhiana",name:"Ludhiana",state:"Punjab",lat:30.90,lng:75.85,baseAQI:228,pm25:138,pm10:192,no2:72,so2:36,pop:"1.8M",region:"north"},
  {id:"tiruchirappalli",name:"Tiruchirappalli",state:"Tamil Nadu",lat:10.79,lng:78.70,baseAQI:110,pm25:56,pm10:90,no2:36,so2:12,pop:"1.1M",region:"south"},
  {id:"guntur",name:"Guntur",state:"Andhra Pradesh",lat:16.30,lng:80.44,baseAQI:156,pm25:80,pm10:128,no2:50,so2:20,pop:"0.9M",region:"south"},
];

/* ── AQI utils ── */
function liveAQI(city, tick) {
  const base = city.baseAQI ?? 150;
  const seed = (typeof city.id === "string" ? city.id.charCodeAt(0) : 65) * 41 + tick;
  return Math.max(40, Math.min(380, base + Math.round(Math.sin(seed*0.38)*20)));
}

function guessRegion(state="") {
  const s = state.toLowerCase();
  const north = ["delhi","punjab","haryana","uttar pradesh","uttarakhand","himachal","chandigarh","rajasthan","jammu","kashmir"];
  const east = ["west bengal","bihar","jharkhand","odisha"];
  const northeast = ["assam","manipur","meghalaya","mizoram","nagaland","tripura","sikkim","arunachal"];
  const west = ["maharashtra","gujarat","goa"];
  const central = ["madhya pradesh","chhattisgarh"];
  if (north.some(k=>s.includes(k))) return "north";
  if (east.some(k=>s.includes(k))) return "east";
  if (northeast.some(k=>s.includes(k))) return "northeast";
  if (west.some(k=>s.includes(k))) return "west";
  if (central.some(k=>s.includes(k))) return "central";
  return "south";
}

function degToCompass(deg) {
  if (deg == null) return "—";
  const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
  return dirs[Math.round(deg / 22.5) % 16];
}

function aqiInfo(v) {
  if (v<=50)  return {label:"Good",         color:C.green,   bg:C.greenBg,  band:"#15803D", score:1};
  if (v<=100) return {label:"Satisfactory", color:"#3D8B20", bg:"#EEF7E8",  band:"#3D8B20", score:2};
  if (v<=200) return {label:"Moderate",     color:C.amber,   bg:C.amberBg,  band:"#D97706", score:3};
  if (v<=300) return {label:"Poor",         color:C.saffron, bg:C.saffronBg,band:"#F4650C", score:4};
  if (v<=400) return {label:"Very Poor",    color:C.red,     bg:C.redBg,    band:"#DC3220", score:5};
  return            {label:"Severe",        color:"#7A1010", bg:"#FCE8E8",  band:"#7A1010", score:6};
}

function dangerScore(aqi, pm25, schools=0, hospitals=0) {
  let score = 0;
  score += Math.min(50, Math.round(aqi / 7));
  score += Math.min(30, Math.round(pm25 / 8));
  score += schools * 3;
  score += hospitals * 2;
  return Math.min(100, score);
}

function dangerLevel(score) {
  if (score < 20) return {label:"Low",       color:C.green,   bg:C.greenBg};
  if (score < 40) return {label:"Moderate",  color:"#3D8B20", bg:"#EEF7E8"};
  if (score < 60) return {label:"Elevated",  color:C.amber,   bg:C.amberBg};
  if (score < 80) return {label:"High",      color:C.saffron, bg:C.saffronBg};
  return                 {label:"Critical",  color:C.red,     bg:C.redBg};
}

function pmeta(p) {
  if (p==="CRITICAL") return {color:C.red,    bg:C.redBg};
  if (p==="HIGH")     return {color:C.saffron,bg:C.saffronBg};
  return                     {color:C.amber,  bg:C.amberBg};
}
function smeta(s) {
  if (s==="critical") return {color:C.red,   bg:C.redBg,   dot:"🔴"};
  if (s==="warning")  return {color:C.amber, bg:C.amberBg, dot:"🟡"};
  if (s==="positive") return {color:C.green, bg:C.greenBg, dot:"🟢"};
  return                     {color:C.teal,  bg:C.tealBg,  dot:"🔵"};
}
function tmeta(t) {
  if (t==="INDUSTRY")    return {color:C.red,    bg:C.redBg};
  if (t==="VEHICLE BAN") return {color:C.saffron,bg:C.saffronBg};
  if (t==="ENFORCEMENT") return {color:C.green,  bg:C.greenBg};
  if (t==="RESEARCH")    return {color:C.teal,   bg:C.tealBg};
  return                        {color:C.amber,  bg:C.amberBg};
}

function useCountUp(target) {
  const [v, setV] = useState(0);
  const ref = useRef(0);
  useEffect(() => {
    const from = ref.current;
    ref.current = target;
    let start = null;
    const tick = ts => {
      if (!start) start = ts;
      const p = Math.min((ts-start)/800, 1);
      setV(Math.round(from + (target-from)*(1-Math.pow(1-p,3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return v;
}

/* ── WARDS ── */
const WARDS_DB = {
  vijayawada:[
    {id:1,name:"Benz Circle",aqi:189,pm25:94,src:{vehicular:72,construction:18,industrial:6,burning:4},schools:3,hospitals:1},
    {id:2,name:"Governorpet",aqi:156,pm25:78,src:{vehicular:58,construction:30,industrial:8,burning:4},schools:2,hospitals:2},
    {id:3,name:"Patamata",aqi:203,pm25:112,src:{vehicular:45,construction:12,industrial:38,burning:5},schools:1,hospitals:0},
    {id:4,name:"Moghalrajpuram",aqi:134,pm25:67,src:{vehicular:62,construction:22,industrial:10,burning:6},schools:4,hospitals:1},
    {id:5,name:"Suryaraopet",aqi:178,pm25:89,src:{vehicular:70,construction:15,industrial:9,burning:6},schools:2,hospitals:3},
    {id:6,name:"Kondapalli Rd",aqi:221,pm25:134,src:{vehicular:35,construction:55,industrial:7,burning:3},schools:1,hospitals:0},
    {id:7,name:"Auto Nagar",aqi:245,pm25:156,src:{vehicular:28,construction:12,industrial:56,burning:4},schools:0,hospitals:1},
    {id:8,name:"Krishnalanka",aqi:119,pm25:60,src:{vehicular:55,construction:28,industrial:12,burning:5},schools:3,hospitals:0},
  ],
};

const hashString = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = str.charCodeAt(i) + ((h << 5) - h);
  }
  return Math.abs(h);
};

/* ── NOMINATIM THROTTLE + CACHE ──
   Browsers block scripts from setting a custom User-Agent header, so the
   correct way to stay inside OpenStreetMap's usage policy from client-side
   code is: (1) never exceed ~1 request/second, (2) cache aggressively so the
   same query never re-hits the network, (3) always cancel in-flight requests
   that are no longer needed. This queue does all three. */
const geoCache = new Map();
let lastNominatimCall = 0;
const NOMINATIM_MIN_GAP_MS = 1100;

function loadGeoCacheFromStorage() {
  try {
    const raw = localStorage.getItem("vayusense_geo_cache_v1");
    if (raw) {
      const parsed = JSON.parse(raw);
      Object.entries(parsed).forEach(([k, v]) => geoCache.set(k, v));
    }
  } catch { /* ignore corrupt cache */ }
}
function persistGeoCache() {
  try {
    const obj = {};
    let i = 0;
    for (const [k, v] of geoCache) { if (i++ > 300) break; obj[k] = v; }
    localStorage.setItem("vayusense_geo_cache_v1", JSON.stringify(obj));
  } catch { /* storage full or unavailable — non-fatal */ }
}

async function throttledFetchJson(url, { signal } = {}) {
  if (geoCache.has(url)) return geoCache.get(url);
  const wait = Math.max(0, NOMINATIM_MIN_GAP_MS - (Date.now() - lastNominatimCall));
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  lastNominatimCall = Date.now();
  const res = await fetch(url, { signal, headers: { "Accept-Language": "en" } });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  const data = await res.json();
  geoCache.set(url, data);
  persistGeoCache();
  return data;
}

/* ── AI PROXY HELPER ──
   Tries the serverless /api/* route (which calls the real Groq API using a
   server-side GROQ_API_KEY — see /api and README). If that route isn't
   deployed, isn't configured with a key, or errors out, it transparently
   falls back to the local rule-based generator so the feature always works
   offline / in plain `npm run dev`. The UI is told which path produced the
   answer so it never claims "AI" when it was actually the fallback. */
async function callAI(endpoint, payload, fallbackFn) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined,
    });
    if (!res.ok) throw new Error(`API route returned ${res.status}`);
    const data = await res.json();
    if (!data?.text) throw new Error("Empty AI response");
    return { text: data.text, source: data.source || "groq" };
  } catch (err) {
    return { text: fallbackFn(), source: "simulation" };
  }
}

// Generates procedural wards for any city/location in India
function getWards(cityId, cityName, baseAQI) {
  const normId = cityId.toString().toLowerCase();
  if (WARDS_DB[normId]) {
    const factor = baseAQI / 180;
    return WARDS_DB[normId].map(w => ({
      ...w,
      aqi: Math.round(w.aqi * (factor * 0.4 + 0.6)),
      pm25: Math.round(w.pm25 * (factor * 0.4 + 0.6))
    }));
  }
  
  const h = hashString(cityName);
  const zones = ["Central Plaza", "Industrial Node", "Greenway Residential", "Transit Corridor", "South Suburb"];
  return zones.map((name, i) => {
    const offset = -25 + ((h + i * 37) % 50);
    const aqi = Math.max(35, baseAQI + offset);
    const pm25 = Math.max(10, Math.round(aqi * 0.55));
    return {
      id: i + 1,
      name: name,
      aqi: aqi,
      pm25: pm25,
      src: {
        vehicular: 40 + ((h + i * 13) % 25),
        construction: 10 + ((h + i * 17) % 20),
        industrial: 10 + ((h + i * 29) % 30),
        burning: 5 + ((h + i * 31) % 15)
      },
      schools: ((h + i * 3) % 4) + 1,
      hospitals: ((h + i * 7) % 3)
    };
  });
}

/* ── NEWS ── */
const NAT_NEWS = [
  {id:"n1",type:"POLICY",sev:"critical",headline:"SC Activates GRAP Stage III — All NCR Construction Halted",summary:"Supreme Court invoked GRAP Stage III after Delhi AQI crossed 350 for 3 consecutive days. All non-essential construction within 300km suspended. Brick kilns, stone crushers and hot mix plants ordered shut.",source:"CPCB / Supreme Court",date:"2h ago",impact:"+45 AQI without intervention",tags:["GRAP","Delhi","Construction Ban"]},
  {id:"n2",type:"INDUSTRY",sev:"critical",headline:"MoEF Approves 1,200-MW Coal Plant in Jharkhand — NGT Petitioned",summary:"Ministry of Environment granted environmental clearance to Adani Power's Godda expansion. Plant projected to add 18 μg/m³ to regional PM₂.₅. NGT has been petitioned by local environmental groups.",source:"MoEF Gazette / Down to Earth",date:"5h ago",impact:"+18 μg/m³ PM₂.₅ (Ranchi)",tags:["Coal","MoEF","NGT"]},
  {id:"n3",type:"VEHICLE BAN",sev:"warning",headline:"Diesel Vehicles >10 Years Banned in 5 More Cities",summary:"Transport Ministry expanded diesel vehicle ban to Pune, Nagpur, Surat, Jaipur and Indore. ~2.3 lakh vehicles affected. Electronic toll enforcement begins June 1.",source:"Ministry of Road Transport",date:"1d ago",impact:"−12% vehicular NOx projected",tags:["Diesel Ban","BS-III","5 Cities"]},
  {id:"n4",type:"POLICY",sev:"positive",headline:"Waste Management Scheme Reduces Open Burning in 180 Cities",summary:"Solid waste processing coverage rose from 34% to 61% in enrolled Tier-2 cities. CPCB shows 22% reduction in burning-attributed PM₂.₅.",source:"MOHUA / CPCB",date:"2d ago",impact:"−22% burning PM₂.₅",tags:["Waste Management","Open Burning"]},
  {id:"n5",type:"RESEARCH",sev:"info",headline:"IIT Delhi: Crop Burning = 34% of Winter PM₂.₅ in NCR",summary:"3-year longitudinal study in Nature Environment found stubble burning contributes 34.2% of Delhi's winter PM₂.₅, peaking first two weeks of November.",source:"IIT Delhi / Nature Environment",date:"3d ago",impact:"34% of NCR winter PM₂.₅",tags:["Research","Crop Burning","IIT"]},
];

function getRegNews(city, wards = []) {
  const c = city.name, s = city.state;
  const w1 = wards && wards[0] ? wards[0].name : "Central Plaza";
  const w2 = wards && wards[1] ? wards[1].name : "Industrial Node";
  const w3 = wards && wards[2] ? wards[2].name : "Greenway Residential";
  
  return [
    {
      id:"r1",
      type:"INDUSTRY",
      sev:"critical",
      headline:`${c}: Greenfield Project near ${w2} Sparks Environmental Protest`,
      summary:`A major industrial expansion project near the ${w2} zone has received tentative clearance, drawing protests from residents in ${w1} who are concerned about regional pollution and PM₂.₅ thresholds.`,
      source:`${s} Environment Panel`,
      date:"2h ago",
      impact:"+28 μg/m³ PM₁₀",
      tags:["Development", "Pollution Control", "NGT Notice"]
    },
    {
      id:"r2",
      type:"VEHICLE BAN",
      sev:"warning",
      headline:`Odd-Even Restrictions Imposed on Major Traffic Corridors in ${w1}`,
      summary:`In response to rising particulate counts, local authorities have restricted diesel commercial transit on heavy highways crossing the ${w1} sector. Private vehicles face temporary odd-even shifts.`,
      source:`${c} Municipal Corp`,
      date:"5h ago",
      impact:"−20% peak NOx",
      tags:["Traffic Controls", "Odd-Even", "Clean Air"]
    },
    {
      id:"r3",
      type:"ENFORCEMENT",
      sev:"positive",
      headline:`Unlicensed Dust-Emitting Operations Suspended in ${w3}`,
      summary:`Enforcement agents conducted surprise audits near ${w3}, sealing two brick storage units operating without active dust covers. localized air metrics recovered sharply.`,
      source:`${s} PCB Gazette`,
      date:"1d ago",
      impact:"PM₁₀ −35% (Local)",
      tags:["Enforcement", "Aggregate Yards", "Dust Halts"]
    },
    {
      id:"r4",
      type:"POLICY",
      sev:"info",
      headline:`Solar Air Purification Grid Planned for ${c} Transit Corridors`,
      summary:`Smart City Mission plans to deploy a pilot network of dynamic, solar-powered air scrubbing towers in congested sectors, with the initial installation scheduled for the main transit hub.`,
      source:`Smart City Mission`,
      date:"2d ago",
      impact:"Filters 800m³ air/hr",
      tags:["Innovation", "Smart Infrastructure", "Airshed Scrubbers"]
    }
  ];
}

const FORECAST = [
  {h:"Now",aqi:178},{h:"3AM",aqi:162},{h:"6AM",aqi:195},{h:"9AM",aqi:234},
  {h:"12PM",aqi:218},{h:"3PM",aqi:241},{h:"6PM",aqi:256},{h:"9PM",aqi:228},
  {h:"+24h",aqi:189},{h:"+48h",aqi:143},{h:"+72h",aqi:128},
];

const ACTIONS = [
  {id:1,priority:"CRITICAL",ward:"Transit Corridor",type:"Construction",action:"Dawn patrol — 3 inspectors at 05:30 AM",impact:"−34% PM₂.₅",deadline:"05:30 Tomorrow",status:"pending"},
  {id:2,priority:"HIGH",ward:"Industrial Node",type:"Industrial Stack",action:"Show-cause notice — Varun Steels Ltd",impact:"−28% NO₂",deadline:"18:00 Today",status:"pending"},
  {id:3,priority:"HIGH",ward:"Central Plaza",type:"Traffic",action:"Odd-even restriction 07–10 AM",impact:"−22% PM₁₀",deadline:"07:00 Tomorrow",status:"pending"},
  {id:4,priority:"MEDIUM",ward:"Greenway Residential",type:"Industrial",action:"Surprise compliance audit",impact:"−18% SO₂",deadline:"This week",status:"in-progress"},
];

/* ── RULE-BASED SMART LOCAL AI ENGINE ── */
function generateLocalAttribution(ward, city, baseAQI) {
  const sources = [
    { name: "Vehicular", val: ward.src.vehicular },
    { name: "Construction", val: ward.src.construction },
    { name: "Industrial", val: ward.src.industrial },
    { name: "Burning", val: ward.src.burning }
  ].sort((a,b) => b.val - a.val);
  
  const dominant = sources[0].name;
  const secondary = sources[1].name;
  
  let action = "Deploy street sweepers and active water sprinklers on main arterial roads.";
  if (dominant === "Vehicular") {
    action = "Implement peak-hour commercial traffic diversions and enforce PUC spot-checks.";
  } else if (dominant === "Construction") {
    action = "Enforce wet-sprinkling mandates at key project sites and halt dry earthwork.";
  } else if (dominant === "Industrial") {
    action = "Issue regulatory show-cause notice to major stack operators in the local node.";
  } else if (dominant === "Burning") {
    action = "Initiate municipal waste sweeps and fines on open-air dry leaf incinerations.";
  }

  return `Attribution Analysis for ${ward.name}, ${city.name} (${city.state}):
A primary contribution of ${dominant} emissions (${ward.src[dominant.toLowerCase()]}%) combines with secondary ${secondary.toLowerCase()} vectors to elevate localized AQI to ${ward.aqi}.

• ${dominant} sources are currently venting significant volume, representing the primary driver in local exposure.
• Construction and industrial activities contribute minor cumulative loads, though highly concentrated near high-density blocks.
• The presence of ${ward.schools} educational sites and ${ward.hospitals} healthcare centers increases vulnerability to PM₂.₅ (${ward.pm25}μg/m³).

Recommended Action: ${action}`;
}

function generateLocalAdvisory(q, city, aqi, lang) {
  const queryLower = q.toLowerCase();
  const aqiVal = parseInt(aqi);
  const aqiInfoObj = aqiInfo(aqiVal);
  const label = aqiInfoObj.label;
  
  let advisoryText = "";
  
  if (lang === "telugu") {
    let baseMsg = `VayuSense సిటిజన్ షీల్డ్: ${city.name} లో ప్రస్తుత గాలి నాణ్యత సూచిక (AQI) ${aqiVal} (${label}) గా నమోదైంది.\n\n`;
    if (queryLower.includes("walk") || queryLower.includes("బయట") || queryLower.includes("సురక్షిత")) {
      if (aqiVal > 150) {
        advisoryText = baseMsg + "• గాలి నాణ్యత ఆందోళనకరంగా ఉంది. ఉదయం నడకలు మరియు ఇతర బహిరంగ వ్యాయామాలు నిలిపివేయడం మంచిది.\n• ముఖ్యంగా శ్వాసకోశ సమస్యలు ఉన్నవారు గదిలోనే ఉండాలి.\n\nరక్షణ చిట్కా: అత్యవసర సమయాల్లో మాత్రమే బయటకు వెళ్ళండి మరియు తగిన మాస్క్ ధరించండి.";
      } else {
        advisoryText = baseMsg + "• ప్రస్తుతం గాలి నాణ్యత మోడరేట్ గా ఉంది. బహిరంగ కార్యక్రమాలను పరిమితంగా నిర్వహించుకోవచ్చు.\n• సున్నితమైన ఆరోగ్య సమస్యలు ఉన్నవారు జాగ్రత్త వహించాలి.\n\nరక్షణ చిట్కా: బహిరంగ నడక సమయాల్లో రద్దీ తక్కువగా ఉండే మార్గాలను ఎంచుకోండి.";
      }
    } else if (queryLower.includes("mask") || queryLower.includes("మాస్క్")) {
      advisoryText = baseMsg + "• ఈ గాలి నాణ్యతలో సాధారణ సర్జికల్ మాస్క్‌లు ఉపయోగపడవు. గాలిలోని సూక్ష్మ ధూళి కణాలను నిరోధించడానికి N95 లేదా అంతకంటే ఎక్కువ రక్షణ గల రెస్పిరేటర్లను వాడండి.\n\nరక్షణ చిట్కా: మాస్క్ ముఖానికి సరిగ్గా అమరేలా చూసుకోండి.";
    } else if (queryLower.includes("school") || queryLower.includes("బడి") || queryLower.includes("పాఠశాల")) {
      advisoryText = baseMsg + "• పాఠశాల యాజమాన్యాలు పిల్లలను బయట ఆటలాడనివ్వకుండా చర్యలు తీసుకోవాలి. గదుల్లో తగిన గాలి ప్రసరణ ఉండేలా చూసుకోవాలి.\n\nరక్షణ చిట్కా: పిల్లలు ప్రయాణించేటప్పుడు కిటికీలు మూసి ఉంచిన వాహనాలను ఎంచుకోండి.";
    } else {
      advisoryText = baseMsg + "• ప్రస్తుత పరిస్థితుల్లో ఆరోగ్య రక్షణ కొరకు ద్రవపదార్థాలు ఎక్కువగా తీసుకోండి. శ్వాస తీసుకోవడంలో ఇబ్బందిగా అనిపిస్తే వెంటనే వైద్యుడిని సంప్రదించండి.\n\nరక్షణ చిట్కా: ఇళ్ల కిటికీలు మరియు తలుపులు మూసి ఉంచడం ద్వారా గృహ గాలి నాణ్యతను కాపాడుకోండి.";
    }
  } else if (lang === "hindi") {
    let baseMsg = `वायुसेंस सिटिजन शील्ड: ${city.name} में वर्तमान वायु गुणवत्ता (AQI) ${aqiVal} (${label}) है।\n\n`;
    if (queryLower.includes("walk") || queryLower.includes("बाहर") || queryLower.includes("सुरक्षित")) {
      if (aqiVal > 150) {
        advisoryText = baseMsg + "• वायु गुणवत्ता खराब है। बाहर सैर करने या भारी कसरत करने से पूरी तरह बचें।\n• सांस के मरीजों और बच्चों को घर के अंदर ही रहना चाहिए।\n\nसुरक्षा टिप: यदि आवश्यक न हो तो बाहर जाने से बचें और एयर प्यूरीफायर चालू रखें।";
      } else {
        advisoryText = baseMsg + "• वायु गुणवत्ता सामान्य है। संवेदनशील लोग अत्यधिक शारीरिक श्रम से बचें।\n\nसुरक्षा टिप: भीड़-भाड़ वाले मुख्य मार्गों से दूर रहें।";
      }
    } else if (queryLower.includes("mask") || queryLower.includes("मास्क")) {
      advisoryText = baseMsg + "• हवा में मौजूद सूक्ष्म प्रदूषकों (PM₂.₅) से बचने के लिए साधारण कपड़े वाले मास्क के स्थान पर हमेशा N95 रेस्पिरेटर मास्क का उपयोग करें।\n\nसुरक्षा टिप: मास्क का सही फिट होना और सील होना अनिवार्य है।";
    } else if (queryLower.includes("school") || queryLower.includes("स्कूल")) {
      advisoryText = baseMsg + "• स्कूल प्रशासकों को आउटडोर गतिविधियां रद्द कर देनी चाहिए। बच्चों को केवल बंद कमरों में रहने और कसरत से बचने की सलाह दी जाती है।\n\nसुरक्षा टिप: बच्चों की सुरक्षा के लिए स्कूल बसों में शीशे बंद रखें।";
    } else {
      advisoryText = baseMsg + "• प्रदूषित हवा के प्रभाव को कम करने के लिए पर्याप्त मात्रा में पानी पिएं। एंटीऑक्सीडेंट युक्त आहार का सेवन करें।\n\nसुरक्षा टिप: घर के भीतर खिड़कियां और दरवाजे बंद रखें।";
    }
  } else {
    let baseMsg = `VayuSense Citizen Shield Advisory: Current AQI in ${city.name} is ${aqiVal} (${label}).\n\n`;
    if (queryLower.includes("walk") || queryLower.includes("safe") || queryLower.includes("outside") || queryLower.includes("run")) {
      if (aqiVal > 150) {
        advisoryText = baseMsg + "• Outdoor physical exertion (running, brisk walks) is highly discouraged under current pollution levels.\n• Sensitive groups including elderly and children should strictly stay indoors.\n\nSafety Tip: Shift exercises indoors and keep windows closed.";
      } else {
        advisoryText = baseMsg + "• AQI is acceptable for outdoor activity, though sensitive individuals should watch for throat irritation or coughing.\n\nSafety Tip: Walk in parks away from vehicle-heavy roadways.";
      }
    } else if (queryLower.includes("mask")) {
      advisoryText = baseMsg + "• Standard surgical or cloth masks filter less than 15% of fine particulate matter. Use a certified N95 or FFP2 respirator for adequate exposure reduction.\n\nSafety Tip: Reuse respirator masks only if they maintain structural shape and clean seal.";
    } else if (queryLower.includes("school")) {
      advisoryText = baseMsg + "• Schools are advised to suspend physical education classes and outdoor assemblies. Ensure classrooms have functional particle filtration if possible.\n\nSafety Tip: Keep school bus windows closed during morning rush-hour transit.";
    } else {
      advisoryText = baseMsg + "• High particulate count may cause lung and eye irritation. Hydrate frequently to flush toxins and support airway lining.\n\nSafety Tip: Avoid lighting incense or candles indoors which increase local PM₂.₅ spikes.";
    }
  }
  
  return advisoryText;
}

function generateLocalNewsBriefing(tabType, city, regNews, natNews, wards) {
  const w1 = wards && wards[0] ? wards[0].name : "Central Plaza";
  const w2 = wards && wards[1] ? wards[1].name : "Industrial Node";
  
  if (tabType === "national") {
    return `VayuSense National Air Quality briefing:
CPCB monitors show major winter patterns activating GRAP III across northern corridors, halting regional construction.

• Supreme Court has ordered immediate suspension of all non-essential construction and demolition works.
• Solid waste schemes are driving open burning declines in tier-2 zones, though coal expansions project regional PM₂.₅ offsets.
• Five more cities have expanded ban scopes on diesel fleets over 10 years old.

Key Action: Accelerate electric transport incentives and secure border checkpoints for vehicle compliance.`;
  } else {
    return `VayuSense Regional briefing for ${city.name}:
Local sensors confirm elevated ambient counts in ${w1} and ${w2} sectors, driven by transit and localized project vectors.

• Greenfield clearances near ${w2} have sparked local environmental reviews due to cumulative emission concerns.
• Odd-even fleet curbs have been activated on transit avenues to reduce peak-hour nitrogen dioxide spikes.
• Special PCB squad enforcement has shut down unlicensed operations, driving a 35% localized recovery in PM₁₀ levels.

Key Action: Mobilize municipal water mist cannons on the high-emission corridor near ${w1}.`;
  }
}

function citizenAlertBody(lang, aqi, label) {
  if (lang === "telugu") {
    if (aqi > 200) {
      return `AQI ${aqi} (${label}). పిల్లలు, వృద్ధులు, శ్వాసకోశ సమస్యలు ఉన్నవారు బయటికి వెళ్లకూడదు. పాఠశాలలు బహిరంగ కార్యక్రమాలు నిలిపివేయాలి. తప్పనిసరైతే N95 మాస్క్ వాడండి.`;
    }
    if (aqi > 100) {
      return `AQI ${aqi} (${label}). సున్నిత వర్గాలు బహిరంగ శ్రమ తగ్గించాలి. పీక్ ట్రాఫిక్ సమయాల్లో బయట గడిపే సమయం పరిమితం చేయండి. అవసరమైతే N95 మాస్క్ వాడండి.`;
    }
    return `AQI ${aqi} (${label}). సాధారణంగా బయట కార్యకలాపాలు సురక్షితం. సున్నిత వర్గాలు రద్దీ రోడ్లకు దూరంగా ఉండి, గొంతు ఇబ్బంది ఉంటే లోపల విశ్రాంతి తీసుకోవాలి.`;
  }

  if (lang === "hindi") {
    if (aqi > 200) {
      return `AQI ${aqi} (${label}) है। बच्चों, बुजुर्गों और सांस के मरीजों को बाहर जाने से बचना चाहिए। स्कूल बाहरी गतिविधियां रोकें। जरूरी होने पर N95 मास्क पहनें।`;
    }
    if (aqi > 100) {
      return `AQI ${aqi} (${label}) है। संवेदनशील लोगों को बाहरी मेहनत कम करनी चाहिए। ट्रैफिक पीक घंटों में बाहर रहने का समय सीमित रखें। जरूरत हो तो N95 मास्क उपयोग करें।`;
    }
    return `AQI ${aqi} (${label}) है। सामान्य रूप से बाहर की गतिविधियां ठीक हैं। संवेदनशील लोग भीड़भाड़ वाली सड़कों से दूर रहें और असहजता होने पर घर के अंदर रहें।`;
  }

  if (aqi > 200) {
    return `AQI is ${aqi} (${label}). Children, elderly people, and respiratory patients should avoid outdoor exposure. Schools should pause outdoor sessions. Wear an N95 mask if you must go out.`;
  }
  if (aqi > 100) {
    return `AQI is ${aqi} (${label}). Sensitive groups should limit prolonged outdoor exertion, especially during traffic peak hours. Use an N95 mask for longer outdoor exposure.`;
  }
  return `AQI is ${aqi} (${label}). Outdoor activity is generally acceptable. Sensitive groups should still avoid high-traffic corridors and move indoors if irritation develops.`;
}

/* ── CARBON FOOTPRINT ENGINE ──
   Methodology note (shown to users too): these are estimation models built on
   published emission-factor ranges (CPCB / IPCC / MoEFCC transport & grid
   factors), not live per-source metering. They are meant to communicate
   relative scale and let users compare choices, not to serve as certified
   inventory-grade carbon accounting. */
const EMISSION_FACTORS = {
  petrolCarKm: 0.192, dieselCarKm: 0.171, bikeKm: 0.083, evCarKm: 0.053,
  busKm: 0.027, autoKm: 0.109, gridKwh: 0.716, lpgCylinder: 42.6,
  flightShortHrKm: 0.246, meatMealKg: 6.5, vegMealKg: 1.6,
};
const TREE_ABSORPTION_KG_YEAR = 21;

function personalCarbonFootprint({ commuteMode, commuteKmPerDay, kwhPerMonth, dietType, flightsShortPerYear=0 }) {
  const commuteFactor = {
    petrol: EMISSION_FACTORS.petrolCarKm, diesel: EMISSION_FACTORS.dieselCarKm,
    bike: EMISSION_FACTORS.bikeKm, ev: EMISSION_FACTORS.evCarKm,
    bus: EMISSION_FACTORS.busKm, auto: EMISSION_FACTORS.autoKm, walk_cycle: 0,
  }[commuteMode] ?? EMISSION_FACTORS.petrolCarKm;

  const commuteDailyKg = commuteFactor * (commuteKmPerDay || 0);
  const electricityDailyKg = ((kwhPerMonth || 0) * EMISSION_FACTORS.gridKwh) / 30;
  const dietDailyKg = dietType === "vegetarian" ? EMISSION_FACTORS.vegMealKg : EMISSION_FACTORS.meatMealKg;
  const flightDailyKg = ((flightsShortPerYear || 0) * 500 * EMISSION_FACTORS.flightShortHrKm) / 365;

  const dailyKg = commuteDailyKg + electricityDailyKg + dietDailyKg + flightDailyKg;
  const annualKg = dailyKg * 365;
  const treesToOffset = Math.ceil(annualKg / TREE_ABSORPTION_KG_YEAR);
  const nationalAvgAnnualKg = 1900;
  const vsNational = Math.round(((annualKg - nationalAvgAnnualKg) / nationalAvgAnnualKg) * 100);

  return {
    dailyKg: Math.round(dailyKg * 10) / 10,
    annualKg: Math.round(annualKg),
    annualTonnes: Math.round((annualKg / 1000) * 100) / 100,
    treesToOffset, vsNational,
    breakdown: {
      commute: Math.round(commuteDailyKg * 365),
      electricity: Math.round(electricityDailyKg * 365),
      diet: Math.round(dietDailyKg * 365),
      flights: Math.round(flightDailyKg * 365),
    }
  };
}

function localCarbonIntensity(ward, city) {
  const src = ward.src || { vehicular: 40, construction: 20, industrial: 25, burning: 15 };
  const co2Weight = src.vehicular * 0.9 + src.industrial * 1.3 + src.construction * 0.4 + src.burning * 0.6;
  const intensity = Math.min(100, Math.round(co2Weight / 1.3));
  let label = "Low", color = C.green;
  if (intensity > 70) { label = "Very High"; color = C.red; }
  else if (intensity > 50) { label = "High"; color = C.saffron; }
  else if (intensity > 30) { label = "Moderate"; color = C.amber; }
  return { intensity, label, color, dominant: src.industrial >= src.vehicular ? "Industrial" : "Vehicular" };
}

/* ── FUTURE RISK / SEASONAL OUTLOOK ENGINE ──
   Rule-based seasonal model using documented Indian air-quality seasonal
   patterns (post-monsoon stubble burning in the north, pre-monsoon dust in the
   west/north, monsoon washout everywhere, winter inversion trapping). This is
   a statistical/climatological pattern layered on the live current AQI — it is
   explicitly a model, not a sensor reading, and is labelled as such in the UI. */
function seasonalRiskOutlook(city, currentAQI) {
  const month = new Date().getMonth();
  const region = city.region || "south";
  const seasonalCurve = [1.35,1.25,1.05,0.95,0.90,0.75,0.65,0.65,0.75,1.10,1.45,1.40];
  const regionAmp = { north:1.25, central:1.1, west:1.0, east:1.05, south:0.85, northeast:0.8 }[region] || 1;
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const outlook = [];
  for (let i = 0; i < 6; i++) {
    const m = (month + i) % 12;
    const baseMultiplier = seasonalCurve[m] * regionAmp;
    const projected = Math.round(currentAQI * (0.55 + baseMultiplier * 0.45));
    outlook.push({ month: months[m], projectedAQI: Math.max(35, Math.min(420, projected)), multiplier: Math.round(baseMultiplier*100)/100 });
  }
  const peakMonth = outlook.reduce((a,b)=> b.projectedAQI > a.projectedAQI ? b : a, outlook[0]);
  const events = [];
  if (region === "north" || region === "central") {
    events.push({ window: "Oct 15 – Nov 20", label: "Stubble-burning + Diwali overlap", severity: "critical" });
    events.push({ window: "Dec – Jan", label: "Winter temperature inversion traps particulates", severity: "high" });
  }
  if (region === "north" || region === "west") {
    events.push({ window: "Apr – Jun", label: "Pre-monsoon dust storms elevate PM₁₀", severity: "moderate" });
  }
  events.push({ window: "Jul – Sep", label: "Monsoon washout — seasonal low", severity: "positive" });
  const longTermNote = "Population-level studies associate long-term exposure above WHO PM2.5 guidelines with higher rates of cardiopulmonary illness across large cohorts — this is a general public-health pattern, not a prediction about any individual.";
  return { outlook, peakMonth, events, longTermNote };
}

/* ── PRIMITIVES ── */
const Pill = ({label,color,bg}) => (
  <span style={{fontSize:9,fontFamily:"'JetBrains Mono',monospace",letterSpacing:".08em",color,background:bg||color+"18",border:`1px solid ${color}25`,padding:"2px 8px",borderRadius:20,fontWeight:600,whiteSpace:"nowrap"}}>{label}</span>
);
const Divider = ({my=12}) => <div style={{height:1,background:C.border,margin:`${my}px 0`}}/>;
const Card = ({children,style={}}) => (
  <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:12,padding:"17px 19px",boxShadow:"0 1px 6px rgba(30,26,22,.05)",...style}}>{children}</div>
);
const SH = ({title,sub}) => (
  <div style={{marginBottom:18}}>
    <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:700,color:C.ink,letterSpacing:"-.02em",lineHeight:1.2}}>{title}</h2>
    {sub && <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:C.stone,marginTop:4,letterSpacing:".1em"}}>{sub}</p>}
  </div>
);
const Shim = ({w="100%",h=10}) => (
  <div style={{width:w,height:h,borderRadius:4,background:`linear-gradient(90deg,${C.pearl},${C.silk},${C.pearl})`,backgroundSize:"400px",animation:"shimmer 1.4s infinite"}}/>
);

/* ── DANGER GAUGE ── */
function DangerGauge({score}) {
  const dl = dangerLevel(score);
  const angle = -135 + (score/100)*270;
  const cx=60,cy=60,r=44;
  const toXY = deg => {const rad=(deg-90)*Math.PI/180; return [cx+r*Math.cos(rad),cy+r*Math.sin(rad)];};
  const arcPath = (startDeg,endDeg,radius) => {
    const[x1,y1]=toXY(startDeg),[x2,y2]=toXY(endDeg);
    const large=endDeg-startDeg>180?1:0;
    return `M${x1},${y1} A${radius},${radius} 0 ${large} 1 ${x2},${y2}`;
  };
  const bands = [{start:-135,end:-63,color:C.green},{start:-63,end:9,color:C.amber},{start:9,end:81,color:C.saffron},{start:81,end:135,color:C.red}];
  const [nx,ny] = toXY(angle);
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <svg width="120" height="90" viewBox="0 0 120 90">
        {bands.map((b,i)=><path key={i} d={arcPath(b.start,b.end,r)} fill="none" stroke={b.color} strokeWidth="8" strokeLinecap="round" opacity=".7"/>)}
        <path d={arcPath(-135,angle,r)} fill="none" stroke={dl.color} strokeWidth="8" strokeLinecap="round"/>
        <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={C.ink} strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx={cx} cy={cy} r="4" fill={C.ink}/>
        <text x={cx} y={cy+18} textAnchor="middle" fill={dl.color} fontSize="17" fontWeight="700" fontFamily="'JetBrains Mono',monospace">{score}</text>
        <text x={cx} y={cy+30} textAnchor="middle" fill={C.stone} fontSize="7" fontFamily="'Plus Jakarta Sans',sans-serif">/100</text>
      </svg>
      <Pill label={`DANGER: ${dl.label.toUpperCase()}`} color={dl.color} bg={dl.bg}/>
    </div>
  );
}

/* ── INDIA MAP ── */
function IndiaMap({cities, selected, onSelect, tick}) {
  const W=500,H=530,GEO={minLat:7.5,maxLat:37,minLng:67,maxLng:97.5};
  const proj=(lat,lng)=>[((lng-GEO.minLng)/(GEO.maxLng-GEO.minLng))*W,((GEO.maxLat-lat)/(GEO.maxLat-GEO.minLat))*H];
  return (
    <div style={{background:"#EDF5F7",borderRadius:12,overflow:"hidden",border:`1px solid ${C.border}`}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",display:"block"}}>
        <defs>
          <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r=".5" fill={C.teal} opacity=".14"/></pattern>
          <filter id="gf"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width={W} height={H} fill="url(#dots)"/>
        <path d="M170,13 L188,8 L212,14 L236,10 L260,18 L282,12 L304,20 L320,29 L336,42 L349,38 L362,53 L374,48 L384,62 L396,70 L400,87 L408,97 L403,113 L410,127 L418,141 L426,156 L430,172 L436,186 L433,202 L426,216 L418,228 L406,237 L394,247 L383,259 L374,272 L367,287 L361,303 L355,319 L347,335 L337,349 L327,363 L314,377 L301,390 L288,402 L275,416 L262,430 L248,445 L235,460 L222,472 L210,484 L198,496 L187,484 L177,470 L168,455 L160,439 L153,422 L149,404 L151,386 L158,370 L165,355 L168,339 L162,325 L155,311 L148,297 L138,282 L128,267 L118,252 L108,237 L100,221 L94,205 L90,188 L86,171 L82,154 L78,137 L75,120 L72,103 L74,87 L80,73 L88,59 L98,47 L110,37 L124,29 L138,21 L153,15 Z"
          fill={C.pearl} stroke={C.borderD} strokeWidth="1.3"/>
        <ellipse cx="442" cy="310" rx="7" ry="15" fill={C.pearl} stroke={C.borderD} strokeWidth="1" opacity=".8"/>
        {cities.map(city=>{
          const [x,y]=proj(city.lat,city.lng);
          const aqi=liveAQI(city,tick);
          const info=aqiInfo(aqi);
          const sel=selected?.id===city.id;
          const r=8+(aqi/360)*14;
          // Avoid drawing off-screen coordinates
          if(x < 0 || x > W || y < 0 || y > H) return null;
          return (
            <g key={city.id} onClick={()=>onSelect(city)} style={{cursor:"pointer"}}>
              <circle cx={x} cy={y} r={r*2} fill={info.band} opacity=".05"/>
              <circle cx={x} cy={y} r={r*1.4} fill={info.band} opacity=".10"/>
              <circle cx={x} cy={y} r={r} fill={info.band} opacity={sel?0.95:0.70}
                stroke={sel?C.ink:"none"} strokeWidth={sel?1.5:0}
                filter={aqi>250?"url(#gf)":"none"}/>
              {sel&&<circle cx={x} cy={y} r={r+6} fill="none" stroke={C.saffron} strokeWidth="1.5">
                <animate attributeName="r" values={`${r+4};${r+12};${r+4}`} dur="2s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values=".8;0;.8" dur="2s" repeatCount="indefinite"/>
              </circle>}
              {(r>18||sel)&&<text x={x} y={y+1} textAnchor="middle" dominantBaseline="middle" fill={C.white} fontSize="9" fontWeight="600" fontFamily="'JetBrains Mono',monospace" style={{pointerEvents:"none"}}>{aqi}</text>}
              <text x={x} y={y+r+10} textAnchor="middle" fill={sel?C.saffron:C.slate} fontSize={sel?8.5:7.5} fontFamily="'Plus Jakarta Sans',sans-serif" fontWeight={sel?"600":"400"} style={{pointerEvents:"none"}}>{city.name}</text>
            </g>
          );
        })}
        <g transform={`translate(${W-34},24)`}>
          <circle r="13" fill={C.white} stroke={C.border} strokeWidth=".8" opacity=".95"/>
          <text y="-4" textAnchor="middle" fill={C.saffron} fontSize="7" fontWeight="700" fontFamily="'JetBrains Mono',monospace">N</text>
          <line x1="0" y1="-2" x2="0" y2="2" stroke={C.saffron} strokeWidth="1.2"/>
          <line x1="-2" y1="0" x2="2" y2="0" stroke={C.stone} strokeWidth=".8"/>
        </g>
        <g transform="translate(10,10)">
          <rect width="66" height="16" rx="8" fill={C.white} stroke={C.border} strokeWidth=".7" opacity=".95"/>
          <circle cx="9" cy="8" r="3" fill={C.green}><animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite"/></circle>
          <text x="17" y="11.5" fill={C.slate} fontSize="7.5" fontFamily="'JetBrains Mono',monospace">CPCB LIVE</text>
        </g>
        <g transform={`translate(10,${H-62})`}>
          <rect width="128" height="54" rx="6" fill={C.white} opacity=".93" stroke={C.border} strokeWidth=".7"/>
          <text x="8" y="12" fill={C.stone} fontSize="7" fontFamily="'JetBrains Mono',monospace">AQI SCALE</text>
          {[{l:"Good ≤50",c:C.green},{l:"Moderate ≤200",c:C.amber},{l:"Poor ≤300",c:C.saffron},{l:"Severe 400+",c:C.red}].map((item,i)=>(
            <g key={i} transform={`translate(8,${17+i*9})`}>
              <circle cx="3.5" cy="3.5" r="3" fill={item.c} opacity=".85"/>
              <text x="10" y="6.5" fill={C.slate} fontSize="7" fontFamily="'Plus Jakarta Sans',sans-serif">{item.l}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/* ── DONUT ── */
function Donut({src}) {
  const keys=["vehicular","construction","industrial","burning"];
  const colors=[C.amber,C.saffron,C.red,"#92400E"];
  const labels=["Vehicular","Construction","Industrial","Burning"];
  const total=keys.reduce((s,k)=>s+(src[k]||0),0)||100;
  let cum=0;
  const cx=50,cy=50,r=40,inner=25;
  const polar=(a,rad)=>{const t=(a-90)*Math.PI/180;return[cx+rad*Math.cos(t),cy+rad*Math.sin(t)];};
  const segs=keys.map((k,i)=>{const p=src[k]||0,s=(cum/total)*360;cum+=p;const e=(cum/total)*360;return{k,p,s,e,color:colors[i],label:labels[i]};});
  const dominant = segs.reduce((a,b)=>b.p>a.p?b:a, segs[0]);
  return (
    <div style={{display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
      <svg width="100" height="100" viewBox="0 0 100 100" style={{flexShrink:0}}>
        {segs.map(seg=>{
          const[o1x,o1y]=polar(seg.s,r),[o2x,o2y]=polar(seg.e-.8,r),[i1x,i1y]=polar(seg.e-.8,inner),[i2x,i2y]=polar(seg.s,inner);
          const lg=seg.e-seg.s>180?1:0;
          return seg.p>0?<path key={seg.k} d={`M${o1x},${o1y} A${r},${r} 0 ${lg} 1 ${o2x},${o2y} L${i1x},${i1y} A${inner},${inner} 0 ${lg} 0 ${i2x},${i2y} Z`} fill={seg.color} opacity=".85"/>:null;
        })}
        <circle cx={cx} cy={cy} r={inner-1} fill={C.white}/>
        <text x={cx} y={cx-4} textAnchor="middle" fill={dominant.color} fontSize="13" fontWeight="700" fontFamily="'JetBrains Mono',monospace">{dominant.p}%</text>
        <text x={cx} y={cx+9} textAnchor="middle" fill={C.stone} fontSize="6.5" fontFamily="'Plus Jakarta Sans',sans-serif">{dominant.label.toLowerCase().slice(0,8)}</text>
      </svg>
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {segs.map(s=>(
          <div key={s.k} style={{display:"flex",alignItems:"center",gap:7}}>
            <div style={{width:7,height:7,borderRadius:2,background:s.color,flexShrink:0}}/>
            <span style={{fontSize:10,color:C.slate,width:84}}>{s.label}</span>
            <span style={{fontSize:11,fontWeight:700,color:C.ink,fontFamily:"'JetBrains Mono',monospace"}}>{s.p}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── SPARKLINE ── */
function Sparkline({data}) {
  const W=520,H=100,pad={t:12,b:26,l:6,r:6};
  const iW=W-pad.l-pad.r,iH=H-pad.t-pad.b;
  const aqis = data.map(d=>d.aqi);
  const max = Math.max(...aqis, 200);
  const min = Math.min(...aqis, 40);
  const range = max - min || 1;
  const pts=data.map((d,i)=>[pad.l+(i/(data.length-1))*iW,pad.t+(1-(d.aqi-min)/range)*iH]);
  const line=pts.map((p,i)=>`${i===0?"M":"L"}${p[0]},${p[1]}`).join(" ");
  const area=`${line} L${pts[pts.length-1][0]},${H-pad.b} L${pts[0][0]},${H-pad.b}Z`;
  const cY=pad.t+(1-(200-min)/range)*iH;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",display:"block"}}>
      <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.saffron} stopOpacity=".2"/><stop offset="100%" stopColor={C.saffron} stopOpacity=".01"/></linearGradient></defs>
      {[.33,.66].map((t,i)=><line key={i} x1={pad.l} y1={pad.t+t*iH} x2={W-pad.r} y2={pad.t+t*iH} stroke={C.silk} strokeWidth=".8" strokeDasharray="4,6"/>)}
      <line x1={pad.l} y1={cY} x2={W-pad.r} y2={cY} stroke={C.red} strokeWidth=".8" strokeDasharray="5,4" opacity=".5"/>
      <text x={W-pad.r-3} y={cY-4} fill={C.red} fontSize="7" textAnchor="end" fontFamily="'JetBrains Mono',monospace" opacity=".7">AQI 200</text>
      <path d={area} fill="url(#sg)"/>
      <path d={line} fill="none" stroke={C.saffron} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p,i)=>(
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="2.5" fill={C.white} stroke={aqiInfo(data[i].aqi).band} strokeWidth="1.4"/>
          <text x={p[0]} y={H-5} textAnchor="middle" fill={C.stone} fontSize="7" fontFamily="'JetBrains Mono',monospace">{data[i].h}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── NEWS CARD ── */
function NewsCard({item,expanded,onToggle}) {
  const sm=smeta(item.sev), tm=tmeta(item.type);
  return (
    <div style={{background:C.white,border:`1.5px solid ${C.border}`,borderLeft:`4px solid ${sm.color}`,borderRadius:12,marginBottom:9,boxShadow:"0 1px 4px rgba(30,26,22,.04)"}}>
      <div style={{padding:"13px 15px",cursor:"pointer"}} onClick={onToggle}>
        <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:7,flexWrap:"wrap"}}>
          <Pill label={item.type} color={tm.color} bg={tm.bg}/>
          <Pill label={`${sm.dot} ${item.impact}`} color={sm.color} bg={sm.bg}/>
          <span style={{fontSize:9,color:C.stone,fontFamily:"'JetBrains Mono',monospace",marginLeft:"auto"}}>{item.date}</span>
        </div>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:C.ink,lineHeight:1.45,marginBottom:7}}>{item.headline}</h3>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
            {item.tags.map(tag=><span key={tag} style={{fontSize:8.5,color:C.stone,background:C.pearl,border:`1px solid ${C.border}`,padding:"2px 7px",borderRadius:20,fontFamily:"'JetBrains Mono',monospace"}}>{tag}</span>)}
          </div>
          <span style={{fontSize:10,color:C.saffron,fontWeight:600}}>{expanded?"Hide ↑":"Read ↓"}</span>
        </div>
      </div>
      {expanded&&(
        <div style={{borderTop:`1px solid ${C.border}`,padding:"12px 15px",background:C.snow}}>
          <p style={{fontSize:12,color:C.slate,lineHeight:1.75,marginBottom:10}}>{item.summary}</p>
          <div style={{background:sm.bg,border:`1px solid ${sm.color}25`,borderRadius:8,padding:"9px 12px",marginBottom:8}}>
            <div style={{fontSize:8.5,fontFamily:"'JetBrains Mono',monospace",color:sm.color,letterSpacing:".1em",marginBottom:3}}>PROJECTED AQI IMPACT</div>
            <div style={{fontSize:13,fontWeight:600,color:sm.color}}>{item.impact}</div>
          </div>
          <div style={{fontSize:11,color:C.stone}}><b style={{color:C.ink}}>Source: </b>{item.source}</div>
        </div>
      )}
    </div>
  );
}

/* ── SEARCH BOX ── */
function SearchBox({value,onChange,onSelect,results,loading}) {
  const [open,setOpen]=useState(false);
  const ref=useRef();
  useEffect(()=>{
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);
  return (
    <div ref={ref} style={{position:"relative",width:"100%"}}>
      <div style={{position:"relative"}}>
        <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:13,pointerEvents:"none"}}>🔍</span>
        {loading&&<div style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",width:13,height:13,border:`2px solid ${C.saffron}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin .7s linear infinite"}}/>}
        <input value={value} onChange={e=>{onChange(e.target.value);setOpen(true);}}
          onFocus={e=>{
            e.target.style.borderColor=C.saffron;
            e.target.style.boxShadow=`0 0 0 3px ${C.saffron}18`;
            setOpen(true);
          }}
          placeholder="Search any city, village, or area in India…"
          style={{width:"100%",padding:"9px 12px 9px 30px",background:C.white,border:`1.5px solid ${C.border}`,borderRadius:9,fontSize:12,color:C.ink,fontFamily:"'Plus Jakarta Sans',sans-serif",outline:"none",transition:"all .15s"}}
          onBlur={e=>{
            e.target.style.borderColor=C.border;
            e.target.style.boxShadow="none";
          }}
        />
      </div>
      {open&&results.length>0&&(
        <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,zIndex:600,background:C.white,border:`1.5px solid ${C.border}`,borderRadius:10,boxShadow:"0 8px 30px rgba(30,26,22,.15)",overflow:"hidden",maxHeight:280,overflowY:"auto"}}>
          {results.map((city,i)=>{
            const hasAQI = city.baseAQI != null;
            const info = hasAQI ? aqiInfo(city.baseAQI) : null;
            return (
              <div key={city.id} onClick={()=>{onSelect(city);setOpen(false);}}
                style={{display:"flex",alignItems:"center",gap:12,padding:"10px 13px",cursor:"pointer",borderBottom:i<results.length-1?`1px solid ${C.pearl}`:"none",transition:"background .1s"}}
                onMouseEnter={e=>e.currentTarget.style.background=C.saffronBg}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <span style={{fontSize:14}}>📍</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.ink}}>{city.name}</div>
                  <div style={{fontSize:9.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>{city.state}{city.isCustom?" · live lookup":""}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  {hasAQI ? (
                    <>
                      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:15,fontWeight:700,color:info.color}}>{city.baseAQI}</div>
                      <Pill label={info.label} color={info.color} bg={info.bg}/>
                    </>
                  ) : (
                    <Pill label="FETCH ON SELECT" color={C.teal} bg={C.tealBg}/>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ── TOP 10 LIST ── */
function Top10({cities,tick,onSelect}) {
  const sorted = useMemo(()=>[...cities].sort((a,b)=>liveAQI(b,tick)-liveAQI(a,tick)),[cities, tick]);
  const worst10=sorted.slice(0,10);
  const best10=[...cities].sort((a,b)=>liveAQI(a,tick)-liveAQI(b,tick)).slice(0,10);
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:16}}>
      {[{title:"🔴 Most Polluted",list:worst10,dir:"desc"},{title:"🟢 Cleanest Air",list:best10,dir:"asc"}].map(({title,list,dir})=>(
        <Card key={dir} style={{padding:0}}>
          <div style={{padding:"12px 15px",borderBottom:`1px solid ${C.border}`,background:dir==="desc"?C.redBg:C.greenBg,borderRadius:"12px 12px 0 0"}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:dir==="desc"?C.red:C.green}}>{title}</div>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:2}}>TOP 10 · LIVE RANKING</div>
          </div>
          {list.map((c,i)=>{
            const aqi=liveAQI(c,tick),info=aqiInfo(aqi);
            return (
              <div key={c.id} onClick={()=>onSelect(c)}
                style={{display:"flex",alignItems:"center",gap:10,padding:"9px 15px",borderBottom:i<9?`1px solid ${C.border}`:"none",cursor:"pointer",transition:"background .12s"}}
                onMouseEnter={e=>e.currentTarget.style.background=C.saffronBg}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{width:22,height:22,borderRadius:6,background:dir==="desc"?C.redBg:C.greenBg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:11,fontWeight:700,color:dir==="desc"?C.red:C.green,flexShrink:0}}>#{i+1}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.ink}}>{c.name}</div>
                  <div style={{fontSize:9,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>{c.state}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:15,fontWeight:700,color:info.color}}>{aqi}</div>
                  <div style={{fontSize:8.5,color:info.color,fontFamily:"'JetBrains Mono',monospace"}}>{info.label}</div>
                </div>
              </div>
            );
          })}
        </Card>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN APP
 ═══════════════════════════════════════════════════════ */
export default function VayuSense() {
  const [tab,       setTab]     = useState("command");
  const [tick,      setTick]    = useState(0);
  const [city,      setCity]    = useState(CITIES.find(c=>c.id==="vijayawada"));
  const [ward,      setWard]    = useState(null);
  const [searchQ,   setSearchQ] = useState("Vijayawada");
  const [searchRes, setSearchR] = useState([]);
  const [locSt,     setLocSt]   = useState("idle"); // idle|loading|done|error
  const [mapView,   setMapView] = useState("india");
  const [attrTxt,   setAttrTxt] = useState("");
  const [attrLoad,  setAttrL]   = useState(false);
  const [civQ,      setCivQ]    = useState("");
  const [civR,      setCivR]    = useState("");
  const [civLoad,   setCivL]    = useState(false);
  const [lang,      setLang]    = useState("english");
  const [actions,   setActions] = useState(ACTIONS);
  const [intLog,    setIntLog]  = useState([]);
  const [newsTab,   setNewsTab] = useState("national");
  const [newsTxt,   setNewsTxt] = useState("");
  const [newsLoad,  setNewsL]   = useState(false);
  const [expanded,  setExp]     = useState({});

  // Dynamic Geocoding & Open-Meteo State
  const [livePollutants, setLivePollutants] = useState(null);
  const [forecastData, setForecastData] = useState(FORECAST);
  const [wards, setWards] = useState([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(false);

  // AI attribution source — tells the UI whether the last answer came from the
  // real Groq API (via /api/*) or the local rule-based simulation fallback.
  const [attrSource, setAttrSource] = useState(null);
  const [civSource,  setCivSource]  = useState(null);
  const [newsSource, setNewsSource] = useState(null);

  // Carbon footprint calculator inputs
  const [carbonForm, setCarbonForm] = useState({ commuteMode:"petrol", commuteKmPerDay:15, kwhPerMonth:180, dietType:"mixed", flightsShortPerYear:1 });

  const selWard  = ward || wards[0] || {id:1,name:"Central Plaza",aqi:150,pm25:80,src:{vehicular:50,construction:20,industrial:20,burning:10},schools:2,hospitals:1};
  
  // Real-time value mappings
  const cityAQI  = livePollutants ? livePollutants.aqi : liveAQI(city, tick);
  const animAQI  = useCountUp(cityAQI);
  const aqiM     = aqiInfo(cityAQI);
  
  const currentPM25 = livePollutants?.pm25 ?? city.pm25 ?? Math.round(cityAQI * 0.55);
  const currentPM10 = livePollutants?.pm10 ?? city.pm10 ?? Math.round(cityAQI * 0.8);
  const currentNO2  = livePollutants?.no2 ?? city.no2 ?? Math.round(cityAQI * 0.28);
  const currentSO2  = livePollutants?.so2 ?? city.so2 ?? Math.round(cityAQI * 0.12);
  const currentCO   = livePollutants?.co ?? 0.6;
  
  const dScore   = dangerScore(cityAQI, currentPM25, selWard.schools, selWard.hospitals);
  const regNews  = getRegNews(city, wards);

  // Derived (not hardcoded) alert counts — computed from the same live wards/news data
  // the rest of the UI already shows, so they always stay in sync with what's on screen.
  const criticalWardCount = wards.filter(w => w.aqi > 200).length;
  const activeAlertsCount = criticalWardCount + regNews.filter(n=>n.sev==="critical").length + NAT_NEWS.filter(n=>n.sev==="critical").length;
  const totalAlertsToday = activeAlertsCount + wards.filter(w => w.aqi > 100 && w.aqi <= 200).length;
  const who24hGuideline = 15; // WHO 2021 24-hour PM2.5 guideline, μg/m³
  const pm25VsWho = who24hGuideline > 0 ? Math.round(((currentPM25 - who24hGuideline) / who24hGuideline) * 100) : 0;
  const carbonResult = personalCarbonFootprint(carbonForm);
  const carbonIntensity = localCarbonIntensity(selWard, city);
  const riskOutlook = seasonalRiskOutlook(city, cityAQI);

  useEffect(()=>{const id=setInterval(()=>setTick(t=>t+1),3500);return()=>clearInterval(id);},[]);
  useEffect(()=>{ loadGeoCacheFromStorage(); autoDetect(); },[]);

  // 1. Nationwide Nominatim Geocoding Search Box Effect — covers ANY city, town,
  //    village or ward in India (not limited to the curated CITIES list, which
  //    is only used as a fast-path / offline fallback and starting map view).
  useEffect(() => {
    const q = searchQ.trim();
    if (!q || (city && q.toLowerCase() === city.name.toLowerCase())) {
      setSearchR([]);
      return;
    }

    const localMatches = CITIES.filter(c =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.state.toLowerCase().includes(q.toLowerCase())
    );
    setSearchR(localMatches);

    if (q.length < 3) return;

    const controller = new AbortController();
    const delayDebounce = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(q)}&countrycodes=in&limit=10`;
        const data = await throttledFetchJson(url, { signal: controller.signal });

        const geoMatches = data.map(item => {
          const addr = item.address || {};
          const name = addr.suburb || addr.neighbourhood || addr.village || addr.town || addr.city_district || addr.city || item.display_name.split(",")[0].trim();
          const state = addr.state || "India";
          return {
            id: `geo-${item.place_id}`,
            name, state,
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
            baseAQI: null, pm25: null, pm10: null, no2: null, so2: null,
            pop: "Live-geocoded area",
            region: guessRegion(state),
            isCustom: true,
          };
        });

        setSearchR(prev => {
          const combined = [...prev];
          geoMatches.forEach(g => {
            if (!combined.some(c => c.name.toLowerCase() === g.name.toLowerCase() && c.state.toLowerCase() === g.state.toLowerCase())) {
              combined.push(g);
            }
          });
          return combined.slice(0, 12);
        });
      } catch (err) {
        if (err.name !== "AbortError") console.error("Geocoding fetch failed:", err);
      }
    }, 700);

    return () => { clearTimeout(delayDebounce); controller.abort(); };
  }, [searchQ, city]);

  // 2. Live Air Quality + Weather (Open-Meteo — no key required) for Selected City
  useEffect(() => {
    if (!city) return;
    let isMounted = true;
    const controller = new AbortController();
    setWeatherError(false);

    const fetchAQIData = async () => {
      setApiLoading(true);
      try {
        const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lng}&current=us_aqi,pm2_5,pm10,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide&hourly=us_aqi&forecast_days=5&timezone=auto`;
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m&timezone=auto`;

        const [aqiRes, weatherRes] = await Promise.all([
          fetch(aqiUrl, { signal: controller.signal }),
          fetch(weatherUrl, { signal: controller.signal }),
        ]);
        const data = await aqiRes.json();
        const wdata = await weatherRes.json().catch(() => null);

        if (!isMounted) return;

        if (data?.current) {
          setLivePollutants({
            aqi: Math.round(data.current.us_aqi ?? city.baseAQI ?? 150),
            pm25: Math.round(data.current.pm2_5 ?? city.pm25 ?? 80),
            pm10: Math.round(data.current.pm10 ?? city.pm10 ?? 120),
            no2: Math.round(data.current.nitrogen_dioxide ?? city.no2 ?? 40),
            so2: Math.round(data.current.sulphur_dioxide ?? city.so2 ?? 18),
            co: parseFloat((data.current.carbon_monoxide ?? 0.6).toFixed(1)),
          });
        }

        if (wdata?.current) {
          setWeather({
            tempC: Math.round(wdata.current.temperature_2m),
            humidity: Math.round(wdata.current.relative_humidity_2m),
            windKmh: Math.round(wdata.current.wind_speed_10m),
            windDir: degToCompass(wdata.current.wind_direction_10m),
          });
        } else if (isMounted) {
          setWeatherError(true);
        }

        if (data?.hourly?.us_aqi) {
          const aqis = data.hourly.us_aqi;
          const len = aqis.length;
          // Clamp index so we never exceed available data
          const at = (i) => Math.round(aqis[Math.min(i, len-1)] ?? city.baseAQI ?? 150);
          setForecastData([
            { h: "Now", aqi: at(0) }, { h: "3h", aqi: at(3) }, { h: "6h", aqi: at(6) },
            { h: "9h", aqi: at(9) }, { h: "12h", aqi: at(12) }, { h: "15h", aqi: at(15) },
            { h: "18h", aqi: at(18) }, { h: "21h", aqi: at(21) }, { h: "+24h", aqi: at(24) },
            { h: "+48h", aqi: at(48) }, { h: "+72h", aqi: at(72) }, { h: "+96h", aqi: at(Math.min(96, len-1)) },
          ]);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Open-Meteo load failed, using local simulation:", error);
          if (isMounted) setWeatherError(true);
        }
      } finally {
        if (isMounted) setApiLoading(false);
      }
    };

    fetchAQIData();
    return () => { isMounted = false; controller.abort(); };
  }, [city.lat, city.lng]);

  // 3. Procedural & Geocoded Sub-Areas / Wards Loader — works for literally any
  //    lat/lng in India: tries real OSM suburbs first, then a deterministic,
  //    full-string-hash procedural generator as a fallback (never silently
  //    reuses another city's data).
  //    NOTE: intentionally does NOT depend on livePollutants.aqi to avoid a
  //    cascade re-fetch every time the live AQI ticks — wards are refreshed
  //    only when the city itself changes.
  useEffect(() => {
    if (!city) return;
    let isMounted = true;
    const controller = new AbortController();
    // Use the city's static baseAQI for seeding ward offsets so we don't
    // re-trigger this entire expensive geocoding call every time live AQI updates.
    const baseAQI = city.baseAQI ?? 150;

    const loadWards = async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent("suburb near " + city.name)}&limit=6&countrycodes=in`;
        const data = await throttledFetchJson(url, { signal: controller.signal });

        if (!isMounted) return;
        if (data && data.length >= 3) {
          const mapped = data.map((item, index) => {
            const areaName = item.display_name.split(",")[0].trim();
            const hash = hashString(`${city.name}-${areaName}-${index}`) % 100;
            const offset = -15 + (hash % 35);
            const a = Math.max(30, baseAQI + offset);
            const p = Math.max(8, Math.round(a * 0.55));
            return {
              id: index + 1, name: areaName, aqi: a, pm25: p,
              src: {
                vehicular: 40 + (hash % 20),
                construction: 15 + ((hash * 7) % 20),
                industrial: 10 + ((hash * 13) % 20),
                burning: 5 + ((hash * 17) % 15),
              },
              schools: (hash % 4) + 1, hospitals: (hash % 3),
            };
          });
          setWards(mapped);
          setWard(mapped[0]);
        } else {
          const procedurals = getWards(city.id, city.name, baseAQI);
          setWards(procedurals);
          setWard(procedurals[0]);
        }
      } catch (err) {
        if (isMounted) {
          const procedurals = getWards(city.id, city.name, baseAQI);
          setWards(procedurals);
          setWard(procedurals[0]);
        }
      }
    };

    loadWards();
    return () => { isMounted = false; controller.abort(); };
  }, [city.id, city.lat, city.lng]);

  // Inject selected custom city into map
  const mapCities = useMemo(() => {
    if (city && city.isCustom) {
      if (!CITIES.some(c => c.id === city.id)) {
        return [city, ...CITIES];
      }
    }
    return CITIES;
  }, [city]);

  function autoDetect() {
    if (!navigator.geolocation) { setLocSt("error"); return; }
    setLocSt("loading");
    navigator.geolocation.getCurrentPosition(async pos=>{
      const {latitude:lat,longitude:lng}=pos.coords;

      try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
        const data = await throttledFetchJson(url);

        if (data && data.address) {
          const name = data.address.suburb || data.address.neighbourhood || data.address.village || data.address.town || data.address.city || data.address.county || "Detected Area";
          const state = data.address.state || "India";
          const customLoc = {
            id: `loc-${lat}-${lng}`, name, state, lat, lng,
            baseAQI: null, pm25: null, pm10: null, no2: null, so2: null,
            pop: "My Location", region: guessRegion(state), isCustom: true,
          };
          doSelectCity(customLoc);
          setLocSt("done");
        } else {
          fallbackToNearest(lat, lng);
        }
      } catch (err) {
        console.warn("Reverse geocoding failed, snapping to nearest static city:", err);
        fallbackToNearest(lat, lng);
      }
    },()=>setLocSt("error"),{timeout:8000,maximumAge:60000});
  }

  function fallbackToNearest(lat, lng) {
    let near=CITIES[0],minD=Infinity;
    CITIES.forEach(c=>{const d=Math.hypot(c.lat-lat,c.lng-lng);if(d<minD){minD=d;near=c;}});
    doSelectCity(near); setLocSt("done");
  }

  function doSelectCity(c) {
    setCity(c); setWard(null); setAttrTxt(""); setSearchQ(c.name); setSearchR([]);
    setNewsTxt(""); setCivR(""); setLivePollutants(null); setWeather(null); setWeatherError(false);
    setAttrSource(null); setCivSource(null); setNewsSource(null);
  }

  async function runAttrib() {
    setAttrL(true); setAttrTxt("");
    const { text, source } = await callAI(
      "/api/attribution",
      { ward: selWard, city: { name: city.name, state: city.state }, aqi: cityAQI },
      () => generateLocalAttribution(selWard, city, cityAQI)
    );
    setAttrTxt(text); setAttrSource(source); setAttrL(false);
  }

  async function runCivilian() {
    if(!civQ.trim())return;
    setCivL(true); setCivR("");
    const { text, source } = await callAI(
      "/api/citizen-advisor",
      { question: civQ, city: { name: city.name }, aqi: cityAQI, lang },
      () => generateLocalAdvisory(civQ, city, cityAQI, lang)
    );
    setCivR(text); setCivSource(source); setCivL(false);
  }

  async function runNewsBriefing() {
    setNewsL(true); setNewsTxt("");
    const { text, source } = await callAI(
      "/api/news-briefing",
      { tabType: newsTab, city: { name: city.name, state: city.state }, wards: wards.slice(0,3).map(w=>w.name) },
      () => generateLocalNewsBriefing(newsTab, city, regNews, NAT_NEWS, wards)
    );
    setNewsTxt(text); setNewsSource(source); setNewsL(false);
  }

  function markDone(id) {
    const a=actions.find(x=>x.id===id);
    setActions(prev=>prev.map(x=>x.id===id?{...x,status:"completed"}:x));
    if(a)setIntLog(prev=>[{...a,t:new Date().toLocaleTimeString()},...prev]);
  }

  const ALERTS={
    english:{head:`⚠️ Health Alert — ${city.name}`,body:citizenAlertBody("english", cityAQI, aqiM.label),foot:`VayuSense AI · CPCB · ${city.state} PCB`},
    telugu:{head:`⚠️ ఆరోగ్య హెచ్చరిక — ${city.name}`,body:citizenAlertBody("telugu", cityAQI, aqiM.label),foot:`VayuSense AI · CPCB · ${city.state} PCB`},
    hindi:{head:`⚠️ स्वास्थ्य चेतावनी — ${city.name}`,body:citizenAlertBody("hindi", cityAQI, aqiM.label),foot:`VayuSense AI · CPCB · ${city.state} PCB`},
  };

  const TABS=[
    {id:"command",label:"Command Centre"},
    {id:"attrib",label:"Attribution"},
    {id:"forecast",label:"Forecast"},
    {id:"enforce",label:"Enforcement"},
    {id:"news",label:"Air Quality News ●"},
    {id:"ranking",label:"India Rankings"},
    {id:"citizen",label:"Citizen Shield"},
    {id:"carbon",label:"Carbon Footprint"},
    {id:"risk",label:"Future Risk"},
  ];

  const btnP={background:C.saffron,border:"none",color:C.white,borderRadius:9,padding:"10px 22px",fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all .18s"};
  const btnG={background:C.white,border:`1px solid ${C.border}`,color:C.slate,borderRadius:8,padding:"7px 13px",fontSize:10,cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",letterSpacing:".06em",transition:"all .15s"};

  // Use find() by city id for safety — never rely on hardcoded array positions
  const _shimla = CITIES.find(c=>c.id==="shimla");
  const _varanasi = CITIES.find(c=>c.id==="varanasi");
  const _kanpur = CITIES.find(c=>c.id==="kanpur");
  const _kochi = CITIES.find(c=>c.id==="kochi");
  const ticker=`🔴 Delhi AQI ${liveAQI(CITIES[0],tick)} · 🟡 ${city.name} AQI ${cityAQI} — ${aqiM.label} · 🔴 ${_varanasi?.name||"Varanasi"} AQI ${_varanasi?liveAQI(_varanasi,tick):"—"} · 🔴 ${_kanpur?.name||"Kanpur"} AQI ${_kanpur?liveAQI(_kanpur,tick):"—"} · 🟢 ${_shimla?.name||"Shimla"} AQI ${_shimla?liveAQI(_shimla,tick):"—"} · 🟡 New industry approval near ${city.name} · 🔴 GRAP Stage III active NCR · 🟢 ${_kochi?.name||"Kochi"} AQI ${_kochi?liveAQI(_kochi,tick):"—"}`;

  return (
    <div style={{minHeight:"100vh",background:C.snow,fontFamily:"'Plus Jakarta Sans',sans-serif",color:C.ink}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:${C.smoke};border-radius:99px}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
        @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .fade{animation:fadeUp .38s cubic-bezier(.16,1,.3,1) both}
        .lift{transition:transform .18s,box-shadow .18s}
        .lift:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(30,26,22,.10)!important}
        .rh:hover{background:${C.saffronBg}!important}
        .chip:hover{background:${C.saffronBg}!important;border-color:${C.saffron}!important;color:${C.saffron}!important}
        .nbtn:hover{color:${C.saffron}!important}
        .pbtn:hover:not(:disabled){background:${C.saffronD}!important;transform:translateY(-1px)}
        .gbtn:hover{background:${C.saffronBg}!important;border-color:${C.saffron}!important;color:${C.saffron}!important}
      `}</style>

      {/* TICKER */}
      <div style={{background:C.ink,overflow:"hidden",borderBottom:`2px solid ${C.saffron}`}}>
        <div style={{display:"flex"}}>
          <div style={{background:C.saffron,padding:"5px 14px",flexShrink:0,fontFamily:"'JetBrains Mono',monospace",fontSize:9,fontWeight:700,color:C.white,letterSpacing:".1em"}}>LIVE</div>
          <div style={{overflow:"hidden",flex:1}}>
            <span style={{display:"inline-block",animation:"ticker 28s linear infinite",fontSize:10,color:`${C.white}CC`,padding:"5px 0 5px 16px",fontFamily:"'Plus Jakarta Sans',sans-serif",whiteSpace:"nowrap"}}>
              {ticker}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{ticker}
            </span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header style={{background:C.white,borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 12px rgba(30,26,22,.07)"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 22px",borderBottom:`1px solid ${C.border}`,flexWrap:"wrap"}}>
          {/* Logo */}
          <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
            <div style={{width:37,height:37,borderRadius:11,background:`linear-gradient(135deg,${C.saffron},${C.saffronD})`,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 4px 14px ${C.saffron}40`}}>
              <svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="none" stroke="#fff" strokeWidth="1.2"/><circle cx="10" cy="10" r="4" fill="none" stroke="#fff" strokeWidth="1"/><circle cx="10" cy="10" r="1.6" fill="#fff"/><line x1="10" y1="1" x2="10" y2="5.5" stroke="#fff" strokeWidth="1.2"/><line x1="10" y1="14.5" x2="10" y2="19" stroke="#fff" strokeWidth="1.2"/><line x1="1" y1="10" x2="5.5" y2="10" stroke="#fff" strokeWidth="1.2"/><line x1="14.5" y1="10" x2="19" y2="10" stroke="#fff" strokeWidth="1.2"/></svg>
            </div>
            <div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:700,color:C.ink,lineHeight:1,letterSpacing:"-.02em"}}>VayuSense</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:7.5,color:C.stone,letterSpacing:".14em",marginTop:2}}>AIR INTELLIGENCE · INDIA</div>
            </div>
          </div>

          {/* SEARCH */}
          <div style={{flex:1,minWidth:200,maxWidth:460}}>
            <SearchBox value={searchQ} onChange={setSearchQ} onSelect={doSelectCity} results={searchRes} loading={apiLoading}/>
          </div>

          {/* Detect location */}
          <button onClick={autoDetect} className="gbtn" style={{...btnG,display:"flex",alignItems:"center",gap:6,background:locSt==="done"?C.greenBg:C.white,borderColor:locSt==="done"?`${C.green}50`:C.border,color:locSt==="done"?C.green:C.slate,flexShrink:0}}>
            {locSt==="loading"?<div style={{width:12,height:12,border:`2px solid ${C.saffron}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin .7s linear infinite"}}/>:"📍"}
            {locSt==="idle"?"My Location":locSt==="loading"?"Detecting…":locSt==="done"?"Located ✓":"Retry"}
          </button>

          {/* Live AQI */}
          <div style={{display:"flex",alignItems:"center",gap:8,background:aqiM.bg,border:`1px solid ${aqiM.color}25`,borderRadius:9,padding:"7px 13px",flexShrink:0}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:C.green,animation:"pulse 1.8s infinite"}}/>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:C.stone,letterSpacing:".08em"}}>LIVE AQI</span>
            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,color:aqiM.color,lineHeight:1}}>{animAQI}</span>
            <Pill label={aqiM.label.toUpperCase()} color={aqiM.color} bg={aqiM.bg}/>
          </div>

          {/* Data sources */}
          <div style={{display:"flex",gap:4,flexShrink:0}}>
            {["Open-Meteo","OSM Nominatim","AQI: CPCB Std"].map(s=><span key={s} style={{fontSize:8,fontFamily:"'JetBrains Mono',monospace",color:C.stone,background:C.pearl,border:`1px solid ${C.border}`,padding:"3px 7px",borderRadius:20}}>{s}</span>)}
          </div>
        </div>

        {/* Nav */}
        <nav style={{display:"flex",padding:"0 22px",gap:0,overflowX:"auto"}}>
          {TABS.map(t=>(
            <button key={t.id} className="nbtn" onClick={()=>setTab(t.id)}
              style={{background:"transparent",border:"none",borderBottom:`2px solid ${tab===t.id?C.saffron:"transparent"}`,color:tab===t.id?C.saffron:C.stone,padding:"9px 14px",fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all .15s",whiteSpace:"nowrap"}}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main style={{maxWidth:1300,margin:"0 auto",padding:"22px 22px 56px"}}>

        {/* ══ COMMAND CENTRE ══ */}
        {tab==="command"&&(
          <div className="fade">
            {/* Hero */}
            <div style={{background:`linear-gradient(135deg,${C.ink},#3C2C24)`,borderRadius:14,padding:"22px 26px",marginBottom:18,display:"flex",alignItems:"center",justifyContent:"space-between",position:"relative",overflow:"hidden",boxShadow:`0 8px 36px rgba(30,26,22,.16)`,flexWrap:"wrap",gap:20}}>
              <div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(circle at 80% 50%,${C.saffron}18,transparent 60%)`,pointerEvents:"none"}}/>
              <div style={{position:"relative"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:C.saffronL,letterSpacing:".14em",marginBottom:5}}>{city.state.toUpperCase()} · POP {city.pop || "Dynamic"} · {CITIES.length} GLOBAL CORRIDORS</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:900,color:C.white,lineHeight:1,marginBottom:8}}>{city.name}</div>
                <div style={{display:"flex",gap:9,alignItems:"center",flexWrap:"wrap"}}>
                  <Pill label={aqiM.label.toUpperCase()} color={C.saffronL} bg={`${C.saffron}25`}/>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10,color:`${C.white}70`}}>
                    {weather
                      ? `${weather.windDir} ${weather.windKmh}km/h · ${weather.humidity}% RH · ${weather.tempC}°C`
                      : weatherError
                        ? "Weather data unavailable"
                        : apiLoading
                          ? "Fetching live weather…"
                          : "Weather data unavailable"}
                  </span>
                  {locSt==="done"&&<Pill label="📍 AUTO-DETECTED" color={C.green} bg={C.greenBg}/>}
                </div>
              </div>
              <div style={{textAlign:"right",position:"relative"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:64,fontWeight:700,color:aqiM.color,lineHeight:1}}>{animAQI}</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:`${C.white}55`,marginTop:2}}>AQI · CPCB</div>
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:16}}>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                {/* KPIs */}
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(140px, 1fr))",gap:10}}>
                  {[
                    {label:"City AQI",value:animAQI,color:aqiM.color,border:aqiM.band,sub:aqiM.label},
                    {label:"PM₂.₅",value:currentPM25,unit:"μg/m³",color:C.amber,border:C.amber,sub:`${pm25VsWho>0?"+":""}${pm25VsWho}% vs WHO guideline`},
                    {label:"Danger Score",value:dScore,unit:"/100",color:dangerLevel(dScore).color,border:dangerLevel(dScore).color,sub:dangerLevel(dScore).label},
                    {label:"Alerts Today",value:totalAlertsToday,color:C.red,border:C.red,sub:`${activeAlertsCount} critical active`},
                  ].map((k,i)=>(
                    <div key={i} className="lift" style={{background:C.white,border:`1px solid ${C.border}`,borderTop:`3px solid ${k.border}`,borderRadius:11,padding:"14px 15px",boxShadow:"0 1px 4px rgba(30,26,22,.04)"}}>
                      <div style={{fontSize:8.5,fontFamily:"'JetBrains Mono',monospace",letterSpacing:".12em",color:C.stone,marginBottom:7,textTransform:"uppercase"}}>{k.label}</div>
                      <div style={{display:"flex",alignItems:"baseline",gap:3}}>
                        <span style={{fontSize:26,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",color:k.color,lineHeight:1}}>{k.value}</span>
                        {k.unit&&<span style={{fontSize:9.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>{k.unit}</span>}
                      </div>
                      <div style={{fontSize:9.5,color:C.stone,marginTop:4}}>{k.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Map/Wards Panel */}
                <Card style={{padding:0}}>
                  <div style={{padding:"11px 15px 9px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:`1px solid ${C.border}`,flexWrap:"wrap",gap:10}}>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,color:C.ink}}>{mapView==="india"?"All-India AQI Heatmap":`${city.name} — Local Areas`}</div>
                      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:2,letterSpacing:".08em"}}>{mapView==="india"?`${mapCities.length} LOCATIONS · BUBBLE SIZE = AQI`:`${wards.length} AREAS · CLICK AREA FOR ATTRIBUTION`}</div>
                    </div>
                    <div style={{display:"flex",gap:5}}>
                      {["india","city"].map(v=>(
                        <button key={v} onClick={()=>setMapView(v)} className="chip" style={{background:mapView===v?C.saffronBg:C.pearl,border:`1px solid ${mapView===v?C.saffron:C.border}`,color:mapView===v?C.saffron:C.slate,borderRadius:7,padding:"4px 10px",fontSize:10,cursor:"pointer",fontFamily:"'JetBrains Mono',monospace",transition:"all .15s"}}>
                          {v==="india"?"🇮🇳 India":"🏙 Areas"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{padding:13}}>
                    {mapView==="india"
                      ?<IndiaMap cities={mapCities} selected={city} onSelect={doSelectCity} tick={tick}/>
                      :(
                        <div style={{background:C.snow,borderRadius:10,border:`1px solid ${C.border}`,padding:10}}>
                          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:7}}>
                            {wards.map(w=>{const wm=aqiInfo(w.aqi),sel=selWard?.id===w.id,ds=dangerScore(w.aqi,w.pm25,w.schools,w.hospitals);return(
                              <div key={w.id} className="rh" onClick={()=>{setWard(w);setTab("attrib");}}
                                style={{display:"flex",alignItems:"center",gap:9,background:sel?C.saffronBg:C.white,border:`1px solid ${sel?C.saffron+"50":C.border}`,borderLeft:`3px solid ${wm.band}`,borderRadius:8,padding:"10px 12px",cursor:"pointer",transition:"all .15s"}}>
                                <div>
                                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:17,fontWeight:700,color:wm.color,lineHeight:1}}>{w.aqi}</div>
                                  <div style={{fontSize:8.5,color:dangerLevel(ds).color,fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>⚠ {ds}/100</div>
                                </div>
                                <div style={{flex:1}}>
                                  <div style={{fontSize:11,fontWeight:600,color:C.ink}}>{w.name}</div>
                                  <div style={{fontSize:9,color:C.stone,marginTop:1}}>
                                    {w.schools>0&&`🏫${w.schools} `}{w.hospitals>0&&`🏥${w.hospitals}`}
                                  </div>
                                </div>
                              </div>
                            );})}
                          </div>
                        </div>
                      )
                    }
                  </div>
                </Card>
              </div>

              {/* Right panel */}
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                {/* Danger gauge */}
                <Card style={{textAlign:"center"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:C.ink,marginBottom:10}}>Danger Score — {city.name}</div>
                  <DangerGauge score={dScore}/>
                  <Divider my={10}/>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {[
                      {l:"PM₂.₅",v:currentPM25+" μg/m³",c:C.amber},
                      {l:"PM₁₀",v:currentPM10+" μg/m³",c:C.saffron},
                      {l:"NO₂",v:currentNO2+" ppb",c:C.red},
                      {l:"SO₂",v:currentSO2+" ppb",c:"#92400E"},
                      {l:"CO",v:currentCO+" mg/m³",c:C.teal},
                      {l:"AQI Trend",v:tick%2===0?"↑ Rising":"→ Stable",c:C.stone},
                    ].map((item,i)=>(
                      <div key={i} style={{background:C.snow,border:`1px solid ${C.border}`,borderRadius:7,padding:"7px 10px",textAlign:"center"}}>
                        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,fontWeight:700,color:item.c,lineHeight:1.2}}>{item.v}</div>
                        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:C.stone,marginTop:3}}>{item.l}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Alerts */}
                <Card style={{borderTop:`3px solid ${C.red}`,background:C.redBg,padding:"13px 15px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:9}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:C.red,animation:"pulse 1.5s infinite"}}/>
                    <span style={{fontSize:12,fontWeight:600,color:C.red}}>Critical Incidents</span>
                  </div>
                  {[{msg:`${city.name} AQI ${cityAQI} — weather + wind corridor risk`,t:"2m"},{msg:"Transit vectoring PM₂.₅ to residential sectors",t:"9m"},{msg:`${selWard.schools} schools in AQI 150+ radius — active advisory`,t:"17m"}].map((a,i)=>(
                    <div key={i} style={{display:"flex",gap:8,padding:"7px 0",borderBottom:i<2?`1px solid ${C.red}20`:"none"}}>
                      <div style={{width:2,background:i===0?C.red:C.saffron,borderRadius:1,flexShrink:0}}/>
                      <div><div style={{fontSize:11,color:C.ink,lineHeight:1.5}}>{a.msg}</div><div style={{fontSize:9,color:C.stone,fontFamily:"'JetBrains Mono',monospace",marginTop:1}}>{a.t} ago</div></div>
                    </div>
                  ))}
                </Card>

                {/* Ward donut */}
                <Card style={{padding:"13px 15px"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:600,color:C.ink,marginBottom:2}}>{selWard.name}</div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8,color:C.stone,letterSpacing:".1em",marginBottom:10}}>SOURCE BREAKDOWN · DANGER {dangerScore(selWard.aqi,selWard.pm25,selWard.schools,selWard.hospitals)}/100</div>
                  <Donut src={selWard.src}/>
                </Card>

                {/* News preview */}
                <Card style={{borderTop:`3px solid ${C.saffron}`,padding:"13px 15px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:600,color:C.ink}}>Latest News</div>
                    <button onClick={()=>setTab("news")} style={{fontSize:10,color:C.saffron,background:"none",border:"none",cursor:"pointer",fontWeight:600}}>All →</button>
                  </div>
                  {[...regNews.slice(0,2),...NAT_NEWS.slice(0,1)].map((n,i)=>{const sm=smeta(n.sev);return(
                    <div key={n.id} onClick={()=>setTab("news")} style={{display:"flex",gap:8,padding:"7px 0",borderBottom:i<2?`1px solid ${C.border}`:"none",cursor:"pointer"}}>
                      <div style={{width:2,background:sm.color,borderRadius:1,flexShrink:0,margin:"2px 0"}}/>
                      <div><div style={{fontSize:11,color:C.ink,lineHeight:1.5,fontWeight:500}}>{n.headline.slice(0,68)}…</div><div style={{fontSize:8.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace",marginTop:1}}>{n.date}</div></div>
                    </div>
                  );})}
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* ══ ATTRIBUTION ══ */}
        {tab==="attrib"&&(
          <div className="fade" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:16}}>
            <div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".12em",marginBottom:8}}>AREAS — {city.name}</div>
              {wards.map(w=>{const wm=aqiInfo(w.aqi),sel=selWard?.id===w.id,ds=dangerScore(w.aqi,w.pm25,w.schools,w.hospitals);return(
                <div key={w.id} className="rh" onClick={()=>{setWard(w);setAttrTxt("");}}
                  style={{display:"flex",alignItems:"center",gap:8,padding:"9px 10px",cursor:"pointer",background:sel?C.saffronBg:C.white,border:`1px solid ${sel?C.saffron+"50":C.border}`,borderLeft:`3px solid ${sel?C.saffron:wm.band}`,borderRadius:8,marginBottom:3,transition:"all .15s"}}>
                  <div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:15,fontWeight:700,color:wm.color}}>{w.aqi}</div>
                    <div style={{fontSize:8.5,color:dangerLevel(ds).color,fontFamily:"'JetBrains Mono',monospace"}}>⚠{ds}</div>
                  </div>
                  <div><div style={{fontSize:11,fontWeight:500,color:C.ink}}>{w.name}</div><div style={{fontSize:8.5,color:wm.color,fontFamily:"'JetBrains Mono',monospace",marginTop:1}}>{wm.label.toUpperCase()}</div></div>
                </div>
              );})}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:13,gridColumn:"span 2"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:12,flexWrap:"wrap"}}>
                <SH title={`${selWard.name} — Attribution`} sub={`AQI ${selWard.aqi} · PM₂.₅ ${selWard.pm25}μg/m³ · ${selWard.schools} SCHOOLS · ${selWard.hospitals} HOSPITALS · DANGER ${dangerScore(selWard.aqi,selWard.pm25,selWard.schools,selWard.hospitals)}/100`}/>
                <button onClick={runAttrib} disabled={attrLoad} className="pbtn" style={{...btnP,background:attrLoad?C.smoke:C.saffron,cursor:attrLoad?"not-allowed":"pointer",flexShrink:0}}>{attrLoad?"Analysing…":"Run AI Attribution →"}</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:13}}>
                <Card>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".12em",marginBottom:14}}>POLLUTION FINGERPRINT</div>
                  {[["vehicular","Vehicular",C.amber],["construction","Construction",C.saffron],["industrial","Industrial",C.red],["burning","Burning","#92400E"]].map(([key,label,color])=>(
                    <div key={key} style={{marginBottom:12}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                        <span style={{fontSize:11,color:C.slate}}>{label}</span>
                        <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,fontWeight:700,color}}>{selWard.src[key]}%</span>
                      </div>
                      <div style={{height:7,background:C.pearl,borderRadius:4,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${selWard.src[key]}%`,background:color,borderRadius:4,transition:"width 1s cubic-bezier(.34,1.56,.64,1)"}}/>
                      </div>
                    </div>
                  ))}
                </Card>
                <div style={{display:"flex",flexDirection:"column",gap:13}}>
                  <Card style={{textAlign:"center"}}>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:8}}>AREA DANGER SCORE</div>
                    <DangerGauge score={dangerScore(selWard.aqi,selWard.pm25,selWard.schools,selWard.hospitals)}/>
                  </Card>
                  <Card><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:12}}>DISTRIBUTION</div><Donut src={selWard.src}/></Card>
                </div>
              </div>
              <Card style={{borderTop:`3px solid ${C.saffron}`,background:attrTxt?C.white:C.saffronBg}}>
                <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12}}>
                  <div style={{width:26,height:26,borderRadius:7,background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><svg width="13" height="13" viewBox="0 0 13 13"><circle cx="6.5" cy="6.5" r="5.5" fill="none" stroke="#fff" strokeWidth="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="#fff"/></svg></div>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:C.ink}}>VayuSense AI Analysis</div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:attrSource==="groq"?C.green:C.stone,marginTop:1}}>{attrSource==="groq"?"● LIVE AI (GROQ)":attrSource==="simulation"?"○ SIMULATION ENGINE (OFFLINE FALLBACK)":"LOCAL RULES ENGINE · REAL-TIME"}</div>
                  </div>
                  {attrLoad&&<div style={{width:14,height:14,border:`2px solid ${C.saffron}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin .8s linear infinite",marginLeft:4}}/>}
                </div>
                {attrLoad?<div style={{display:"flex",flexDirection:"column",gap:8}}>{[90,72,95,68,82].map((w,i)=><Shim key={i} w={`${w}%`}/>)}</div>
                :attrTxt?<div style={{fontSize:13,color:C.slate,lineHeight:1.82,whiteSpace:"pre-wrap"}}>{attrTxt}</div>
                :<div style={{fontSize:12,color:C.stone,fontStyle:"italic",lineHeight:1.7}}>Select a local area and click "Run AI Attribution" for real-time emission reports.</div>}
              </Card>
            </div>
          </div>
        )}

        {/* ══ FORECAST ══ */}
        {tab==="forecast"&&(
          <div className="fade" style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:12}}>
              <SH title="96-Hour AQI Forecast" sub={`${city.name.toUpperCase()} · LIVE OPEN-METEO ENGINE · 5-DAY PREDICTION GRID`}/>
              <div style={{textAlign:"right"}}><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em"}}>PEAK FORECAST</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:38,fontWeight:900,color:C.red,lineHeight:1}}>{Math.max(...forecastData.map(f=>f.aqi))}</div><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,color:C.stone,marginTop:2}}>96h Horizon</div></div>
            </div>
            <Card><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:10}}>96-HOUR AQI TREND</div><Sparkline data={forecastData}/></Card>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:9}}>
              {forecastData.filter((_,i)=>[0,3,6,10].includes(i)).map((d,i)=>{const fm=aqiInfo(d.aqi);return(
                <div key={i} className="lift" style={{background:C.white,border:`1px solid ${C.border}`,borderTop:`3px solid ${fm.band}`,borderRadius:11,padding:15,textAlign:"center",boxShadow:"0 1px 4px rgba(30,26,22,.04)"}}>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:8}}>{d.h}</div>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,fontWeight:700,color:fm.color,lineHeight:1}}>{d.aqi}</div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:fm.color,marginTop:7,letterSpacing:".06em"}}>{fm.label.toUpperCase()}</div>
                </div>
              );})}
            </div>
            <Card style={{borderTop:`3px solid ${C.saffron}`}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:C.ink,marginBottom:3}}>Predictive Intervention Schedule</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:18}}>AI-GENERATED PREVENTION PLAN · {city.name.toUpperCase()}</div>
              {[
                {time:"05:00",action:`Deploy inspectors — ${selWard.name} zones (Wind pattern shifts)`,impact:"−34% PM₂.₅ by 09:00",urgency:"CRITICAL"},
                {time:"06:30",action:"Odd-even vehicle restriction on main local transit avenues",impact:"Caps NO₂ below critical threshold",urgency:"HIGH"},
                {time:"07:45",action:`School outdoor session cancellation — ${selWard.schools} local sites`,impact:`Protects students in ${selWard.name}`,urgency:"HIGH"},
                {time:"13:45",action:"Stack emissions check at nearby industrial nodes",impact:"Prevents cumulative evening peak spike",urgency:"MEDIUM"},
              ].map((item,i)=>{const pm=pmeta(item.urgency);return(
                <div key={i} style={{display:"flex",gap:16,padding:"12px 0",borderBottom:i<3?`1px solid ${C.border}`:"none"}}>
                  <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:C.saffron,flexShrink:0,width:46}}>{item.time}</div>
                  <div style={{width:1,background:C.border,flexShrink:0}}/>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",gap:7,marginBottom:5}}><Pill label={item.urgency} color={pm.color} bg={pm.bg}/></div>
                    <div style={{fontSize:12,color:C.ink,lineHeight:1.6,marginBottom:4}}>{item.action}</div>
                    <div style={{fontSize:10,color:C.green,fontFamily:"'JetBrains Mono',monospace"}}>↓ {item.impact}</div>
                  </div>
                </div>
              );})}
            </Card>
            {intLog.length>0&&<Card style={{borderTop:`3px solid ${C.green}`,background:C.greenBg}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:600,color:C.green,marginBottom:10}}>Intervention Effectiveness Log</div>
              {intLog.map((l,i)=>(
                <div key={i} style={{display:"flex",gap:12,padding:"7px 0",borderBottom:i<intLog.length-1?`1px solid ${C.green}20`:"none"}}>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9.5,color:C.stone,flexShrink:0}}>{l.t}</span>
                  <div><div style={{fontSize:11,color:C.slate}}>{l.type} · {l.ward} — {l.action}</div><div style={{fontSize:9.5,color:C.green,fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>↓ {l.impact}</div></div>
                </div>
              ))}
            </Card>}
          </div>
        )}

        {/* ══ ENFORCEMENT ══ */}
        {tab==="enforce"&&(
          <div className="fade" style={{display:"flex",flexDirection:"column",gap:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:12}}>
              <SH title="Enforcement Intelligence" sub="AI-RANKED · EVIDENCE-BACKED · GEOSPATIALLY VERIFIED"/>
              <div style={{display:"flex",gap:8}}>
                {[{label:"Pending",value:actions.filter(a=>a.status==="pending").length,color:C.amber},{label:"Active",value:actions.filter(a=>a.status==="in-progress").length,color:C.saffron},{label:"Resolved",value:actions.filter(a=>a.status==="completed").length+intLog.length,color:C.green}].map((s,i)=>(
                  <div key={i} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:9,padding:"8px 14px",textAlign:"center"}}>
                    <div style={{fontFamily:"'Playfair Display',serif",fontSize:21,fontWeight:700,color:s.color}}>{s.value}</div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:2,letterSpacing:".06em"}}>{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
            {actions.map(a=>{const pm=pmeta(a.priority);return(
              <div key={a.id} className="lift" style={{background:C.white,border:`1px solid ${C.border}`,borderLeft:`4px solid ${pm.color}`,borderRadius:"0 11px 11px 0",padding:"15px 19px",opacity:a.status==="completed"?0.5:1,boxShadow:"0 1px 4px rgba(30,26,22,.04)",transition:"opacity .2s"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap"}}>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:6}}><Pill label={a.priority} color={pm.color} bg={pm.bg}/><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone}}>{a.type} · {a.ward}</span></div>
                    <div style={{fontSize:13,fontWeight:500,color:C.ink,marginBottom:5,lineHeight:1.5}}>{a.action}</div>
                    <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
                      <span style={{fontSize:10,color:C.green,fontFamily:"'JetBrains Mono',monospace"}}>↓ {a.impact}</span>
                      <span style={{fontSize:10,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>Deadline · {a.deadline}</span>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0,alignItems:"center"}}>
                    {a.status!=="completed"&&<button onClick={()=>markDone(a.id)} className="gbtn" style={{...btnG,background:C.greenBg,borderColor:`${C.green}40`,color:C.green}}>✓ Done</button>}
                    <Pill label={a.status.toUpperCase().replace("-"," ")} color={a.status==="completed"?C.green:a.status==="in-progress"?C.teal:C.amber} bg={a.status==="completed"?C.greenBg:a.status==="in-progress"?C.tealBg:C.amberBg}/>
                  </div>
                </div>
              </div>
            );})}
          </div>
        )}

        {/* ══ NEWS ══ */}
        {tab==="news"&&(
          <div className="fade" style={{display:"grid",gridTemplateColumns:"minmax(0,2fr) minmax(280px,1fr)",gap:16}}>
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:10,marginBottom:16}}>
                <SH title="Air Quality News" sub="DEVELOPMENTS · VEHICLE BANS · LOCAL COMPLIANCES"/>
                <div style={{display:"flex",gap:0,border:`1.5px solid ${C.border}`,borderRadius:9,overflow:"hidden"}}>
                  {[{id:"national",label:"🇮🇳 National"},{id:"regional",label:`📍 ${city.name}`}].map((t,i)=>(
                    <button key={t.id} onClick={()=>{setNewsTab(t.id);setNewsTxt("");}} style={{background:newsTab===t.id?C.saffron:C.white,border:"none",borderRight:i===0?`1px solid ${C.border}`:"none",color:newsTab===t.id?C.white:C.slate,padding:"8px 16px",fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all .15s"}}>{t.label}</button>
                  ))}
                </div>
              </div>
              {(newsTab==="national"?NAT_NEWS:regNews).map(item=>(
                <NewsCard key={item.id} item={item} expanded={!!expanded[item.id]} onToggle={()=>setExp(prev=>({...prev,[item.id]:!prev[item.id]}))}/>
              ))}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12,minWidth:0}}>
              <Card style={{borderTop:`3px solid ${C.saffron}`}}>
                <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:12}}>
                  <div style={{width:26,height:26,borderRadius:7,background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><svg width="13" height="13" viewBox="0 0 13 13"><circle cx="6.5" cy="6.5" r="5.5" fill="none" stroke="#fff" strokeWidth="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="#fff"/></svg></div>
                  <div><div style={{fontSize:13,fontWeight:600,color:C.ink}}>AI Briefing</div><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:newsSource==="groq"?C.green:C.stone,marginTop:1}}>{newsTab==="national"?"NATIONAL":"REGIONAL — "+city.name.toUpperCase()}{newsSource==="groq"?" · LIVE AI (GROQ)":newsSource==="simulation"?" · SIMULATION":""}</div></div>
                  {newsLoad&&<div style={{width:13,height:13,border:`2px solid ${C.saffron}`,borderTopColor:"transparent",borderRadius:"50%",animation:"spin .8s linear infinite",marginLeft:"auto"}}/>}
                </div>
                {newsLoad?<div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:12}}>{[85,68,90,60].map((w,i)=><Shim key={i} w={`${w}%`}/>)}</div>
                :newsTxt?<div style={{fontSize:12,color:C.slate,lineHeight:1.8,whiteSpace:"pre-wrap",marginBottom:12}}>{newsTxt}</div>
                :<div style={{fontSize:11,color:C.stone,fontStyle:"italic",marginBottom:12,lineHeight:1.6}}>Generate an AI briefing on the selected news feed.</div>}
                <button onClick={runNewsBriefing} disabled={newsLoad} className="pbtn" style={{...btnP,width:"100%",background:newsLoad?C.smoke:C.saffron,cursor:newsLoad?"not-allowed":"pointer",fontSize:10,letterSpacing:".06em",fontFamily:"'JetBrains Mono',monospace"}}>{newsLoad?"GENERATING…":"GENERATE BRIEFING →"}</button>
              </Card>

              <Card>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:600,color:C.ink,marginBottom:10}}>Impact Tracker</div>
                {[{label:"Industry regulatory limits",count:2,impact:"+46 μg/m³",color:C.red},{label:"Vehicle route bans active",count:1,impact:"−20% NOx",color:C.green},{label:"Construction pauses enforced",count:1,impact:"−35% PM₁₀",color:C.green},{label:"Policy advisories active",count:2,impact:"Ongoing",color:C.amber}].map((item,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 0",borderBottom:i<3?`1px solid ${C.border}`:"none"}}>
                    <div style={{width:3,height:28,background:item.color,borderRadius:2,flexShrink:0}}/>
                    <div style={{flex:1}}><div style={{fontSize:11,color:C.ink,fontWeight:500}}>{item.label}</div><div style={{fontSize:9,color:C.stone,marginTop:1}}>{item.count} sector{item.count>1?"s":""}</div></div>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10.5,fontWeight:700,color:item.color}}>{item.impact}</span>
                  </div>
                ))}
              </Card>

              <Card style={{borderTop:`3px solid ${aqiM.band}`}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:600,color:C.ink,marginBottom:7}}>{city.name} · Live</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:40,fontWeight:700,color:aqiM.color,lineHeight:1,marginBottom:5}}>{animAQI}</div>
                <Pill label={aqiM.label.toUpperCase()} color={aqiM.color} bg={aqiM.bg}/>
                <Divider my={9}/>
                {[{l:"Danger Score",v:`${dScore}/100`},{l:"PM₂.₅",v:`${currentPM25}μg/m³`},{l:"NO₂",v:`${currentNO2}ppb`}].map((item,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:i<2?`1px solid ${C.border}`:"none"}}>
                    <span style={{fontSize:11,color:C.stone}}>{item.l}</span>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,fontWeight:600,color:C.ink}}>{item.v}</span>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {/* ══ RANKINGS ══ */}
        {tab==="ranking"&&(
          <div className="fade" style={{display:"flex",flexDirection:"column",gap:16}}>
            <SH title="India Air Quality Rankings" sub={`${mapCities.length} LOCATIONS · LIVE METEO DATA · DYNAMIC POLLING`}/>
            {/* Map overview */}
            <Card style={{padding:0}}>
              <div style={{padding:"11px 15px",borderBottom:`1px solid ${C.border}`}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:600,color:C.ink}}>National Heatmap</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:2,letterSpacing:".08em"}}>CLICK MARKERS TO QUERY CURRENT LOCATION DATA</div>
              </div>
              <div style={{padding:12}}><IndiaMap cities={mapCities} selected={city} onSelect={c=>{doSelectCity(c);setTab("command");}} tick={tick}/></div>
            </Card>
            {/* Top 10 lists */}
            <Top10 cities={mapCities} tick={tick} onSelect={c=>{doSelectCity(c);setTab("command");}}/>
            {/* Full table */}
            <Card style={{padding:0}}>
              <div style={{padding:"11px 15px",borderBottom:`1px solid ${C.border}`}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:600,color:C.ink}}>All Monitored Corridors — Live Ranking</div>
              </div>
              <div style={{maxHeight:400,overflowY:"auto"}}>
                {[...mapCities].sort((a,b)=>liveAQI(b,tick)-liveAQI(a,tick)).map((c,i)=>{
                  const aqi=liveAQI(c,tick),info=aqiInfo(aqi),ds=dangerScore(aqi,c.pm25),dl=dangerLevel(ds),sel=city.id===c.id;
                  return(
                    <div key={c.id} onClick={()=>{doSelectCity(c);setTab("command");}}
                      className="rh"
                      style={{display:"flex",alignItems:"center",gap:12,padding:"10px 15px",borderBottom:`1px solid ${C.border}`,cursor:"pointer",background:sel?C.saffronBg:"transparent",transition:"background .12s"}}>
                      <div style={{width:28,textAlign:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:11,fontWeight:700,color:i<3?C.red:i<10?C.amber:C.stone}}>#{i+1}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:12,fontWeight:600,color:C.ink}}>{c.name} {sel&&<span style={{fontSize:9,color:C.saffron}}>← Current</span>}</div>
                        <div style={{fontSize:9.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>{c.state}</div>
                      </div>
                      <div style={{textAlign:"right",width:60}}>
                        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:16,fontWeight:700,color:info.color}}>{aqi}</div>
                        <div style={{fontSize:8.5,color:info.color}}>{info.label}</div>
                      </div>
                      <div style={{textAlign:"right",width:70}}>
                        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:13,fontWeight:700,color:dl.color}}>{ds}/100</div>
                        <div style={{fontSize:8.5,color:dl.color,fontFamily:"'JetBrains Mono',monospace"}}>DANGER</div>
                      </div>
                      <Pill label={c.pop || "Local"} color={C.stone} bg={C.pearl}/>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        )}

        {/* ══ CITIZEN ══ */}
        {tab==="citizen"&&(
          <div className="fade" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:16}}>
            <div style={{display:"flex",flexDirection:"column",gap:13,gridColumn:"span 2"}}>
              <SH title="Citizen Health Shield" sub={`${city.name.toUpperCase()} · MULTILINGUAL · WHATSAPP NOTIFIER`}/>
              <div style={{display:"flex",gap:0,border:`1.5px solid ${C.border}`,borderRadius:8,overflow:"hidden",alignSelf:"flex-start"}}>
                {[{id:"english",label:"English"},{id:"telugu",label:"తెలుగు"},{id:"hindi",label:"हिंदी"}].map((l,i)=>(
                  <button key={l.id} onClick={()=>setLang(l.id)} style={{background:lang===l.id?C.saffron:C.white,border:"none",borderRight:i<2?`1px solid ${C.border}`:"none",color:lang===l.id?C.white:C.slate,padding:"7px 18px",fontSize:12,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:500,transition:"all .15s"}}>{l.label}</button>
                ))}
              </div>
              {/* WA Preview */}
              <div style={{background:"#f0ece5",borderRadius:11,overflow:"hidden",border:`1px solid ${C.border}`}}>
                <div style={{background:"#25d366",padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:33,height:33,borderRadius:"50%",background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="15" height="15" viewBox="0 0 15 15"><circle cx="7.5" cy="7.5" r="6.5" fill="none" stroke="#fff" strokeWidth="1.2"/><circle cx="7.5" cy="7.5" r="2.5" fill="#fff"/></svg></div>
                  <div><div style={{fontSize:13,fontWeight:700,color:"#fff"}}>VayuSense Alerts</div><div style={{fontSize:10,color:"rgba(255,255,255,.8)"}}>Official · {city.state} PCB</div></div>
                  <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:5}}><div style={{width:6,height:6,borderRadius:"50%",background:"#fff",animation:"pulse 2s infinite"}}/><span style={{fontSize:9,color:"rgba(255,255,255,.8)",fontFamily:"'JetBrains Mono',monospace"}}>LIVE</span></div>
                </div>
                <div style={{padding:13}}>
                  <div style={{background:C.white,borderRadius:"0 11px 11px 11px",padding:"12px 14px",maxWidth:"90%",boxShadow:"0 1px 4px rgba(0,0,0,.08)"}}>
                    <div style={{fontSize:13,fontWeight:700,color:C.ink,marginBottom:7,lineHeight:1.5}}>{ALERTS[lang].head}</div>
                    <div style={{fontSize:12,color:C.slate,lineHeight:1.75}}>{ALERTS[lang].body}</div>
                    <Divider my={8}/>
                    <div style={{fontSize:9.5,color:C.stone}}>{ALERTS[lang].foot}</div>
                    <div style={{fontSize:9.5,color:C.stone,marginTop:3,textAlign:"right"}}>{new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})} ✓✓</div>
                  </div>
                </div>
              </div>
              {/* AQI scale */}
              <Card>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:11}}>AQI HEALTH REFERENCE</div>
                {[{r:"0–50",l:"Good",c:C.green,t:"Safe for all outdoor activities"},{r:"51–100",l:"Satisfactory",c:"#3D8B20",t:"Minor precautions for sensitive groups"},{r:"101–200",l:"Moderate",c:C.amber,t:"Limit prolonged outdoor exertion"},{r:"201–300",l:"Poor",c:C.saffron,t:"Wear N95, avoid outdoors"},{r:"301–400",l:"Very Poor",c:C.red,t:"Stay indoors, air purifier recommended"},{r:"400+",l:"Severe",c:"#7A1010",t:"Emergency — medical alert"}].map((item,i)=>(
                  <div key={i} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:i<5?`1px solid ${C.border}`:"none",alignItems:"center"}}>
                    <div style={{width:4,height:32,background:item.c,borderRadius:2,flexShrink:0}}/>
                    <div><div style={{display:"flex",gap:9,alignItems:"baseline"}}><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:10.5,fontWeight:700,color:item.c}}>{item.r}</span><span style={{fontSize:11,fontWeight:600,color:C.ink}}>{item.l}</span></div><div style={{fontSize:10.5,color:C.stone,marginTop:2}}>{item.t}</div></div>
                  </div>
                ))}
              </Card>
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <Card>
                <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:13}}>
                  <div style={{width:30,height:30,borderRadius:8,background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="none" stroke="#fff" strokeWidth="1.2"/><circle cx="7" cy="7" r="2.5" fill="#fff"/></svg></div>
                  <div><div style={{fontSize:13,fontWeight:600,color:C.ink}}>Citizen Health Advisor</div><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.green,marginTop:1,letterSpacing:".06em"}}>● AI · {city.name} · AQI {cityAQI}</div></div>
                </div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:8}}>QUICK QUERIES</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:11}}>
                  {[
                    {q:"Is it safe to walk outside?",l:"english"},
                    {q:"Best mask to wear outside?",l:"english"},
                    {q:"Schools open today?",l:"english"},
                    {q:"బయటకి వెళ్ళడం సురక్షితమా?",l:"telugu"},
                    {q:"మాస్క్ వాడాల్సిన అవసరం ఉందా?",l:"telugu"},
                    {q:"क्या बाहर जाना सुरक्षित है?",l:"hindi"},
                    {q:"बच्चों के लिए सुरक्षा टिप्स?",l:"hindi"},
                  ].map(({q,l},i)=>(
                    <button key={i} onClick={()=>{setCivQ(q);setLang(l);}} className="chip" style={{background:C.snow,border:`1px solid ${C.border}`,color:C.slate,borderRadius:20,padding:"4px 10px",fontSize:10,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"all .15s"}}>{q}</button>
                  ))}
                </div>
                <textarea value={civQ} onChange={e=>setCivQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();runCivilian();}}} placeholder="Ask in English · తెలుగు · हिंदी (press Enter)" rows={3}
                  style={{width:"100%",background:C.snow,border:`1.5px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:12,color:C.ink,fontFamily:"'Plus Jakarta Sans',sans-serif",lineHeight:1.6,display:"block",marginBottom:9,transition:"border-color .15s",resize:"none"}}
                  onFocus={e=>e.target.style.borderColor=C.saffron} onBlur={e=>e.target.style.borderColor=C.border}/>
                <button onClick={runCivilian} disabled={civLoad||!civQ.trim()} className="pbtn" style={{...btnP,width:"100%",background:civLoad||!civQ.trim()?C.smoke:C.saffron,cursor:civLoad||!civQ.trim()?"not-allowed":"pointer"}}>{civLoad?"Generating…":"Get Health Advisory →"}</button>
                {(civLoad||civR)&&<div style={{marginTop:11,background:C.saffronBg,border:`1px solid ${C.saffron}25`,borderRadius:8,padding:13}}>
                  <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:8}}><div style={{width:5,height:5,borderRadius:"50%",background:civLoad?C.saffron:C.green}}/><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.saffron,letterSpacing:".08em"}}>VAYUSENSE AI{civSource==="groq"?" · LIVE AI (GROQ)":civSource==="simulation"?" · SIMULATION FALLBACK":""}</span></div>
                  {civLoad?<div style={{display:"flex",flexDirection:"column",gap:7}}>{[85,70,90].map((w,i)=><Shim key={i} w={`${w}%`}/>)}</div>:<div style={{fontSize:12,color:C.ink,lineHeight:1.8,whiteSpace:"pre-wrap"}}>{civR}</div>}
                </div>}
              </Card>

              <Card style={{borderTop:`3px solid ${aqiM.band}`}}>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:13,fontWeight:600,color:C.ink,marginBottom:11}}>Health Risk — {city.name}</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,flexWrap:"wrap",gap:10}}>
                  <div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:38,fontWeight:700,color:aqiM.color,lineHeight:1}}>{cityAQI}</div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:3}}>LIVE AQI</div>
                  </div>
                  <DangerGauge score={dScore}/>
                </div>
                <Divider my={10}/>
                {[{g:"Children & elderly",r:cityAQI>150?"High":"Low",c:cityAQI>150?C.red:C.green},{g:"Respiratory patients",r:cityAQI>100?"High":"Low",c:cityAQI>100?C.red:C.green},{g:"Outdoor workers",r:cityAQI>200?"Very High":"Moderate",c:cityAQI>200?C.red:C.amber},{g:"General public",r:cityAQI>300?"High":"Low",c:cityAQI>300?C.red:C.green}].map((g,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<3?`1px solid ${C.border}`:"none"}}>
                    <span style={{fontSize:11,color:C.slate}}>{g.g}</span>
                    <Pill label={g.r.toUpperCase()} color={g.c} bg={g.c===C.green?C.greenBg:g.c===C.amber?C.amberBg:C.redBg}/>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        )}

        {/* ══ CARBON FOOTPRINT ══ */}
        {tab==="carbon"&&(
          <div className="fade" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:16}}>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <SH title="Local Carbon Intensity" sub={`${selWard.name.toUpperCase()} · MODEL ESTIMATE`}/>
              <Card style={{borderTop:`3px solid ${carbonIntensity.color}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:36,fontWeight:700,color:carbonIntensity.color,lineHeight:1}}>{carbonIntensity.intensity}</div>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,marginTop:3}}>CARBON INTENSITY INDEX /100</div>
                  </div>
                  <Pill label={carbonIntensity.label.toUpperCase()} color={carbonIntensity.color} bg={`${carbonIntensity.color}18`}/>
                </div>
                <Divider my={10}/>
                <div style={{fontSize:11.5,color:C.slate,lineHeight:1.7}}>
                  Dominant contributor in {selWard.name}: <b style={{color:C.ink}}>{carbonIntensity.dominant}</b> emissions. This index weights the same vehicular/industrial/construction/burning source mix already shown in Attribution — industrial and vehicular activity correlate most strongly with CO₂, while construction/burning skew more toward particulate (PM) than carbon.
                </div>
                <div style={{marginTop:10,background:C.snow,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",fontSize:10,color:C.stone,lineHeight:1.6}}>
                  <b style={{color:C.slate}}>Methodology:</b> derived from published emission-factor ranges (CPCB / IPCC-style transport & grid factors), not live per-source CO₂ metering. Use it to compare areas in relative terms, not as certified carbon-inventory data.
                </div>
              </Card>

              <Card>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:10}}>WHY THIS MATTERS</div>
                <div style={{fontSize:11.5,color:C.slate,lineHeight:1.8}}>
                  The same vehicles, factories, and construction sites driving up local AQI are usually also major local CO₂ sources. Tracking both together helps prioritize interventions that cut immediate health risk (PM₂.₅) <i>and</i> long-term climate impact (CO₂) at the same time — e.g. an EV-transition or diesel-ban policy shows up as a win on both dashboards.
                </div>
              </Card>
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <SH title="Personal Carbon Calculator" sub="ESTIMATE YOUR ANNUAL FOOTPRINT"/>
              <Card>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
                  <div>
                    <div style={{fontSize:9.5,color:C.stone,marginBottom:5,fontFamily:"'JetBrains Mono',monospace"}}>DAILY COMMUTE</div>
                    <select value={carbonForm.commuteMode} onChange={e=>setCarbonForm(f=>({...f,commuteMode:e.target.value}))}
                      style={{width:"100%",padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,fontSize:11.5,fontFamily:"'Plus Jakarta Sans',sans-serif",background:C.white,color:C.ink}}>
                      <option value="petrol">Petrol car</option>
                      <option value="diesel">Diesel car</option>
                      <option value="bike">Motorbike</option>
                      <option value="ev">Electric vehicle</option>
                      <option value="bus">Bus / public transit</option>
                      <option value="auto">Auto-rickshaw</option>
                      <option value="walk_cycle">Walk / cycle</option>
                    </select>
                  </div>
                  <div>
                    <div style={{fontSize:9.5,color:C.stone,marginBottom:5,fontFamily:"'JetBrains Mono',monospace"}}>KM PER DAY</div>
                    <input type="number" min="0" value={carbonForm.commuteKmPerDay} onChange={e=>setCarbonForm(f=>({...f,commuteKmPerDay:Number(e.target.value)}))}
                      style={{width:"100%",padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,fontSize:11.5,fontFamily:"'JetBrains Mono',monospace",color:C.ink}}/>
                  </div>
                  <div>
                    <div style={{fontSize:9.5,color:C.stone,marginBottom:5,fontFamily:"'JetBrains Mono',monospace"}}>ELECTRICITY (kWh/mo)</div>
                    <input type="number" min="0" value={carbonForm.kwhPerMonth} onChange={e=>setCarbonForm(f=>({...f,kwhPerMonth:Number(e.target.value)}))}
                      style={{width:"100%",padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,fontSize:11.5,fontFamily:"'JetBrains Mono',monospace",color:C.ink}}/>
                  </div>
                  <div>
                    <div style={{fontSize:9.5,color:C.stone,marginBottom:5,fontFamily:"'JetBrains Mono',monospace"}}>DIET TYPE</div>
                    <select value={carbonForm.dietType} onChange={e=>setCarbonForm(f=>({...f,dietType:e.target.value}))}
                      style={{width:"100%",padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,fontSize:11.5,fontFamily:"'Plus Jakarta Sans',sans-serif",background:C.white,color:C.ink}}>
                      <option value="mixed">Mixed diet (with meat)</option>
                      <option value="vegetarian">Vegetarian / vegan</option>
                    </select>
                  </div>
                  <div style={{gridColumn:"span 2"}}>
                    <div style={{fontSize:9.5,color:C.stone,marginBottom:5,fontFamily:"'JetBrains Mono',monospace"}}>SHORT FLIGHTS PER YEAR</div>
                    <input type="number" min="0" value={carbonForm.flightsShortPerYear} onChange={e=>setCarbonForm(f=>({...f,flightsShortPerYear:Number(e.target.value)}))}
                      style={{width:"100%",padding:"8px 10px",border:`1.5px solid ${C.border}`,borderRadius:7,fontSize:11.5,fontFamily:"'JetBrains Mono',monospace",color:C.ink}}/>
                  </div>
                </div>

                <Divider my={12}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:4}}>
                  <span style={{fontSize:11,color:C.slate}}>Estimated annual footprint</span>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:22,fontWeight:700,color:C.saffron}}>{carbonResult.annualTonnes} t CO₂e</span>
                </div>
                <div style={{fontSize:10.5,color:carbonResult.vsNational>0?C.red:C.green,marginBottom:10}}>
                  {carbonResult.vsNational>0?`+${carbonResult.vsNational}%`:`${carbonResult.vsNational}%`} vs. India's ~1.9 t CO₂e/person national average
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginBottom:10}}>
                  {[["Commute",carbonResult.breakdown.commute],["Electricity",carbonResult.breakdown.electricity],["Diet",carbonResult.breakdown.diet],["Flights",carbonResult.breakdown.flights]].map(([l,v])=>(
                    <div key={l} style={{background:C.snow,border:`1px solid ${C.border}`,borderRadius:7,padding:"7px 6px",textAlign:"center"}}>
                      <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,fontWeight:700,color:C.ink}}>{v}kg</div>
                      <div style={{fontSize:8,color:C.stone,marginTop:2}}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{background:C.greenBg,border:`1px solid ${C.green}25`,borderRadius:8,padding:"9px 12px",fontSize:11,color:C.green,fontWeight:500}}>
                  🌳 Offsetting this fully would need roughly <b>{carbonResult.treesToOffset} mature trees</b> growing for a year.
                </div>
                <div style={{marginTop:10,fontSize:9.5,color:C.stone,lineHeight:1.6}}>
                  Estimates use published per-km/per-kWh emission factors (India grid-average electricity, standard vehicle-class transport factors). Treat this as a directional comparison tool, not audited carbon accounting.
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ══ FUTURE RISK ══ */}
        {tab==="risk"&&(
          <div className="fade" style={{display:"flex",flexDirection:"column",gap:16}}>
            <SH title={`Future Risk Outlook — ${city.name}`} sub="SEASONAL STATISTICAL MODEL · NOT A LIVE SENSOR READING"/>

            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:16}}>
              <Card>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:12}}>6-MONTH SEASONAL AQI PROJECTION</div>
                <div style={{display:"flex",alignItems:"flex-end",gap:8,height:140}}>
                  {riskOutlook.outlook.map((o,i)=>{
                    const info=aqiInfo(o.projectedAQI);
                    const h = Math.max(8, (o.projectedAQI/420)*120);
                    return (
                      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:9,fontWeight:700,color:info.color}}>{o.projectedAQI}</div>
                        <div style={{width:"100%",maxWidth:34,height:h,background:info.band,borderRadius:"4px 4px 0 0",opacity:.8}}/>
                        <div style={{fontSize:8.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace"}}>{o.month}</div>
                      </div>
                    );
                  })}
                </div>
                <Divider my={12}/>
                <div style={{fontSize:11,color:C.slate,lineHeight:1.7}}>
                  Projected seasonal peak: <b style={{color:C.red}}>{riskOutlook.peakMonth.month} (~{riskOutlook.peakMonth.projectedAQI} AQI)</b>. Built from a regional seasonal curve (monsoon washout, winter inversion, stubble-burning season) scaled against today's live AQI — it is a pattern-based outlook, not a certified forecast.
                </div>
              </Card>

              <Card>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em",marginBottom:12}}>KNOWN SEASONAL RISK WINDOWS</div>
                {riskOutlook.events.map((e,i)=>{
                  const sevColor = e.severity==="critical"?C.red:e.severity==="high"?C.saffron:e.severity==="moderate"?C.amber:C.green;
                  return (
                    <div key={i} style={{display:"flex",gap:10,padding:"9px 0",borderBottom:i<riskOutlook.events.length-1?`1px solid ${C.border}`:"none"}}>
                      <div style={{width:4,borderRadius:2,background:sevColor,flexShrink:0}}/>
                      <div>
                        <div style={{fontSize:11.5,fontWeight:600,color:C.ink}}>{e.label}</div>
                        <div style={{fontSize:9.5,color:C.stone,fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>{e.window}</div>
                      </div>
                    </div>
                  );
                })}
              </Card>
            </div>

            <Card style={{background:C.saffronBg,borderTop:`3px solid ${C.saffron}`}}>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.saffronD,letterSpacing:".1em",marginBottom:8}}>PUBLIC-HEALTH CONTEXT</div>
              <div style={{fontSize:11.5,color:C.ink,lineHeight:1.8}}>{riskOutlook.longTermNote}</div>
              <div style={{fontSize:9.5,color:C.stone,marginTop:8}}>This is general population-level context from published epidemiological research, not a diagnosis or individual health prediction. If you have respiratory or cardiac conditions, please follow guidance from a licensed physician.</div>
            </Card>
          </div>
        )}
      </main>

      <footer style={{borderTop:`1px solid ${C.border}`,background:C.white,padding:"11px 22px"}}>
        <div style={{maxWidth:1300,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:6}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone,letterSpacing:".1em"}}>VAYUSENSE · {mapCities.length}+ CURATED CORRIDORS · ANY INDIAN LOCATION VIA LIVE GEOCODING</div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:8.5,color:C.stone}}>OPEN-METEO AQI + WEATHER · OSM NOMINATIM · AQI BANDS = CPCB STANDARD</div>
        </div>
      </footer>
    </div>
  );
}
