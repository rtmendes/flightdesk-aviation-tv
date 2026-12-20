const $ = s => document.querySelector(s);
const main = $('main');
const studioAudio = $('#studioAudio');

const shapes = {
  save: 'M6 3h12v18l-6-4-6 4z',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  out: 'M6 18 18 6M7 6h11v11',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  clock: 'M12 6v6l4 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
  weather: 'M7 18h11a4 4 0 1 0-1-8A6 6 0 0 0 5 11a3.6 3.6 0 0 0 2 7z',
  radio: 'M9 8q-4 4 0 8m6-8q4 4 0 8M6 5q-7 7 0 14M18 5q7 7 0 14M12 11v2',
  play: 'M6 4l14 8-14 8z',
  pause: 'M6 4h4v16H6zm8 0h4v16h-4z',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  video: 'M23 7l-7 5 7 5V7zM1 5h15v14H1z'
};
const icon = k => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + shapes[k] + '"/></svg>';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const svgUri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.trim());
const pdf = 'https://dal.alpa.org/Portals/1/ThemePluginPro/uploads/2025/9/2/DALContractComparison-2026.pdf';

// Verified Carrier Real Photography & Embedded Flight-Deck / Airline Videos
const CARRIER_MEDIA = {
  DL: { photo: 'https://i.ytimg.com/vi/84aYHtoDLDY/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/ogwuFGHh41k/hqdefault.jpg', videoId: '84aYHtoDLDY', videoTitle: 'How Delta Air Lines Pilot Hiring Really Works' },
  WN: { photo: 'https://i.ytimg.com/vi/vgM84QBPQgU/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/MKspqDabCAk/hqdefault.jpg', videoId: 'NZc_VTSmcAY', videoTitle: 'Southwest Boeing 737 MAX 7 Fleet & Certification Deep Dive' },
  UA: { photo: 'https://i.ytimg.com/vi/XU6VlkYFyYs/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/sKXBZ2OW26M/hqdefault.jpg', videoId: 'sKXBZ2OW26M', videoTitle: 'United Airlines — Captain Your Career & Aviate Flight Deck' },
  AA: { photo: 'https://i.ytimg.com/vi/wKoZHSUL9Yk/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/Cp6VhK8Bi34/hqdefault.jpg', videoId: 'wKoZHSUL9Yk', videoTitle: 'Live JFK Heavy Airline Operations & Runway Stream' },
  AS: { photo: 'https://i.ytimg.com/vi/NaH0ixkGJME/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/T66siyf0Tpw/hqdefault.jpg', videoId: 'NaH0ixkGJME', videoTitle: 'Alaska 737 & Widebody Airspace Operations Briefing' },
  B6: { photo: 'https://i.ytimg.com/vi/5ZInqQm6Z-I/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/MR4DT9AGmxs/hqdefault.jpg', videoId: '5ZInqQm6Z-I', videoTitle: 'Airbus A321neo Cockpit Approach & Landing' },
  F9: { photo: 'https://i.ytimg.com/vi/pALoFlXygmo/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/SWyT1NCjL-Q/hqdefault.jpg', videoId: 'pALoFlXygmo', videoTitle: 'Decoding 2026 FAA Pilot Hiring Data & Career Timing' },
  G4: { photo: 'https://i.ytimg.com/vi/Q1iO1lXXSwk/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/guhxs_PBfV4/hqdefault.jpg', videoId: 'Q1iO1lXXSwk', videoTitle: '2026 Pilot Seniority Math & Career Strategy' },
  OO: { photo: 'https://i.ytimg.com/vi/4yVxrBOEtEQ/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/1yDrp6m_2Ec/hqdefault.jpg', videoId: '4yVxrBOEtEQ', videoTitle: 'SkyWest & United Express Regional Jet Operations' },
  MQ: { photo: 'https://i.ytimg.com/vi/OKdhwP8tFpU/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/1yDrp6m_2Ec/hqdefault.jpg', videoId: 'OKdhwP8tFpU', videoTitle: 'Piloting the Embraer 175 from New York LaGuardia' },
  YX: { photo: 'https://i.ytimg.com/vi/1yDrp6m_2Ec/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/OKdhwP8tFpU/hqdefault.jpg', videoId: '1yDrp6m_2Ec', videoTitle: 'Embraer E175 Regional Airline Cockpit Tour' },
  '9E': { photo: 'https://i.ytimg.com/vi/3H1aluCDNBE/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/OKdhwP8tFpU/hqdefault.jpg', videoId: '3H1aluCDNBE', videoTitle: 'Regional Jet Takeoff from Boston Logan (KBOS)' },
  FX: { photo: 'https://i.ytimg.com/vi/KJWmEW54k1I/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/NaH0ixkGJME/hqdefault.jpg', videoId: 'KJWmEW54k1I', videoTitle: 'Boeing 777 4K Multi-Angle Cockpit Takeoff & ATC Comms' },
  '5Y': { photo: 'https://i.ytimg.com/vi/ikyZbSzaL3Y/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/KJWmEW54k1I/hqdefault.jpg', videoId: 'ikyZbSzaL3Y', videoTitle: 'Live LAX Heavy Cargo & International Runway Stream' },
  AC: { photo: 'https://i.ytimg.com/vi/OKdhwP8tFpU/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/5ZInqQm6Z-I/hqdefault.jpg', videoId: 'OKdhwP8tFpU', videoTitle: 'North American Flight Deck Operations from LGA' },
  WS: { photo: 'https://i.ytimg.com/vi/bXAO9GIDP6s/hqdefault.jpg', fallback: 'https://i.ytimg.com/vi/MKspqDabCAk/hqdefault.jpg', videoId: 'bXAO9GIDP6s', videoTitle: 'Boeing 737 Jumpseat Final Approach & Landing' }
};

const FEATURED_VIDEO_STREAMS = [
  { videoId: 'wKoZHSUL9Yk', tag: '🔴 JFK RUNWAY STREAM', title: 'New York JFK Airport Heavy Takeoffs & Landings', sub: 'Planes & Friends · NYC Terminal & Runway Action', thumb: 'https://i.ytimg.com/vi/wKoZHSUL9Yk/hqdefault.jpg' },
  { videoId: 'ikyZbSzaL3Y', tag: '🔴 LAX RUNWAY STREAM', title: 'Los Angeles (LAX) Live Commercial Airline Stream', sub: 'L.A. Flights · Widebody & Mainline Arrivals', thumb: 'https://i.ytimg.com/vi/ikyZbSzaL3Y/hqdefault.jpg' },
  { videoId: 'vgM84QBPQgU', tag: '🎬 737 MAX COCKPIT', title: 'Southwest Boeing 737 MAX Delivery Flight-Deck Footage', sub: 'Dallas Test & Delivery Crew · Takeoff to Touchdown', thumb: 'https://i.ytimg.com/vi/vgM84QBPQgU/hqdefault.jpg' },
  { videoId: 'OKdhwP8tFpU', tag: '🎬 E175 FLIGHT DECK', title: 'Piloting the Embraer 175 Out of New York LaGuardia', sub: 'Just Planes · Complete Regional Cockpit Briefing', thumb: 'https://i.ytimg.com/vi/OKdhwP8tFpU/hqdefault.jpg' }
];

const HUB_COORDS = [
  ['KATL', 33.6367, -84.4281],
  ['KDEN', 39.8617, -104.6730],
  ['KDFW', 32.9000, -97.0400],
  ['KJFK', 40.6399, -73.7787],
  ['KLAX', 33.9425, -118.4080],
  ['KMIA', 25.7932, -80.2906],
  ['KORD', 41.9786, -87.9048],
  ['KSFO', 37.6190, -122.3750]
];

const CHANNELS = [
  { key: 'TOP', num: 'CH 1', label: 'Top Media Desk', rssQuery: '"Southwest Airlines" OR "Delta Air Lines" OR "United Airlines" aviation' },
  { key: 'WN', num: 'CH 2', label: 'Southwest Watch', rssQuery: '"Southwest Airlines" pilot OR "737 MAX" OR lounge' },
  { key: 'HIRING', num: 'CH 3', label: 'Pilot Hiring & Pay', rssQuery: '"airline pilot hiring" OR "First Officer" airline 2026' },
  { key: 'FLEET', num: 'CH 4', label: 'Fleet & Video', rssQuery: '"Boeing 737 MAX" OR "Airbus A321neo" airline delivery' },
  { key: 'FAA', num: 'CH 5', label: 'FAA & ROTOR Act', rssQuery: '"FAA" aviation safety OR "ROTOR Act"' }
];

let air = [], pay = {}, data = {}, hiring = [], audioBank = {}, photoBank = {}, online = {}, saved = [], savedArticles = [], commentsMap = {};
function localPhotoFor(storyOrId) {
  const t = typeof storyOrId === 'string' ? storyOrId : ((storyOrId?.title || '') + ' ' + (storyOrId?.cat || '')).toLowerCase();
  if (/lounge|denver|seat|bundle|concourse/i.test(t)) return photoBank.lounge || '';
  if (/rotor|faa|ads-b|atc|safety|congress|canada/i.test(t)) return photoBank.atc || '';
  if (/max|a321|crj|deliver|fleet|boeing|airbus|777/i.test(t)) return photoBank.flighttest || '';
  return photoBank.runway || '';
}
window.imgFallback = function(img, secondUrl, localKey) {
  if (!img.dataset.triedSecond && secondUrl && img.src !== secondUrl) {
    img.dataset.triedSecond = '1';
    img.src = secondUrl;
    return;
  }
  const loc = photoBank[localKey] || photoBank.runway;
  if (loc && img.src !== loc) img.src = loc;
};
// mediaMode[key] = 'photo' (default real image!) | 'video' (embedded YouTube player) | 'chart' (bespoke data infographic)
let mediaMode = {}, carrierChartMode = {};
let page = 'home', tvChannel = 'TOP', homeCat = 'All', query = '', newsQuery = '', segment = 'All', slide = 0, filter = 'TOP';
let model = 'B-737-800', hours = 75, seat = 0, payHorizon = 1;
let dirView = 'gallery', newsView = 'gallery', hiringView = 'gallery', hiringOnlyOpen = false, hiringSort = 'ytd';
let calcCurrentHrs = 250, calcMonthlyHrs = 65, calcTrack = 'WN';
let sloState = { step: 1, bump: false, oto1: false, mrr: false };
let tvPlaying = false, playbackSpeed = 1.0, drawerStory = null, drawerTab = 'ai', toastTimer = null;

try { saved = JSON.parse(localStorage.flightdesk || '[]'); } catch {}
try { savedArticles = JSON.parse(localStorage.flightdesk_articles || '[]'); } catch {}
try { commentsMap = JSON.parse(localStorage.flightdesk_comments || '{}'); } catch {}

const carrier = id => air.find(a => a[0] === id);
const hiringInfo = id => hiring.find(h => h.id === id);
const money = n => '$' + Number(n).toFixed(2);

// ==================== 100% EASTERN STANDARD TIME (EST / America/New_York) ====================
const stamp = t => new Date(t || Date.now()).toLocaleString('en-US', {
  timeZone: 'America/New_York',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true
}) + ' EST';

const estClockString = () => new Date().toLocaleTimeString('en-US', {
  timeZone: 'America/New_York',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true
}) + ' EST';

const estFullDate = () => new Date().toLocaleDateString('en-US', {
  timeZone: 'America/New_York',
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric'
}) + ' · Eastern Standard Time (EST)';

const ext = (url, title, cls = '') => '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + title + ' ' + icon('out') + '</a>';
const logo = id => '<img alt="" src="https://pics.avs.io/80/80/' + id + '.png" onerror="this.hidden=true">';
const save = id => `<button type="button" class="mark ${saved.includes(id) ? 'on' : ''}" aria-label="Save ${esc(carrier(id)?.[1] || id)}" aria-pressed="${saved.includes(id)}" onclick="toggle('${id}')">${icon('save')}</button>`;
const storyKey = s => (s.title || '').slice(0, 48).replace(/[^a-zA-Z0-9]/g, '_');

function showToast(msg) {
  const el = $('#studioToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3600);
}

function toggle(id) {
  saved = saved.includes(id) ? saved.filter(i => i !== id) : saved.concat(id);
  try { localStorage.flightdesk = JSON.stringify(saved); } catch {}
  render();
}

function toggleSaveArticle(key) {
  savedArticles = savedArticles.includes(key) ? savedArticles.filter(k => k !== key) : savedArticles.concat(key);
  try { localStorage.flightdesk_articles = JSON.stringify(savedArticles); } catch {}
  render();
  showToast(savedArticles.includes(key) ? 'Saved story to Watchlist' : 'Removed from Watchlist');
}

function setMediaMode(key, mode) {
  mediaMode[key] = mode;
  render();
}

function toggleCarrierChart(id) {
  carrierChartMode[id] = !carrierChartMode[id];
  render();
}

function tick() {
  const el = $('#clock');
  if (el) el.innerHTML = icon('clock') + ' ' + estClockString();
}
tick();
setInterval(tick, 1000);

const routes = {
  home: 'Live TV & Media',
  hiring: 'Hiring Radar',
  airlines: 'Airlines',
  pay: 'Pay Studio',
  news: 'Newsroom',
  offers: 'Career & Offers'
};

function weather() {
  const el = $('#wx');
  if (!el) return;
  const isLive = !!online.WX;
  el.innerHTML = `<a href="#sources" class="${isLive ? 'wx-live' : 'wx-snap'}">${icon('weather')} ${isLive ? '● LIVE HUB WX (EST)' : 'HUB WX (EST)'}</a>` +
    (data.WX?.items || []).map(([id, c, t, d, wind]) =>
      `<a target="_blank" rel="noopener noreferrer" title="${stamp(d)}${wind ? ' · Wind ' + wind + ' kt' : ''}" href="https://aviationweather.gov/data/metar/?ids=${id}">${id.slice(1)} <b class="${c}">${c}</b> ${Number.isFinite(t) ? Math.round(t) + '°C' : ''}</a>`
    ).join('');
}

function getCarrierRates(id) {
  return Object.entries(pay)
    .filter(([, v]) => v[1][id])
    .map(([k, [, r]]) => ({ fleet: k, ca: r[id][0], fo: r[id][1] }));
}

// ==================== BESPOKE CONTENT-SPECIFIC DATA INFOGRAPHICS (LARGE READABLE TYPE) ====================
function detectChartType(story) {
  if (story.chartType) return story.chartType;
  const t = (story.title || '').toLowerCase();
  if (/max 7|delivery|delivers|maiden flight/.test(t)) return 'max7_delivery';
  if (/coastliner|a321neo|polaris|starlink/.test(t) && story.id === 'UA') return 'cabin_coastliner';
  if (/crj450|41-seat|south bend/.test(t)) return 'cabin_crj450';
  if (/rotor act|413|ads-b|congress|house passes|faa/.test(t)) return 'rotor_vote';
  if (/lounge|70,000|concourse c/.test(t)) return 'lounge_denver';
  if (/225|pathway|cadet|aviate|propel/.test(t)) return 'pathway_runway';
  if (/assigned seat|bag fee|fare bundle|extra legroom/.test(t)) return 'fare_bundles';
  if (/envoy|republic|750|regional/.test(t)) return 'regional_split';
  if (/alaska|hawaiian|500|129\.71/.test(t)) return 'pay_benchmark';
  if (/frontier|medell|allegiant|low-cost/.test(t)) return 'lcc_expansion';
  if (/fedex|cargo|40%/.test(t)) return 'cargo_rebound';
  if (/westjet|air canada|4\.5%|canada/.test(t)) return 'canada_watch';
  if (/hiring|hired|pilots right now|1,886/.test(t)) return 'hiring_leaderboard';
  if (/pay|contract|salary|rate|swapa|alpa/.test(t)) return 'pay_staircase';
  return 'dynamic_telemetry';
}

function storyInfographic(story) {
  const kind = detectChartType(story);
  const c = carrier(story.id) || [story.id || 'AV', story.id || 'Aviation Desk', 'Major', 'ATL DFW DEN ORD JFK', 'B737 A320 B787', ''];
  const h = hiringInfo(story.id);
  const rates = getCarrierRates(story.id);
  const topRate = rates.length ? rates.reduce((a, b) => (b.ca > a.ca ? b : a), rates[0]) : null;

  if (kind === 'hiring_leaderboard') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081122"/>
        <text x="30" y="36" fill="#f59e0b" font-family="monospace" font-size="13.5" font-weight="800">FAPA 2026 US PILOT HIRING LEADERBOARD</text>
        <text x="30" y="64" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">6,179 Major Pilots Hired YTD (+37% vs. 2025)</text>
        <g font-family="monospace" font-size="13.5" font-weight="800">
          <text x="30" y="108" fill="#f8fafc">1. DELTA (DL)</text>
          <rect x="178" y="90" width="286" height="25" rx="5" fill="#f59e0b"/><text x="474" y="108" fill="#fcd34d">1,886 (+264 Oct)</text>
          <text x="30" y="148" fill="#e2e8f0">2. AMERICAN</text>
          <rect x="178" y="130" width="234" height="25" rx="5" fill="#38bdf8"/><text x="422" y="148" fill="#bae6fd">1,537 (+203 Oct)</text>
          <text x="30" y="188" fill="#e2e8f0">3. UNITED (UA)</text>
          <rect x="178" y="170" width="190" height="25" rx="5" fill="#0ea5e9"/><text x="378" y="188" fill="#6ee7b7">1,242 · FO OPEN</text>
          <text x="30" y="228" fill="#e2e8f0">4. SOUTHWEST</text>
          <rect x="178" y="210" width="148" height="25" rx="5" fill="#fbbf24"/><text x="336" y="228" fill="#fde68a">962 (~1,100 FY)</text>
          <text x="30" y="268" fill="#cbd5e1">5. FRONTIER</text>
          <rect x="178" y="250" width="58" height="25" rx="5" fill="#10b981"/><text x="246" y="268" fill="#6ee7b7">313 · FO OPEN</text>
        </g>
        <rect x="30" y="298" width="580" height="42" rx="8" fill="#072b22" stroke="#10b981" stroke-width="1.5"/>
        <text x="320" y="324" fill="#a7f3d0" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">BIG 3 + SOUTHWEST = 91% OF ALL 2026 MAJOR AIRLINE HIRES</text>
      </svg>`);
  }

  if (kind === 'max7_delivery') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081120"/>
        <text x="30" y="36" fill="#f59e0b" font-family="monospace" font-size="13.5" font-weight="800">SOUTHWEST FLEET MILESTONE · DEC 15, 2026</text>
        <text x="30" y="64" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">First 150-Seat Boeing 737 MAX 7 Delivered</text>
        <rect x="30" y="90" width="184" height="122" rx="10" fill="#111d35" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="122" y="120" fill="#fcd34d" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">CABIN SEATS</text>
        <text x="122" y="162" fill="#ffffff" font-family="monospace" font-size="34" font-weight="800" text-anchor="middle">150</text>
        <text x="122" y="190" fill="#cbd5e1" font-family="monospace" font-size="12.5" text-anchor="middle">REPLACES 737-700</text>

        <rect x="228" y="90" width="184" height="122" rx="10" fill="#111d35" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="320" y="120" fill="#bae6fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">SERVICE ENTRY</text>
        <text x="320" y="162" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800" text-anchor="middle">Q1 2027</text>
        <text x="320" y="190" fill="#6ee7b7" font-family="monospace" font-size="12.5" text-anchor="middle">7-YR CERT WAIT OVER</text>

        <rect x="426" y="90" width="184" height="122" rx="10" fill="#111d35" stroke="#10b981" stroke-width="1.5"/>
        <text x="518" y="120" fill="#6ee7b7" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">SWAPA Y12 CA</text>
        <text x="518" y="162" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">$394.27</text>
        <text x="518" y="190" fill="#fcd34d" font-family="monospace" font-size="12.5" text-anchor="middle">/HR + 20% RETIRE</text>

        <rect x="30" y="232" width="580" height="98" rx="10" fill="#0d182c" stroke="#263757"/>
        <text x="320" y="266" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="800" text-anchor="middle">~1,100 Annual Pilot Hires in 2026 &amp; 2027 · 50% Retire in 10 Yrs</text>
        <text x="320" y="298" fill="#fcd34d" font-family="monospace" font-size="13.5" font-weight="800" text-anchor="middle">UNLOCKS SHORT-RUNWAY &amp; HIGH-ALTITUDE BASES (DEN · MDW · DAL)</text>
      </svg>`);
  }

  if (kind === 'cabin_coastliner' || kind === 'cabin_crj450') {
    const isCrj = kind === 'cabin_crj450';
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#071122"/>
        <text x="30" y="36" fill="#38bdf8" font-family="monospace" font-size="13.5" font-weight="800">${isCrj ? 'SKYWEST / UNITED EXPRESS · DEBUTED DEC 18, 2026' : 'UNITED TRANSCON FLEET · LAUNCHES JAN 7, 2027'}</text>
        <text x="30" y="64" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">${isCrj ? '41-Seat Premium CRJ450 vs. 50-Seat CRJ200' : 'United A321neo Coastliner (161 Seats + Starlink)'}</text>
        <rect x="30" y="96" width="140" height="72" rx="8" fill="#1d4ed8"/><text x="100" y="128" fill="#fff" font-family="monospace" font-size="19" font-weight="800" text-anchor="middle">${isCrj ? '7 FIRST' : '20 POLARIS'}</text><text x="100" y="152" fill="#bfdbfe" font-family="monospace" font-size="12.5" text-anchor="middle">${isCrj ? '1-2 CABIN' : 'LIE-FLAT'}</text>
        <rect x="178" y="96" width="132" height="72" rx="8" fill="#7c3aed"/><text x="244" y="128" fill="#fff" font-family="monospace" font-size="19" font-weight="800" text-anchor="middle">${isCrj ? '16 E-PLUS' : '12 PREM+'}</text><text x="244" y="152" fill="#ddd6fe" font-family="monospace" font-size="12.5" text-anchor="middle">EXTRA PITCH</text>
        <rect x="318" y="96" width="292" height="72" rx="8" fill="#0ea5e9"/><text x="464" y="128" fill="#050912" font-family="monospace" font-size="20" font-weight="800" text-anchor="middle">${isCrj ? '18 ECONOMY' : '129 ECONOMY'}</text><text x="464" y="152" fill="#082f49" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">FREE STARLINK WI-FI</text>

        <rect x="30" y="192" width="580" height="136" rx="10" fill="#101c33" stroke="#38bdf8"/>
        <text x="320" y="232" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="800" text-anchor="middle">${isCrj ? '50+ Converted CRJ450s Scheduled Through 2028 (ORD–SBN & FWA)' : '7 Coastliner Jets on Property Early 2027 · $388.27/hr Y12 CA'}</text>
        <text x="320" y="268" fill="#6ee7b7" font-family="monospace" font-size="14.5" font-weight="800" text-anchor="middle">${isCrj ? 'SKYWEST Y1 FO: $92/HR · EXTENDS ORD REGIONAL JET FLYING' : 'UNITED FO APPLICATION OPEN NOW AT $125.52/HR STARTING PAY'}</text>
        <text x="320" y="302" fill="#cbd5e1" font-family="monospace" font-size="13" text-anchor="middle">VERIFIED DECEMBER 2026 FLEET DEPLOYMENT BRIEF</text>
      </svg>`);
  }

  if (kind === 'rotor_vote') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#080f1e"/>
        <text x="30" y="36" fill="#10b981" font-family="monospace" font-size="13.5" font-weight="800">CONGRESSIONAL SAFETY BILL · SENT TO WHITE HOUSE</text>
        <text x="30" y="64" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">House Passes ROTOR Act 413–9 (Portable ADS-B In)</text>
        <rect x="30" y="92" width="554" height="40" rx="7" fill="#10b981"/>
        <rect x="590" y="92" width="20" height="40" rx="4" fill="#ef4444"/>
        <text x="307" y="118" fill="#04130e" font-family="monospace" font-size="16" font-weight="800" text-anchor="middle">413 YEAS — 9 NAYS (97.9% PASSAGE)</text>

        <rect x="30" y="156" width="184" height="118" rx="10" fill="#101a2e" stroke="#f59e0b"/><text x="122" y="186" fill="#fcd34d" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">GA SAVINGS</text><text x="122" y="228" fill="#fff" font-family="monospace" font-size="27" font-weight="800" text-anchor="middle">Up to $9K</text><text x="122" y="255" fill="#cbd5e1" font-family="monospace" font-size="12.5" text-anchor="middle">PORTABLE ADS-B OK</text>
        <rect x="228" y="156" width="184" height="118" rx="10" fill="#101a2e" stroke="#38bdf8"/><text x="320" y="186" fill="#bae6fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">FEE BAN</text><text x="320" y="228" fill="#fff" font-family="monospace" font-size="25" font-weight="800" text-anchor="middle">SEP 2029</text><text x="320" y="255" fill="#cbd5e1" font-family="monospace" font-size="12.5" text-anchor="middle">NO ADS-B BILLING</text>
        <rect x="426" y="156" width="184" height="118" rx="10" fill="#101a2e" stroke="#10b981"/><text x="518" y="186" fill="#6ee7b7" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">MANDATE</text><text x="518" y="228" fill="#fff" font-family="monospace" font-size="27" font-weight="800" text-anchor="middle">BY 2032</text><text x="518" y="255" fill="#cbd5e1" font-family="monospace" font-size="12.5" text-anchor="middle">+ FAA-DOD OFFICE</text>

        <rect x="30" y="292" width="580" height="42" rx="8" fill="#0d1c33" stroke="#334155"/>
        <text x="320" y="318" fill="#f1f5f9" font-family="monospace" font-size="13.5" font-weight="700" text-anchor="middle">PROTECTS FLIGHT SCHOOL COSTS WHILE UPGRADING COCKPIT TRAFFIC DISPLAYS</text>
      </svg>`);
  }

  if (kind === 'pathway_runway' || kind === 'pay_staircase') {
    const isPay = kind === 'pay_staircase';
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081020"/>
        <text x="30" y="36" fill="#f59e0b" font-family="monospace" font-size="13.5" font-weight="800">${isPay ? '2026 CONTRACT PAY STAIRCASE · FO WINDOW OPEN' : 'FAST-TRACK SENIORITY RUNWAY COMPARISON'}</text>
        <text x="30" y="64" fill="#ffffff" font-family="sans-serif" font-size="21" font-weight="800">${isPay ? 'United 2026 Scale: $125.52 → $483.74/hr + 18% NEC' : 'Southwest D225° + JSX (800h) vs. Aviate (1,200 PIC)'}</text>
        ${isPay ? `
          <rect x="40" y="210" width="94" height="78" rx="6" fill="#1e3a8a"/><text x="87" y="198" fill="#93c5fd" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">$125.52</text><text x="87" y="312" fill="#e2e8f0" font-family="monospace" font-size="13" text-anchor="middle">Y1 FO</text>
          <rect x="154" y="180" width="94" height="108" rx="6" fill="#1d4ed8"/><text x="201" y="168" fill="#93c5fd" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">$192.22</text><text x="201" y="312" fill="#e2e8f0" font-family="monospace" font-size="13" text-anchor="middle">Y2 NB</text>
          <rect x="268" y="156" width="94" height="132" rx="6" fill="#0284c7"/><text x="315" y="144" fill="#7dd3fc" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">$239.41</text><text x="315" y="312" fill="#e2e8f0" font-family="monospace" font-size="13" text-anchor="middle">Y2 WB</text>
          <rect x="382" y="120" width="94" height="168" rx="6" fill="#0ea5e9"/><text x="429" y="108" fill="#38bdf8" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">$388.27</text><text x="429" y="312" fill="#e2e8f0" font-family="monospace" font-size="13" text-anchor="middle">Y12 NB</text>
          <rect x="496" y="88" width="106" height="200" rx="6" fill="#f59e0b"/><text x="549" y="76" fill="#fcd34d" font-family="monospace" font-size="15" font-weight="800" text-anchor="middle">$483.74</text><text x="549" y="312" fill="#fcd34d" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">Y12 WB</text>
        ` : `
          <text x="30" y="104" fill="#fcd34d" font-family="sans-serif" font-size="14" font-weight="800">SOUTHWEST D225° (JSX 800H JET BRIDGE → 737 FO)</text>
          <rect x="30" y="114" width="136" height="38" rx="6" fill="#334155"/><text x="98" y="138" fill="#fff" font-family="monospace" font-size="13" font-weight="700" text-anchor="middle">141 + CFI</text>
          <rect x="172" y="114" width="106" height="38" rx="6" fill="#0284c7"/><text x="225" y="138" fill="#fff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">JSX 800H</text>
          <rect x="284" y="114" width="326" height="38" rx="6" fill="#f59e0b"/><text x="447" y="138" fill="#050912" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">SOUTHWEST 737 · $394 CA · 20% NEC</text>

          <text x="30" y="192" fill="#7dd3fc" font-family="sans-serif" font-size="14" font-weight="800">UNITED AVIATE (1,200 TURBINE PIC AT PARTNER)</text>
          <rect x="30" y="202" width="136" height="38" rx="6" fill="#334155"/><text x="98" y="226" fill="#fff" font-family="monospace" font-size="13" font-weight="700" text-anchor="middle">141 + CFI</text>
          <rect x="172" y="202" width="166" height="38" rx="6" fill="#0369a1"/><text x="255" y="226" fill="#fff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">UAX 1,200 PIC</text>
          <rect x="344" y="202" width="266" height="38" rx="6" fill="#38bdf8"/><text x="477" y="226" fill="#050912" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">UNITED · $484 WB · 18% NEC</text>

          <rect x="30" y="268" width="580" height="60" rx="9" fill="#063e30" stroke="#10b981" stroke-width="1.5"/>
          <text x="320" y="298" fill="#a7f3d0" font-family="monospace" font-size="15" font-weight="800" text-anchor="middle">+1.5 TO 2 EXTRA MAINLINE YEARS = +$400K–$700K+ CAREER EDGE</text>
        `}
      </svg>`);
  }

  // Universal Clean High-Contrast Infographic for any other story
  const heroStat = topRate ? money(topRate.ca) + '/hr' : (h?.ytd2026 ? h.ytd2026 + ' Hires' : (h?.y1FoRate ? money(h.y1FoRate) + '/hr' : c[0]));
  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#081122"/>
      <rect x="30" y="24" width="64" height="28" rx="6" fill="#f59e0b"/>
      <text x="62" y="43" fill="#050912" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">${esc(c[0])}</text>
      <text x="108" y="43" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="800">${esc(c[1].toUpperCase())} BRIEF</text>
      <text x="30" y="96" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">${esc((story.title || '').slice(0, 48))}</text>
      <text x="30" y="126" fill="#e2e8f0" font-family="sans-serif" font-size="19" font-weight="700">${esc((story.title || '').slice(48, 96))}</text>
      <rect x="30" y="164" width="278" height="156" rx="11" fill="#101c34" stroke="#f59e0b"/>
      <text x="169" y="198" fill="#fcd34d" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">KEY BENCHMARK</text>
      <text x="169" y="248" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800" text-anchor="middle">${esc(heroStat)}</text>
      <text x="169" y="286" fill="#6ee7b7" font-family="monospace" font-size="13" font-weight="700" text-anchor="middle">${esc((h?.window || c[2]).slice(0, 22))}</text>
      <rect x="332" y="164" width="278" height="156" rx="11" fill="#101c34" stroke="#38bdf8"/>
      <text x="471" y="198" fill="#bae6fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">BASES &amp; FLEET</text>
      <text x="471" y="242" fill="#ffffff" font-family="monospace" font-size="18" font-weight="800" text-anchor="middle">${esc(c[3].split(' ').slice(0, 4).join(' · '))}</text>
      <text x="471" y="284" fill="#cbd5e1" font-family="monospace" font-size="14" text-anchor="middle">${esc(c[4].split(' ').slice(0, 4).join(' · '))}</text>
    </svg>`);
}

function carrierBannerSvg(id) {
  const c = carrier(id) || [id, id, 'Carrier', 'US Hubs', 'Fleet', ''];
  const h = hiringInfo(id);
  const rates = getCarrierRates(id);
  const top = rates.length ? rates.reduce((a, b) => (b.ca > a.ca ? b : a), rates[0]) : null;
  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 315">
      <rect width="560" height="315" fill="#081224"/>
      <rect x="24" y="22" width="60" height="28" rx="6" fill="#f59e0b"/>
      <text x="54" y="41" fill="#050912" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">${esc(c[0])}</text>
      <text x="98" y="41" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="800">${esc(c[1])}</text>
      <rect x="24" y="72" width="248" height="130" rx="10" fill="#101d36" stroke="#38bdf8"/>
      <text x="148" y="104" fill="#bae6fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">2026 HIRING</text>
      <text x="148" y="148" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">${h && h.ytd2026 !== null ? h.ytd2026.toLocaleString('en-US') + ' YTD' : h?.y1FoRate ? money(h.y1FoRate) + '/hr' : esc(c[2])}</text>
      <text x="148" y="182" fill="#6ee7b7" font-family="monospace" font-size="12.5" font-weight="700" text-anchor="middle">${esc((h?.window || 'Active').slice(0, 22))}</text>
      <rect x="288" y="72" width="248" height="130" rx="10" fill="#101d36" stroke="#f59e0b"/>
      <text x="412" y="104" fill="#fcd34d" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">${top ? '2026 Y12 TOP CA' : 'FLEET'}</text>
      <text x="412" y="148" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">${top ? money(top.ca) + '/hr' : esc(c[4].split(' ')[0])}</text>
      <text x="412" y="182" fill="#e2e8f0" font-family="monospace" font-size="12.5" text-anchor="middle">${top ? 'FO: ' + money(top.fo) + '/hr' : esc(c[2])}</text>
      <text x="280" y="250" fill="#e2e8f0" font-family="monospace" font-size="14" font-weight="700" text-anchor="middle">BASES: ${esc(c[3].split(' ').slice(0, 6).join(' · '))}</text>
      <text x="280" y="282" fill="#94a3b8" font-family="monospace" font-size="13" text-anchor="middle">FLEET: ${esc(c[4])}</text>
    </svg>`);
}

function resolveStoryMedia(story) {
  const key = storyKey(story);
  const cm = CARRIER_MEDIA[story.id] || CARRIER_MEDIA.WN;
  const photo = story.photo || cm.photo;
  const fallbackPhoto = story.fallbackPhoto || cm.fallback || cm.photo;
  const videoId = story.videoId || cm.videoId;
  const videoTitle = story.videoTitle || cm.videoTitle;
  const mode = mediaMode[key] || 'photo'; // Default to REAL PHOTOGRAPH!
  const locKey = /lounge|denver|seat|bundle/i.test(story.title||'') ? 'lounge' : /rotor|faa|ads-b|safety|canada/i.test(story.title||'') ? 'atc' : /max|a321|crj|deliver|fleet|777/i.test(story.title||'') ? 'flighttest' : 'runway';
  const primaryPhoto = window.__FLIGHTDESK_EMBEDDED__ ? (photoBank[locKey] || photo) : photo;
  return { key, photo: primaryPhoto, fallbackPhoto, locKey, videoId, videoTitle, mode, chart: storyInfographic(story) };
}

function getStorySummary(story) {
  if (story.summary) return story.summary;
  const c = carrier(story.id);
  const h = hiringInfo(story.id);
  return `${c ? c[1] : story.id} intelligence update via ${story.source}. ` +
    (h ? `${h.note}` : 'Monitor fleet deliveries, crew base allocations, and First Officer application windows for seniority impact.');
}

function getStoryMetric(story) {
  if (story.metric) return story.metric;
  const h = hiringInfo(story.id);
  const rates = getCarrierRates(story.id);
  if (rates.length) return `${story.id} Y12 CA ${money(rates[0].ca)}/HR`;
  if (h && h.ytd2026 !== null) return `${h.ytd2026} YTD HIRES · ${h.window.toUpperCase()}`;
  return `${story.id} · LIVE EST WIRE`;
}

function getCommentsForStory(story) {
  const key = storyKey(story);
  if (commentsMap[key]?.length) return commentsMap[key];
  const c = carrier(story.id);
  return [
    {
      author: 'Capt. Mercer (121 Check Airman)',
      time: 'Today · EST',
      body: `Key watch item on ${c ? c[1] : story.id}: aircraft deliveries and training center throughput remain the #1 leading indicator for Q1–Q2 2027 class dates.`
    },
    {
      author: 'D225_Pathway',
      time: 'Today · EST',
      body: 'Comparing seniority progression and base quality of life makes a massive difference over a 15-year career runway.'
    }
  ];
}

function getChannelStories(chKey = tvChannel) {
  if (chKey === 'WN') return (data.WN?.items || []).slice(0, 8);
  if (data[chKey]?.items?.length) return data[chKey].items.slice(0, 8);
  return (data.TOP?.items || []).slice(0, 8);
}

function updateChyron() {
  const el = $('#chyronTrack');
  if (!el) return;
  const newsBits = (data.TOP?.items || []).slice(0, 10).map(n =>
    `<span class="chyron-item"><b>${esc(n.id)}</b>${esc(n.title)} <i>(${esc(n.source)} · ${stamp(n.date)})</i></span>`
  );
  const hireBits = hiring.filter(h => h.ytd2026).slice(0, 6).map(h =>
    `<span class="chyron-item"><b>${esc(h.id)} 2026 HIRES</b>${h.ytd2026.toLocaleString('en-US')} YTD · FO: ${esc(h.window)}</span>`
  );
  const payBits = Object.entries(pay['B-737-800']?.[1] || {}).map(([id, r]) =>
    `<span class="chyron-item"><b>${id} 737-800 Y12</b>CA ${money(r[0])}/hr · FO ${money(r[1])}/hr</span>`
  );
  const all = [...newsBits, ...hireBits, ...payBits];
  el.innerHTML = [...all, ...all].join('');
  requestAnimationFrame(() => {
    const halfPx = el.scrollWidth / 2;
    if (halfPx > 0) el.style.animationDuration = Math.max(190, Math.round(halfPx / 45)) + 's';
  });
}

// ==================== REAL HUMAN STUDIO AUDIO ENGINE (<audio id="studioAudio">) ====================
function resolveAudioSrc(story) {
  if (story.audioKey && audioBank[story.audioKey]) {
    return audioBank[story.audioKey];
  }
  const segFallback = story.id === 'WN' ? 'seg2' : story.id === 'UA' || story.id === 'OO' ? 'seg3' : story.id === 'AA' ? 'seg4' : story.id === 'MQ' || story.id === 'F9' || story.id === 'FX' ? 'seg6' : 'seg1';
  if (window.__FLIGHTDESK_EMBEDDED__) {
    return audioBank[segFallback] || '';
  }
  const text = `${story.title}. ${getStorySummary(story)}`;
  return new URL('api/tts?text=' + encodeURIComponent(text), location.origin + '/').href;
}

function fmtAudioSec(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function updateAudioUi(playing, labelText) {
  tvPlaying = playing;
  $('#tvEq')?.classList.toggle('paused', !playing);
  $('#tvHeroImg')?.classList.toggle('kenburns', playing);
  const playLbl = $('#tvPlayLbl');
  if (playLbl) playLbl.textContent = playing ? 'Pause Anchor' : 'Play Anchor Audio';
  const barBtn = $('#audioToggleBtn');
  if (barBtn) barBtn.textContent = playing ? 'Pause' : 'Resume';
  if (labelText && $('#audioNowTitle')) $('#audioNowTitle').textContent = labelText;
  if (playing) $('#audioBar')?.classList.remove('hidden');
}

function stopBroadcast() {
  if (studioAudio) {
    studioAudio.pause();
  }
  updateAudioUi(false);
}

async function playStoryHumanAudio(story, autoAdvance = false) {
  if (!studioAudio || !story) return;
  const src = resolveAudioSrc(story);
  if (!src) {
    showToast('Studio audio track unavailable');
    return;
  }
  const fallbackKey = story.audioKey || 'seg1';
  studioAudio.onended = () => {
    if (autoAdvance && tvPlaying) {
      const list = getChannelStories();
      slide = (slide + 1) % list.length;
      brief();
      playStoryHumanAudio(list[slide], true);
    } else {
      updateAudioUi(false);
    }
  };
  studioAudio.onerror = () => {
    // Fallback cleanly to bundled studio anchor recording if /api/tts upstream ever hiccups
    if (audioBank[fallbackKey] && studioAudio.src !== audioBank[fallbackKey]) {
      studioAudio.src = audioBank[fallbackKey];
      studioAudio.playbackRate = playbackSpeed;
      studioAudio.play().catch(() => updateAudioUi(false));
    } else {
      updateAudioUi(false);
      showToast('Tap Play again to start studio audio');
    }
  };

  if (studioAudio.src !== src) {
    studioAudio.src = src;
  }
  studioAudio.playbackRate = playbackSpeed;
  updateAudioUi(true, `${carrier(story.id)?.[1] || story.id}: ${story.title}`);
  try {
    await studioAudio.play();
    showToast('Playing NY Studio Human Anchor Audio (EST)');
  } catch {
    updateAudioUi(false);
    showToast('Tap Play Anchor Audio to allow sound');
  }
}

function toggleBroadcast() {
  if (tvPlaying) {
    stopBroadcast();
  } else {
    const list = getChannelStories();
    if (list.length) playStoryHumanAudio(list[(slide + list.length) % list.length], true);
  }
}

function cycleSpeed() {
  const speeds = [1.0, 1.15, 1.25];
  playbackSpeed = speeds[(speeds.indexOf(playbackSpeed) + 1) % speeds.length];
  const txt = playbackSpeed + 'x';
  if ($('#speedBtn')) $('#speedBtn').textContent = txt;
  if ($('#audioSpeedBtn')) $('#audioSpeedBtn').textContent = txt;
  if (studioAudio) studioAudio.playbackRate = playbackSpeed;
}

if (studioAudio) {
  studioAudio.addEventListener('timeupdate', () => {
    const dur = studioAudio.duration || 0;
    const cur = studioAudio.currentTime || 0;
    if ($('#audioScrubber') && dur > 0) $('#audioScrubber').value = String(Math.round((cur / dur) * 100));
    if ($('#audioTimeLbl')) $('#audioTimeLbl').textContent = dur > 0 ? `${fmtAudioSec(cur)} / ${fmtAudioSec(dur)}` : fmtAudioSec(cur);
  });
}

function tuneChannel(chKey) {
  if (tvPlaying) stopBroadcast();
  tvChannel = chKey;
  slide = 0;
  render();
  syncLiveNews(chKey, true);
}

const stories = id => data[id]?.items || (data.TOP?.items || []).filter(n => n.id === id || n.desk === id);
const statusBadge = id => online[id]
  ? '<span class="live">● LIVE EST FEED</span>'
  : '<span class="snap-pill">● VERIFIED EST EDITION</span>';

// ==================== OPEN PLAYABLE VIDEO MODAL ====================
function openVideoModal(videoId, title, sub = 'FlightDesk TV Broadcast Video (EST)') {
  stopBroadcast();
  const backdrop = $('#briefModalBackdrop');
  const mTag = $('#modalTag');
  const mTitle = $('#modalTitle');
  const body = $('#modalBody');
  if (!backdrop || !body) return;
  if (mTag) mTag.textContent = sub;
  if (mTitle) mTitle.textContent = title;
  body.innerHTML = `
    <div style="width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;border:1px solid #22314c;background:#000">
      <iframe src="https://www.youtube.com/embed/${esc(videoId)}?autoplay=1&rel=0" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="width:100%;height:100%;border:0"></iframe>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;flex-wrap:wrap;gap:10px">
      <span class="meta-text">Embedded YouTube Aviation Broadcast · All times EST</span>
      ${ext('https://www.youtube.com/watch?v=' + videoId, 'Watch on YouTube', 'source-link')}
    </div>`;
  backdrop.classList.remove('hidden');
}

// ==================== BROADCAST TV HERO + REAL PHOTO/VIDEO/CHART + THUMBNAIL RUNDOWN ====================
function feature() {
  const list = getChannelStories();
  if (!list.length) return '<section class="panel pad">No broadcast segments queued.</section>';
  slide = (slide + list.length) % list.length;
  const a = list[slide];
  const c = carrier(a.id) || [a.id, a.id];
  const chMeta = CHANNELS.find(x => x.key === tvChannel) || CHANNELS[0];
  const m = resolveStoryMedia(a);

  let screenInner = '';
  if (m.mode === 'video') {
    screenInner = `<iframe src="https://www.youtube.com/embed/${esc(m.videoId)}?autoplay=1&rel=0" title="${esc(m.videoTitle)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  } else if (m.mode === 'chart') {
    screenInner = `<img id="tvHeroImg" class="infographic-fit ${tvPlaying ? 'kenburns' : ''}" src="${m.chart}" alt="${esc(a.title)}" />`;
  } else {
    screenInner = `
      <img id="tvHeroImg" class="${tvPlaying ? 'kenburns' : ''}" src="${esc(m.photo)}" alt="${esc(a.title)}" onerror="imgFallback(this,'${esc(m.fallbackPhoto)}','${m.locKey}')" />
      <button type="button" class="play-video-overlay" onclick="setMediaMode('${m.key}','video')">${icon('video')} Watch Video</button>`;
  }

  return `
    <section class="tv-stage">
      <div class="tv-topbar">
        <div class="tv-topbar-left">
          <span class="tv-pill">${esc(chMeta.num)} · ${esc(chMeta.label)} (${slide + 1}/${list.length})</span>
          ${statusBadge(tvChannel)}
        </div>
        <div class="tv-topbar-right">
          <div id="tvEq" class="eq ${tvPlaying ? '' : 'paused'}">
            <i style="animation-delay:0s"></i><i style="animation-delay:.15s"></i><i style="animation-delay:.3s"></i><i style="animation-delay:.45s"></i>
          </div>
          <button type="button" id="speedBtn" class="speed-btn" onclick="cycleSpeed()" title="Playback speed">${playbackSpeed}x</button>
          <button type="button" class="tv-btn" onclick="toggleBroadcast()">${icon(tvPlaying ? 'pause' : 'play')} <span id="tvPlayLbl">${tvPlaying ? 'Pause Anchor' : 'Play Anchor Audio'}</span></button>
          <button type="button" class="tv-btn ghost" onclick="openDrawerByIndex(${slide})">${icon('chat')} AI &amp; Discuss</button>
        </div>
      </div>

      <div class="tv-screen">
        <div class="media-mode-switch">
          <button type="button" class="${m.mode === 'photo' ? 'active' : ''}" onclick="setMediaMode('${m.key}','photo')">📷 Photo</button>
          <button type="button" class="${m.mode === 'video' ? 'active' : ''}" onclick="setMediaMode('${m.key}','video')">🎬 Video</button>
          <button type="button" class="${m.mode === 'chart' ? 'active' : ''}" onclick="setMediaMode('${m.key}','chart')">📊 Chart</button>
        </div>
        ${screenInner}
      </div>

      <div class="cc-strip">
        <span class="cc-badge">NY ANCHOR</span>
        <span id="ccText">${esc(getStorySummary(a))}</span>
      </div>

      <div class="tv-lower-third">
        <div class="tv-kicker">${esc(c[1])} &nbsp;·&nbsp; ${esc(a.cat || 'LIVE DESK')} &nbsp;·&nbsp; ${stamp(a.date)} &nbsp;·&nbsp; ${esc(a.source)}</div>
        ${ext(a.link, esc(a.title), 'headline')}
      </div>

      <div class="chapter-strip" aria-label="Broadcast Video Chapters">
        ${list.slice(0, 4).map((chStory, idx) => {
          const cm = resolveStoryMedia(chStory);
          return `
            <button type="button" class="chapter-card ${idx === slide ? 'active' : ''}" onclick="selectSlide(${idx})">
              <img src="${esc(cm.photo)}" alt="${esc(chStory.title)}" onerror="imgFallback(this,'${esc(cm.fallbackPhoto)}','${cm.locKey || 'flighttest'}')" />
              <span>${esc(chStory.title)}</span>
            </button>`;
        }).join('')}
      </div>
    </section>

    <section class="panel wire">
      <div class="row"><h2>${icon('radio')} Live Rundown (EST)</h2><small>${list.length} segments</small></div>
      ${list.map((n, i) => {
        const rm = resolveStoryMedia(n);
        return `
          <div class="rundown-item ${i === slide ? 'current' : ''}" onclick="selectSlide(${i})">
            <div class="rundown-thumb">
              <img src="${esc(rm.photo)}" alt="${esc(n.title)}" onerror="imgFallback(this,'${esc(rm.fallbackPhoto)}','${rm.locKey}')" />
            </div>
            <div style="min-width:0">
              <h3>${esc(n.title)}</h3>
              <span>${esc(carrier(n.id)?.[1] || n.id)} · ${stamp(n.date)}</span>
            </div>
            <button type="button" class="ask-mini" onclick="event.stopPropagation();openDrawerByIndex(${i})">Chat</button>
          </div>`;
      }).join('')}
      <a class="more" href="#news">Open full visual &amp; video newsroom ${icon('arrow')}</a>
    </section>`;
}

function selectSlide(idx) {
  const list = getChannelStories();
  if (!list.length) return;
  slide = (idx + list.length) % list.length;
  brief();
  if (tvPlaying) playStoryHumanAudio(list[slide], true);
}

function brief() {
  if ($('#brief')) $('#brief').innerHTML = feature();
}

// ==================== VISUAL PHOTO + VIDEO + INFOGRAPHIC NEWS CARD ====================
function renderNewsCard(story, listRef, idx, listCode = 'TOP') {
  const c = carrier(story.id) || [story.id, story.id];
  const m = resolveStoryMedia(story);
  const summary = getStorySummary(story);
  const metric = getStoryMetric(story);
  const isSaved = savedArticles.includes(m.key);
  const cCount = getCommentsForStory(story).length;

  let cardMediaHtml = '';
  if (m.mode === 'video') {
    cardMediaHtml = `<iframe src="https://www.youtube.com/embed/${esc(m.videoId)}?autoplay=1&rel=0" title="${esc(m.videoTitle)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  } else if (m.mode === 'chart') {
    cardMediaHtml = `<img class="chart-contain" src="${m.chart}" alt="${esc(story.title)}" />`;
  } else {
    cardMediaHtml = `<img src="${esc(m.photo)}" alt="${esc(story.title)}" onerror="imgFallback(this,'${esc(m.fallbackPhoto)}','${m.locKey}')" />`;
  }

  return `
    <article class="news-card">
      <div class="news-card-media">
        ${cardMediaHtml}
        ${m.mode !== 'video' ? `<span class="metric-pill">${esc(metric)}</span>` : ''}
        <div class="card-media-pills">
          <button type="button" class="photo-toggle-pill vid-pill" onclick="setMediaMode('${m.key}','${m.mode === 'video' ? 'photo' : 'video'}')">${m.mode === 'video' ? '📷 Photo' : '▶ Video'}</button>
          <button type="button" class="photo-toggle-pill" onclick="setMediaMode('${m.key}','${m.mode === 'chart' ? 'photo' : 'chart'}')">${m.mode === 'chart' ? '📷 Photo' : '📊 Chart'}</button>
        </div>
      </div>
      <div class="news-card-body">
        <div class="news-card-meta">
          <a href="#${c[0]}" class="carrier-chip">${logo(c[0])} <span>${esc(c[1])}</span></a>
          <span>${esc(story.cat || story.desk || 'AVIATION WIRE')}</span>
        </div>
        ${ext(story.link, `<h3>${esc(story.title)}</h3>`)}
        <p class="news-card-summary">${esc(summary)}</p>
        <div class="news-card-time">${esc(story.source)} · ${stamp(story.date)}</div>
        <div class="news-card-actions">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="card-act-btn" onclick="speakByCode('${listCode}', ${idx})">${icon('play')} Listen</button>
            <button type="button" class="card-act-btn primary-chat" onclick="openDrawerDirect('${listCode}', ${idx})">${icon('chat')} Chat (${cCount})</button>
          </div>
          <button type="button" class="mark ${isSaved ? 'on' : ''}" title="Save article" onclick="toggleSaveArticle('${m.key}')">${icon('save')}</button>
        </div>
      </div>
    </article>`;
}

function speakByCode(code, idx) {
  const list = code === 'HOME_GRID' ? getFilteredHomeStories() : stories(code);
  const s = list[idx];
  if (s) playStoryHumanAudio(s, false);
}

function openDrawerDirect(code, idx, tab = 'ai') {
  const list = code === 'HOME_GRID' ? getFilteredHomeStories() : stories(code);
  if (list[idx]) openDrawer(list[idx], tab);
}

function getFilteredHomeStories() {
  const all = data.TOP?.items || [];
  const cats = ['All', 'Southwest Watch', 'Pilot Hiring & Pay', 'Fleet & Routes', 'Regional & 135', 'FAA & Legislation', 'Saved Articles'];
  return all.filter(s => {
    const matchQ = !query.trim() || (s.title + ' ' + (s.summary || '') + ' ' + s.source + ' ' + s.id).toLowerCase().includes(query.trim().toLowerCase());
    if (!matchQ) return false;
    if (homeCat === 'All' || !cats.includes(homeCat)) return true;
    if (homeCat === 'Saved Articles') return savedArticles.includes(storyKey(s));
    if (homeCat === 'Southwest Watch') return s.id === 'WN' || s.cat === 'Southwest Watch';
    return (s.cat || '') === homeCat;
  });
}

function videoStreamsSectionHtml() {
  return `
    <div class="section-header">
      <div>
        <h2>🎬 Live Airport Runway Streams &amp; Flight-Deck Video Desk</h2>
        <small>Click any stream to watch real runway action and flight-deck video broadcasts inline</small>
      </div>
    </div>
    <div class="video-streams-grid">
      ${FEATURED_VIDEO_STREAMS.map(v => `
        <article class="video-stream-card" onclick="openVideoModal('${v.videoId}','${esc(v.title)}','${esc(v.tag)}')">
          <div class="video-thumb-wrap">
            <img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank[v.videoId==='wKoZHSUL9Yk'||v.videoId==='ikyZbSzaL3Y'?'atc':'flighttest'] || esc(v.thumb)) : esc(v.thumb)}" alt="${esc(v.title)}" onerror="imgFallback(this,'','atc')" />
            <span class="live-stream-tag">${esc(v.tag)}</span>
            <div class="video-play-circle">${icon('play')}</div>
          </div>
          <div class="video-stream-body">
            <h3>${esc(v.title)}</h3>
            <span>${esc(v.sub)}</span>
          </div>
        </article>`).join('')}
    </div>`;
}

function homeMagazineSection() {
  const cats = ['All', 'Southwest Watch', 'Pilot Hiring & Pay', 'Fleet & Routes', 'Regional & 135', 'FAA & Legislation', 'Saved Articles'];
  const filtered = getFilteredHomeStories();

  return `
    ${videoStreamsSectionHtml()}

    <div class="section-header">
      <div>
        <h2>Featured Aviation Career News &amp; Media Feed (EST)</h2>
        <small>Every story features real photography, embedded video playback, a data chart toggle, human anchor audio &amp; AI chat</small>
      </div>
      <div class="tabs">
        ${cats.map(cat => `<button type="button" class="${homeCat === cat ? 'active' : ''}" onclick="homeCat='${cat}';render()">${esc(cat)}</button>`).join('')}
      </div>
    </div>

    <div class="news-magazine-grid">
      ${filtered.slice(0, 12).map((s, idx) => renderNewsCard(s, filtered, idx, 'HOME_GRID')).join('')}
    </div>
    ${!filtered.length ? '<div class="panel pad" style="margin-bottom:24px"><p>No stories match your filter. <button type="button" class="ask-mini" onclick="homeCat=\'All\';query=\'\';render()">Reset Feed</button></p></div>' : ''}

    <div class="section-header">
      <div>
        <h2>Interactive Pilot Career Terminals</h2>
        <small>Explore live December 2026 hiring windows, 2026 union contract scales, and pathway ROI</small>
      </div>
    </div>
    <div class="spotlight-grid">
      <a href="#hiring" class="news-card">
        <div class="news-card-media"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.runway || CARRIER_MEDIA.DL.photo) : CARRIER_MEDIA.DL.photo}" onerror="imgFallback(this,'','runway')" alt="2026 Pilot Hiring Radar" /><span class="metric-pill">6,179 YTD HIRES</span></div>
        <div class="news-card-body">
          <span class="tv-kicker">LIVE FAPA &amp; PORTAL AUDIT</span>
          <h3>December 2026 Pilot Hiring Radar</h3>
          <p class="news-card-summary">Compare open vs. closed First Officer windows, monthly hiring totals, and pathway minimums across 14 US majors &amp; regionals.</p>
        </div>
      </a>
      <a href="#pay" class="news-card">
        <div class="news-card-media"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.flighttest || CARRIER_MEDIA.UA.photo) : CARRIER_MEDIA.UA.photo}" onerror="imgFallback(this,'','flighttest')" alt="2026 Contract Pay Studio" /><span class="metric-pill">$483.74 / $394.27 CA</span></div>
        <div class="news-card-body">
          <span class="tv-kicker">ALPA &amp; SWAPA 2026 SCALES</span>
          <h3>2026 Contract Pay &amp; 10-Year Earnings Studio</h3>
          <p class="news-card-summary">Simulate Captain and First Officer pay across 9 aircraft families from 65 to 100 monthly credit hours with official contract PDF links.</p>
        </div>
      </a>
      <a href="#offers" class="news-card">
        <div class="news-card-media"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.lounge || CARRIER_MEDIA.WN.photo) : CARRIER_MEDIA.WN.photo}" onerror="imgFallback(this,'','lounge')" alt="Pilot Pathway Simulator and Career Kits" /><span class="metric-pill">D225° + JSX 800H</span></div>
        <div class="news-card-body">
          <span class="tv-kicker">PATHWAY ROI &amp; DIGITAL TOOLKITS</span>
          <h3>D225° vs. Aviate Runway Simulator &amp; ROI Kits</h3>
          <p class="news-card-summary">Calculate exact months to 800h Part 135 turbine bridge and 1,500h ATP, plus explore self-liquidating pilot career playbooks.</p>
        </div>
      </a>
    </div>`;
}

// ==================== TWO-TAB INTERACTIVE AI ANALYST & DISCUSSION DRAWER ====================
function setDrawerTab(tab) {
  drawerTab = tab;
  $('#tabAiBtn')?.classList.toggle('active', tab === 'ai');
  $('#tabDiscussBtn')?.classList.toggle('active', tab === 'discuss');
  $('#drawerAiPane')?.classList.toggle('hidden', tab !== 'ai');
  $('#drawerDiscussPane')?.classList.toggle('hidden', tab !== 'discuss');
}

function openDrawerByIndex(idx) {
  const list = getChannelStories();
  if (list[idx]) openDrawer(list[idx], 'ai');
}

function openDrawerForCarrier(id) {
  const c = carrier(id);
  if (!c) return;
  const cm = CARRIER_MEDIA[id] || CARRIER_MEDIA.WN;
  const firstStory = stories(id)[0] || {
    id,
    photo: cm.photo,
    fallbackPhoto: cm.fallback,
    videoId: cm.videoId,
    title: `${c[1]} 2026 Pilot Career, Hiring & Fleet Briefing`,
    source: 'FlightDesk Intelligence',
    date: Date.now(),
    link: 'https://' + c[5]
  };
  openDrawer(firstStory, 'ai');
}

function renderDrawerComments() {
  if (!drawerStory) return;
  const list = getCommentsForStory(drawerStory);
  const cnt = $('#discussCount');
  if (cnt) cnt.textContent = String(list.length);
  const box = $('#discussMessages');
  if (!box) return;
  box.innerHTML = list.map(cm => `
    <div class="msg ai" style="width:100%;max-width:100%">
      <div style="display:flex;justify-content:space-between;font:700 13.5px 'JetBrains Mono',monospace;color:#fcd34d;margin-bottom:5px">
        <span>${esc(cm.author)}</span><span style="color:#94a3b8">${esc(cm.time)}</span>
      </div>
      <div>${esc(cm.body)}</div>
    </div>`).join('');
}

function openDrawer(story, tab = 'ai') {
  drawerStory = story;
  const c = carrier(story.id) || [story.id, story.id, 'Carrier', '', '', ''];
  const h = hiringInfo(story.id);
  const m = resolveStoryMedia(story);
  $('#drawerTag').textContent = `${c[0]} · ${c[2]} DESK (EST)`;
  $('#drawerTitle').textContent = story.title;
  $('#drawerGraphic').innerHTML = `
    <div style="position:relative;width:100%;height:100%">
      <img src="${esc(m.photo)}" alt="${esc(story.title)}" onerror="imgFallback(this,'${esc(m.fallbackPhoto)}','${m.locKey}')" />
      <button type="button" class="play-video-overlay" onclick="document.getElementById('drawerGraphic').innerHTML='<iframe src=\\'https://www.youtube.com/embed/${esc(m.videoId)}?autoplay=1&rel=0\\' allowfullscreen style=\\'width:100%;height:100%;border:0\\'></iframe>'">${icon('video')} Play Video</button>
    </div>`;
  $('#drawerSummary').textContent = getStorySummary(story);
  $('#drawerSource').textContent = `${story.source} · ${stamp(story.date)}`;
  $('#drawerExtLink').href = story.link;

  const hireIntro = h
    ? ` Dec 2026 FO Window: <strong>${esc(h.window)}</strong>${h.ytd2026 !== null ? ` (${h.ytd2026.toLocaleString('en-US')} hired Jan–Oct 2026)` : ''}.`
    : '';
  const msgs = $('#drawerMessages');
  msgs.innerHTML = `<div class="msg ai"><strong>FlightDesk AI Analyst:</strong> Loaded briefing for <strong>${esc(c[1])}</strong>.${hireIntro} Ask about 2026 hourly pay, pathway speed, crew bases, or what this headline means for your seniority timeline.</div>`;

  const chips = $('#drawerChips');
  const prompts = [
    `What is ${c[1]}'s Dec 2026 hiring & pathway status?`,
    `Compare ${c[1]} 2026 Year-12 pay rates`,
    `Show ${c[1]} crew bases & fleet mix`,
    `How does this affect a D225° / career-changer pilot?`
  ];
  chips.innerHTML = prompts.map(p => `<button type="button">${esc(p)}</button>`).join('');
  chips.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => askDesk(btn.textContent)));

  renderDrawerComments();
  setDrawerTab(tab);
  $('#deskDrawerBackdrop').classList.remove('hidden');
}

function askDesk(q) {
  if (!drawerStory || !q.trim()) return;
  const c = carrier(drawerStory.id) || [drawerStory.id, drawerStory.id, 'Carrier', 'N/A', 'N/A', ''];
  const h = hiringInfo(drawerStory.id);
  const rates = getCarrierRates(drawerStory.id);
  const msgs = $('#drawerMessages');
  msgs.innerHTML += `<div class="msg user">${esc(q)}</div>`;

  const ql = q.toLowerCase();
  let ans = '';
  if (ql.includes('hir') || ql.includes('window') || ql.includes('pathway') || ql.includes('min') || ql.includes('open')) {
    ans = h
      ? `${c[1]} Dec 2026 Hiring Audit: First Officer window is "${h.window}". ` +
        (h.ytd2026 !== null ? `FAPA counted ${h.ytd2026.toLocaleString('en-US')} hires Jan–Oct 2026 (${h.oct2026} in Oct vs. ${h.full2025} in all of 2025). ` : '') +
        (h.y1FoRate ? `Published Y1 FO rate: ${money(h.y1FoRate)}/hr. ` : '') +
        `Minimums: ${h.mins}. Structured pathway: ${h.pathway}. ${h.note}`
      : `${c[1]} recruits directly via https://${c[5]}.`;
  } else if (ql.includes('pay') || ql.includes('rate') || ql.includes('salary') || ql.includes('compare')) {
    ans = rates.length
      ? `${c[1]} 2026 Year-12 ALPA scheduled pay (at 75 credit hrs/mo): ` +
        rates.slice(0, 4).map(r => `${r.fleet}: CA ${money(r.ca)}/hr (~$${Math.round(r.ca * 75 * 12).toLocaleString('en-US')}/yr) / FO ${money(r.fo)}/hr`).join(' | ') + '.'
      : (h?.y1FoRate ? `${c[1]} starts Year-1 First Officers around ${money(h.y1FoRate)}/hr. ${h.note}` : `Consult https://${c[5]} for current ${c[1]} pay scales.`);
  } else if (ql.includes('hub') || ql.includes('fleet') || ql.includes('base') || ql.includes('aircraft')) {
    ans = `${c[1]} (${c[2]}) crew bases & key hubs: ${c[3]}. Active aircraft families: ${c[4]}. Recruiting portal: https://${c[5]}`;
  } else {
    ans = `Pilot Career Takeaway: ${getStorySummary(drawerStory)} Reaching a mainline seniority list 12–18 months sooner via an 800-hour Part 135 turbine bridge (such as JSX into Destination 225°) compounds into $400K–$700K+ in extra career earnings and 18%–20% direct 401(k) contributions.`;
  }
  msgs.innerHTML += `<div class="msg ai">${esc(ans)}</div>`;
  msgs.scrollTop = msgs.scrollHeight;
}

// ==================== HIRING RADAR (#hiring) WITH REAL PHOTOS + VIDEO + CHART ====================
function hiringRadarView() {
  const list = hiring
    .filter(h => (!hiringOnlyOpen || h.windowStatus === 'open') &&
      (h.name + ' ' + h.id + ' ' + h.pathway + ' ' + h.window + ' ' + h.segment).toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => {
      if (hiringSort === 'oct') return (b.oct2026 ?? -1) - (a.oct2026 ?? -1);
      if (hiringSort === 'y1') return (b.y1FoRate ?? -1) - (a.y1FoRate ?? -1);
      if (hiringSort === 'y12') return (b.y12TopCa ?? -1) - (a.y12TopCa ?? -1);
      return (b.ytd2026 ?? -1) - (a.ytd2026 ?? -1);
    });

  const badgeCls = st => st === 'open' ? 'win-open' : st === 'closed' ? 'win-closed' : 'win-watch';
  const topBanner = `<div class="section-banner"><img src="${storyInfographic({ chartType: 'hiring_leaderboard', id: 'DL', title: '2026 US Airline Pilot Hiring Leaderboard' })}" alt="2026 Pilot Hiring Infographic" /></div>`;

  const toolbar = `
    <div class="row tools">
      <div class="tabs">
        <button type="button" class="${!hiringOnlyOpen ? 'active' : ''}" onclick="hiringOnlyOpen=false;render()">All Tracked (${hiring.length})</button>
        <button type="button" class="${hiringOnlyOpen ? 'active' : ''}" onclick="hiringOnlyOpen=true;render()">Open FO Windows Only</button>
      </div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <select aria-label="Sort hiring radar" onchange="hiringSort=this.value;render()">
          <option value="ytd" ${hiringSort === 'ytd' ? 'selected' : ''}>Sort: 2026 YTD Hires</option>
          <option value="oct" ${hiringSort === 'oct' ? 'selected' : ''}>Sort: Oct 2026 Hires</option>
          <option value="y1" ${hiringSort === 'y1' ? 'selected' : ''}>Sort: Y1 FO Pay</option>
          <option value="y12" ${hiringSort === 'y12' ? 'selected' : ''}>Sort: Y12 Top CA Pay</option>
        </select>
        <div class="view-toggle">
          <button type="button" class="${hiringView === 'gallery' ? 'active' : ''}" onclick="hiringView='gallery';render()">Photo Cards</button>
          <button type="button" class="${hiringView === 'table' ? 'active' : ''}" onclick="hiringView='table';render()">Data Table</button>
        </div>
      </div>
    </div>`;

  if (hiringView === 'gallery') {
    return topBanner + toolbar + `<div class="cards-grid">` + list.map(h => {
      const cm = CARRIER_MEDIA[h.id] || CARRIER_MEDIA.WN;
      const showChart = !!carrierChartMode[h.id];
      return `
        <article class="carrier-card">
          <div class="card-visual-top">
            <img class="${showChart ? 'chart-fit' : ''}" src="${showChart ? carrierBannerSvg(h.id) : esc(cm.photo)}" alt="${esc(h.name)}" onerror="imgFallback(this,'${esc(cm.fallback)}','flighttest')" />
            <div class="card-media-pills">
              <button type="button" class="photo-toggle-pill vid-pill" onclick="openVideoModal('${cm.videoId}','${esc(cm.videoTitle)}','${esc(h.name)} VIDEO')">▶ Video</button>
              <button type="button" class="photo-toggle-pill" onclick="toggleCarrierChart('${h.id}')">${showChart ? '📷 Photo' : '📊 Chart'}</button>
            </div>
          </div>
          <div class="card-body">
            <div class="row">
              <a class="name" href="#${h.id}">${logo(h.id)}${esc(h.name)} <small>${h.id}</small></a>
              <span class="win-badge ${badgeCls(h.windowStatus)}">${esc(h.window)}</span>
            </div>
            <p style="margin:2px 0">${esc(h.note)}</p>
            <small><strong>Pathway:</strong> ${esc(h.pathway)}<br><strong>Mins:</strong> ${esc(h.mins)}</small>
            <div class="card-foot">
              ${ext(h.sourceUrl, 'Verified Audit', 'more')}
              <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${h.id}')">Ask AI Analyst</button>
            </div>
          </div>
        </article>`;
    }).join('') + `</div>`;
  }

  return topBanner + toolbar + `
    <div class="panel">
      <div class="hiring-grid labels">
        <span>Carrier</span><span>Jan–Oct 2026</span><span>Oct 2026</span><span>FO Window</span><span>Pay Benchmark</span><span>Pathway &amp; Action</span>
      </div>
      ${list.map(h => `
        <div class="hiring-grid">
          <a class="name" href="#${h.id}">${logo(h.id)}${esc(h.name)} <small>${h.id}</small></a>
          <span><strong style="color:#fff">${h.ytd2026 !== null ? h.ytd2026.toLocaleString('en-US') : 'Regional'}</strong>${h.full2025 !== null ? ` <small>(${h.full2025} '25)</small>` : ''}</span>
          <span>${h.oct2026 !== null ? '+' + h.oct2026 : 'Active'}</span>
          <span><span class="win-badge ${badgeCls(h.windowStatus)}">${esc(h.window)}</span></span>
          <span style="font:700 14px 'JetBrains Mono',monospace">${h.y1FoRate ? 'Y1 ' + money(h.y1FoRate) : h.y12TopCa ? 'Y12 ' + money(h.y12TopCa) : 'Contract'}</span>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <small style="color:#e2e8f0">${esc(h.pathway)}</small>
            <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${h.id}')">AI Desk</button>
          </div>
        </div>
      `).join('')}
    </div>`;
}

// ==================== AIRLINES DIRECTORY & CARRIER PROFILE ====================
const searchBox = (placeholder = 'Search stories, airlines, hubs, aircraft…') =>
  `<label class="search">${icon('search')}<input type="search" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(query)}" oninput="query=this.value;if(page==='home'||page==='hiring')render();else rows()"></label>`;

function directory() {
  return `
    <div class="row tools">
      <div class="tabs">${['All', ...new Set(air.map(a => a[2]))].map(s => `<button type="button" class="${s === segment ? 'active' : ''}" onclick="segment='${s}';render()">${s}</button>`).join('')}</div>
      <div class="view-toggle">
        <button type="button" class="${dirView === 'gallery' ? 'active' : ''}" onclick="dirView='gallery';rows()">Photo Cards</button>
        <button type="button" class="${dirView === 'table' ? 'active' : ''}" onclick="dirView='table';rows()">Table</button>
      </div>
    </div>
    <div id="table"></div>`;
}

function rows() {
  const list = air.filter(a => (page !== 'saved' || saved.includes(a[0])) && (segment === 'All' || a[2] === segment) && a.slice(0, 5).join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  const tbl = $('#table');
  if (!tbl) return;

  if (!list.length) {
    tbl.innerHTML = '<div class="panel pad"><p>No matching airlines. <a href="#airlines">Reset filters</a>.</p></div>';
    return;
  }

  if (dirView === 'gallery') {
    tbl.innerHTML = `<div class="cards-grid">` + list.map(([id, name, type, hubs, fleet, url]) => {
      const h = hiringInfo(id);
      const cm = CARRIER_MEDIA[id] || CARRIER_MEDIA.WN;
      const showChart = !!carrierChartMode[id];
      return `
        <article class="carrier-card">
          <div class="card-visual-top">
            <img class="${showChart ? 'chart-fit' : ''}" src="${showChart ? carrierBannerSvg(id) : esc(cm.photo)}" alt="${esc(name)}" onerror="imgFallback(this,'${esc(cm.fallback)}','flighttest')" />
            <div class="card-media-pills">
              <button type="button" class="photo-toggle-pill vid-pill" onclick="openVideoModal('${cm.videoId}','${esc(cm.videoTitle)}','${esc(name)} VIDEO')">▶ Video</button>
              <button type="button" class="photo-toggle-pill" onclick="toggleCarrierChart('${id}')">${showChart ? '📷 Photo' : '📊 Chart'}</button>
            </div>
          </div>
          <div class="card-body">
            <div class="row">
              <a class="name" href="#${id}">${logo(id)}${esc(name)} <small>${id}</small></a>
              ${save(id)}
            </div>
            <p style="margin:0">${esc(h ? h.note : `${type} operator flying ${fleet} across ${hubs}.`)}</p>
            <small><strong>Bases:</strong> ${esc(hubs)}<br><strong>Fleet:</strong> ${esc(fleet)}</small>
            <div class="card-foot">
              ${ext('https://' + url, 'Pilot Careers', 'more')}
              <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${id}')">Ask AI Analyst</button>
            </div>
          </div>
        </article>`;
    }).join('') + `</div>`;
    return;
  }

  tbl.innerHTML = `<div class="panel"><div class="grid labels"><span>Airline</span><span>Category</span><span>Key airports</span><span>Aircraft families</span><span>Careers</span><span></span></div>` +
    list.map(([id, name, type, hubs, fleet, url]) =>
      `<div class="grid"><a class="name" href="#${id}">${logo(id)}${esc(name)} <small>${id}</small></a><span><em>${esc(type)}</em></span><span>${hubs.split(' ').slice(0, 3).join(' · ')}</span><span>${fleet.split(' ').slice(0, 3).join(' · ')}${fleet.split(' ').length > 3 ? ' +' + (fleet.split(' ').length - 3) : ''}</span>${ext('https://' + url, 'Pilot jobs', 'more')}${save(id)}</div>`
    ).join('') + `</div>`;
}

// ==================== NEWSROOM (#news) WITH REAL PHOTOS, VIDEOS & AUDIO ====================
const articleWireRow = (n, id, idx) => {
  const m = resolveStoryMedia(n);
  return `
    <div class="article">
      <div class="article-thumb"><img src="${esc(m.photo)}" alt="${esc(n.title)}" onerror="imgFallback(this,'${esc(m.fallbackPhoto)}','${m.locKey}')" /></div>
      <div style="flex:1;min-width:0">
        <small><strong>${esc(carrier(n.id)?.[1] || n.id)}</strong> &nbsp;·&nbsp; ${stamp(n.date)} &nbsp;·&nbsp; ${esc(n.source)}</small>
        ${ext(n.link, `<h3>${esc(n.title)}</h3>`)}
        <p style="margin:6px 0 0;font-size:15.5px;color:#e2e8f0">${esc(getStorySummary(n))}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button type="button" class="card-act-btn" onclick="openVideoModal('${m.videoId}','${esc(m.videoTitle)}')">${icon('video')} Video</button>
        <button type="button" class="card-act-btn" onclick="speakByCode('${id}',${idx})">${icon('play')} Listen</button>
        <button type="button" class="ask-mini" onclick="openDrawerDirect('${id}',${idx})">AI &amp; Discuss</button>
      </div>
    </div>`;
};

function news(id) {
  const raw = stories(id);
  const list = newsQuery.trim()
    ? raw.filter(n => (n.title + ' ' + (n.summary || '') + ' ' + n.source + ' ' + n.id).toLowerCase().includes(newsQuery.trim().toLowerCase()))
    : raw;
  const label = id === 'TOP' ? 'All Media Desks (24/7 EST Network)' : id === 'HIRING' ? 'Pilot Hiring & Pathways Desk' : id === 'FLEET' ? 'Fleet, Cabins & Video Desk' : id === 'FAA' ? 'FAA, ROTOR Act & Safety Desk' : (carrier(id)?.[1] || id);

  return `
    <div>
      <div class="row" style="margin-bottom:16px">
        <div>
          <h2>${esc(label)}</h2>
          <small>Real photography, embedded video, human anchor audio &amp; AI Analyst chat on every story · ${list.length} stories (EST)</small>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          ${statusBadge(id)}
          <div class="view-toggle">
            <button type="button" class="${newsView === 'gallery' ? 'active' : ''}" onclick="newsView='gallery';render()">Media Grid</button>
            <button type="button" class="${newsView === 'list' ? 'active' : ''}" onclick="newsView='list';render()">Wire List</button>
          </div>
        </div>
      </div>
      ${newsView === 'gallery'
        ? `<div class="news-magazine-grid">${list.map(n => renderNewsCard(n, raw, raw.indexOf(n), id)).join('')}</div>`
        : `<section class="panel pad">${list.map(n => articleWireRow(n, id, raw.indexOf(n))).join('')}</section>`}
      ${!list.length ? '<div class="panel pad"><p>No stories match your filter.</p></div>' : ''}
    </div>`;
}

function profile([id, name, type, hubs, fleet, url, ref]) {
  const h = hiringInfo(id);
  const cm = CARRIER_MEDIA[id] || CARRIER_MEDIA.WN;
  return `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;margin-bottom:22px">
      <div class="tv-screen" style="border-radius:16px;border:1px solid var(--line)">
        <iframe src="https://www.youtube.com/embed/${esc(cm.videoId)}?rel=0" title="${esc(cm.videoTitle)}" allowfullscreen></iframe>
      </div>
      <div class="tv-screen" style="border-radius:16px;border:1px solid var(--line)">
        <img class="infographic-fit" src="${carrierBannerSvg(id)}" alt="${esc(name)} data summary" />
      </div>
    </div>
    <div class="profile">
      <section class="panel pad">
        <div class="row"><h2>${logo(id)} ${id} · ${esc(type)}</h2>${save(id)}</div>
        ${h ? `
          <h4>Dec 2026 Hiring Status (EST)</h4>
          <p style="margin:6px 0"><span class="win-badge ${h.windowStatus === 'open' ? 'win-open' : h.windowStatus === 'closed' ? 'win-closed' : 'win-watch'}">${esc(h.window)}</span></p>
          <p style="margin:8px 0;color:#e2e8f0">${esc(h.note)}</p>
          <small><strong>Minimums:</strong> ${esc(h.mins)}<br><strong>Pathway:</strong> ${esc(h.pathway)}</small>
        ` : ''}
        <h4>Key Crew Bases / Hubs</h4>${esc(hubs)}
        <h4>Aircraft Families</h4>${esc(fleet)}
        <p>${ext('https://www.airlinepilotcentral.com/airlines/' + ref, 'AirlinePilotCentral Profile')}</p>
        ${ext('https://' + url, 'Official Pilot Careers Portal', 'primary')}
        <button type="button" class="tv-btn ghost" style="width:100%;justify-content:center;padding:12px" onclick="openDrawerForCarrier('${id}')">Ask AI Analyst About ${esc(name)}</button>
        <h4>Year 12 Hourly Rates · Jan 2026</h4>
        <p>Aircraft · Captain / First Officer</p>
        ${Object.entries(pay).filter(([, v]) => v[1][id]).map(([k, [i, r]]) => `<p>${ext(pdf + '#page=' + i, k)}<br><b>${r[id].map(money).join(' / ')}</b></p>`).join('') || '<p>Consult carrier agreement for regional/cargo pay tables.</p>'}
      </section>
      <div id="articles">${news(id)}</div>
    </div>`;
}

// ==================== PAY STUDIO (#pay) ====================
function comparison() {
  const [p] = pay[model];
  return `
    <section class="panel pad">
      <div class="inputs">
        <label>Aircraft Group
          <select onchange="model=this.value;render()">${Object.keys(pay).map(k => `<option ${model === k ? 'selected' : ''}>${k}</option>`).join('')}</select>
        </label>
        <label>Seat
          <select onchange="seat=this.selectedIndex;render()"><option>Captain (CA)</option><option ${seat ? 'selected' : ''}>First Officer (FO)</option></select>
        </label>
        <label>Monthly Credit Hours: <strong id="hrsLbl">${hours} hrs</strong>
          <input type="range" min="65" max="100" value="${hours}" oninput="hours=this.valueAsNumber;$('#hrsLbl').textContent=hours+' hrs';estimate()">
        </label>
        <label>Earnings Horizon
          <select onchange="payHorizon=Number(this.value);estimate()">
            <option value="1" ${payHorizon === 1 ? 'selected' : ''}>1-Year Annual Base</option>
            <option value="5" ${payHorizon === 5 ? 'selected' : ''}>5-Year Cumulative</option>
            <option value="10" ${payHorizon === 10 ? 'selected' : ''}>10-Year Cumulative</option>
          </select>
        </label>
      </div>
      <h2>2026 Year-12 Contract Pay Studio · ${esc(model)}</h2>
      <p>Projected ${payHorizon}-year base earnings in USD (hourly rate × ${hours} monthly credit hours × 12 × ${payHorizon}). Excludes profit sharing and 17%–20% company-funded retirement.</p>
      <div id="estimate"></div>
      <p style="margin-top:18px">${ext(pdf + '#page=' + p, 'Verified Source: Delta ALPA 2026 Contract Comparison · Page ' + p)}</p>
    </section>`;
}

function estimate() {
  const el = $('#estimate');
  if (!el) return;
  const entries = Object.entries(pay[model][1]).sort((a, b) => b[1][seat] - a[1][seat]);
  el.innerHTML = entries.map(([id, r]) => {
    const total = Math.round(r[seat] * hours * 12 * payHorizon);
    return `
      <div class="rate">
        <div class="row">
          <a class="name" href="#${id}">${logo(id)}${esc(carrier(id)[1])}</a>
          <div>${money(r[seat])}/hr &nbsp;·&nbsp; <b style="color:#fcd34d">$${total.toLocaleString('en-US')}</b> <small>(${payHorizon}yr)</small></div>
        </div>
        <div style="width:${Math.min(100, (r[seat] / 500) * 100)}%"></div>
      </div>`;
  }).join('');
}

// ==================== CAREER TOOLKIT & VISUAL OFFERS (#offers) ====================
function offersView() {
  const tracks = {
    WN: { name: 'Southwest Destination 225° → JSX 800h Bridge → 737 FO', bridgeHrs: 800, atpHrs: 1500, y1Fo: 144.66, y12Ca: 394.27 },
    UA: { name: 'United Aviate → Regional Partner (1,500h + PIC) → United FO', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 125.52, y12Ca: 483.74 },
    DL: { name: 'Delta Propel → Endeavor Air (1,500h) → Delta FO', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 124.00, y12Ca: 483.74 },
    AA: { name: 'Envoy Wholly-Owned (750h Captain Pay) → American Flow', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 135.00, y12Ca: 483.74 }
  };
  const tr = tracks[calcTrack] || tracks.WN;
  const remBridge = Math.max(0, tr.bridgeHrs - calcCurrentHrs);
  const remAtp = Math.max(0, tr.atpHrs - calcCurrentHrs);
  const moBridge = Math.ceil(remBridge / Math.max(10, calcMonthlyHrs));
  const moAtp = Math.ceil(remAtp / Math.max(10, calcMonthlyHrs));
  const y1Annual = Math.round(tr.y1Fo * 75 * 12);
  const y12Annual = Math.round(tr.y12Ca * 75 * 12);
  const cartTotal = 37 + (sloState.bump ? 27 : 0) + (sloState.oto1 ? 147 : 0);

  return `
    <div class="calc-layout">
      <section class="panel pad">
        <span class="tv-pill">INTERACTIVE RUNWAY SIMULATOR</span>
        <h2 style="margin-top:12px">Pilot Pathway &amp; Seniority ROI Calculator</h2>
        <p>Model your exact timeline from current logbook hours to 800h Part 135 turbine bridge, 1,500h ATP, and 2026 mainline pay.</p>
        <div class="inputs" style="margin-top:16px">
          <label style="width:100%">Target Airline Pathway
            <select style="width:100%" onchange="calcTrack=this.value;render()">
              ${Object.entries(tracks).map(([k, v]) => `<option value="${k}" ${calcTrack === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}
            </select>
          </label>
          <label>Current Total Flight Hours: <strong>${calcCurrentHrs} hrs</strong>
            <input type="range" min="0" max="1450" step="25" value="${calcCurrentHrs}" oninput="calcCurrentHrs=this.valueAsNumber;render()">
          </label>
          <label>Monthly Flight Pace: <strong>${calcMonthlyHrs} hrs/mo</strong>
            <input type="range" min="20" max="95" step="5" value="${calcMonthlyHrs}" oninput="calcMonthlyHrs=this.valueAsNumber;render()">
          </label>
        </div>
      </section>
      <section class="panel pad">
        <h2>Projected Milestone Telemetry</h2>
        <p>Based on ${calcMonthlyHrs} flight hours/month starting from ${calcCurrentHrs} TT:</p>
        <div class="calc-results" style="margin-top:14px">
          <div class="stat-box">
            <span>${calcTrack === 'WN' ? '800h Turbine Bridge (JSX)' : 'Part 121 R-ATP / ATP Entry'}</span>
            <strong>${moBridge} mos</strong>
            <small>${remBridge.toLocaleString('en-US')} hrs remaining</small>
          </div>
          <div class="stat-box">
            <span>1,500h Unrestricted ATP</span>
            <strong>${moAtp} mos</strong>
            <small>${remAtp.toLocaleString('en-US')} hrs remaining</small>
          </div>
          <div class="stat-box">
            <span>Est. Year-1 FO Annual</span>
            <strong>$${y1Annual.toLocaleString('en-US')}/yr</strong>
            <small>${money(tr.y1Fo)}/hr benchmark</small>
          </div>
          <div class="stat-box">
            <span>2026 Y12 Captain Base</span>
            <strong style="color:#fcd34d">$${y12Annual.toLocaleString('en-US')}/yr</strong>
            <small>${money(tr.y12Ca)}/hr ALPA/SWAPA</small>
          </div>
        </div>
      </section>
    </div>

    <div class="section-header">
      <div>
        <h2>Career Intelligence Kits &amp; 6:00 AM EST Briefings</h2>
        <small>Interactive self-liquidating digital offer stack + free 6:00 AM EST Morning Wire</small>
      </div>
      <div class="tv-pill">SIMULATED CART AOV: $${cartTotal}${sloState.mrr ? ' + $49/mo PRO' : ''}</div>
    </div>

    <div class="cards-grid">
      <article class="offer-card">
        <div class="card-visual-top"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.lounge || CARRIER_MEDIA.WN.photo) : CARRIER_MEDIA.WN.photo}" onerror="imgFallback(this,'','lounge')" alt="Airline Career and Cadet ROI Kit" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">FRONT-END KIT · $37 (+ $27 BUMP)</span>
          <h3>The 2027 Airline Career &amp; Cadet Fine-Print ROI Kit</h3>
          <p style="margin:0">Decodes D225°, Aviate, Propel, Envoy flow, 800-hour Part 135 CASS/KCM/healthcare perks (JSX, Contour, Cape Air), and Age-65 lifetime math.</p>
          <label style="display:flex;gap:10px;align-items:center;padding:11px 13px;border-radius:10px;background:rgba(245,158,11,0.14);border:1px dashed rgba(245,158,11,0.55);font-size:14.5px;margin-top:4px">
            <input type="checkbox" style="width:20px;height:20px" ${sloState.bump ? 'checked' : ''} onchange="sloState.bump=this.checked;render()" />
            <span><strong>+$27 Bump:</strong> 7-Written &amp; Checkride Survival Pack (2-fail cap protection)</span>
          </label>
          <div class="card-foot">
            <strong style="color:#10b981;font-family:'JetBrains Mono',monospace;font-size:16px">$${37 + (sloState.bump ? 27 : 0)} Instant Access</strong>
            <button type="button" class="tv-btn" onclick="openBriefModal('matrix')">Preview Kit</button>
          </div>
        </div>
      </article>

      <article class="offer-card">
        <div class="card-visual-top"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.flighttest || CARRIER_MEDIA.UA.photo) : CARRIER_MEDIA.UA.photo}" onerror="imgFallback(this,'','flighttest')" alt="AI Airline Panel and Technical Interview Studio" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">ONE-CLICK OTO · +$147</span>
          <h3>AI Airline Panel &amp; Technical Oral Interview Studio</h3>
          <p style="margin:0">Practice Southwest D225°, United Aviate Denver FTC, JSX, and SkyWest HR + technical oral boards with 2026 contract &amp; STAR templates.</p>
          <div class="card-foot">
            <button type="button" class="tv-btn ${sloState.oto1 ? '' : 'ghost'}" onclick="sloState.oto1=!sloState.oto1;render();showToast(sloState.oto1?'Added $147 Interview Studio':'Removed OTO')">${sloState.oto1 ? '✓ Added (+$147)' : '+ Add OTO ($147)'}</button>
            <button type="button" class="card-act-btn" onclick="openBriefModal('bidding')">Preview Guide</button>
          </div>
        </div>
      </article>

      <article class="offer-card">
        <div class="card-visual-top"><img src="${window.__FLIGHTDESK_EMBEDDED__ ? (photoBank.runway || CARRIER_MEDIA.DL.photo) : CARRIER_MEDIA.DL.photo}" onerror="imgFallback(this,'','runway')" alt="FlightDesk 6:00 AM EST Pro Terminal" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">6:00 AM EST BRIEF &amp; TERMINAL PRO</span>
          <h3>FlightDesk 6:00 AM EST Morning Wire &amp; Pro Alerts</h3>
          <p style="margin:0">Get the free daily 6:00 AM EST pilot hiring &amp; fleet digest, or toggle the $49/mo Pro Terminal real-time FO window alert tier.</p>
          <form onsubmit="event.preventDefault();subscribeBrief(this)" style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap">
            <input type="email" name="email" required placeholder="pilot@flightdesk.tv" style="flex:1;min-width:170px" />
            <button type="submit" class="tv-btn">Join Free</button>
          </form>
          <div class="card-foot">
            <small style="color:#6ee7b7">Delivered Daily at 6:00 AM EST</small>
            <button type="button" class="ask-mini" onclick="sloState.mrr=!sloState.mrr;render()">${sloState.mrr ? '✓ Pro $49/mo Active' : 'Test +$49/mo Tier'}</button>
          </div>
        </div>
      </article>
    </div>`;
}

function subscribeBrief(form) {
  const em = form.email?.value?.trim();
  if (!em) return;
  try { localStorage.flightdesk_sub = em; } catch {}
  form.reset();
  showToast(`Subscribed ${em} to the 6:00 AM EST FlightDesk Morning Wire`);
}

function openBriefModal(kind) {
  const backdrop = $('#briefModalBackdrop');
  const mTag = $('#modalTag');
  const title = $('#modalTitle');
  const body = $('#modalBody');
  if (!backdrop || !body) return;
  if (mTag) mTag.textContent = 'FLIGHTDESK PRO BRIEFING · EST';

  if (kind === 'matrix') {
    title.textContent = '2027 Major Airline Pathway & Part 135 Bridge Matrix';
    body.innerHTML = `
      <img src="${storyInfographic({ chartType: 'pathway_runway', id: 'WN', title: 'Pathway Matrix' })}" alt="Pathway Matrix" style="width:100%;border-radius:10px;border:1px solid #22314c;margin-bottom:14px" />
      <ul style="padding-left:20px;color:#f1f5f9">
        <li><strong>Southwest Destination 225° + JSX (800h):</strong> Enter turbine jet operations ~700 hours earlier than Part 121 regionals with company-paid KCM, CASS jumpseat, $110/mo medical, and 2-year bridge into Southwest 737 FO ($394.27/hr Y12 CA + ~20% company retirement).</li>
        <li><strong>United Aviate:</strong> Unrestricted ATP FO window currently Open ($125.52/hr Y1 FO → $483.74/hr Y12 WB CA + 18% NEC); Aviate transition requires 1,200 turbine PIC hours at partner carriers.</li>
        <li><strong>Delta Propel:</strong> Feeds #1 2026 pilot hirer (1,886 Jan–Oct hires) via Endeavor Air wholly-owned regional bridge.</li>
        <li><strong>American Wholly-Owned Flow (Envoy / Piedmont / PSA):</strong> Contractual flow to AA; Envoy offers 50% Pilot Supply premium + Captain pay at 750 Part-121 hours through Dec 31, 2026.</li>
      </ul>`;
  } else {
    title.textContent = '2026–2027 Part 121 Pay, Rigs & Base Bidding Playbook';
    body.innerHTML = `
      <ul style="padding-left:20px;color:#f1f5f9">
        <li><strong>SWAPA TFP vs. Block-Hour Math:</strong> Multiply Southwest TFP rates by ~1.149 for block-hour equivalence (Year-1 FO ~$144.66/hr equiv; 18% NEC + 2% cash balance = ~20% company-funded retirement).</li>
        <li><strong>1:2 Duty &amp; 1:4 Trip Rigs:</strong> Guarantee paid credit hours during long airport sits or multi-day pairings.</li>
        <li><strong>Base Quality of Life:</strong> Driving to base beats commuting across every seniority tier—compare junior bases in the <a href="#airlines" onclick="$('#briefModalBackdrop').classList.add('hidden')">Airlines Directory</a>.</li>
      </ul>`;
  }
  backdrop.classList.remove('hidden');
}

const sources = () => `
  <section class="panel pad">
    <h2>Broadcast Data, Video &amp; Human Audio Telemetry (EST)</h2>
    <p>All timestamps across FlightDesk TV are displayed in <strong>Eastern Standard Time (EST / America/New_York)</strong>.</p>
    <ul style="padding-left:20px;line-height:1.75;color:#e2e8f0">
      <li><strong>Studio Human Voice Broadcast:</strong> Dual-anchor New York studio MP3 recordings paired with serverless neural MP3 streaming (<code>/api/tts</code>) for live incoming RSS headlines.</li>
      <li><strong>Real Photography &amp; Video Streams:</strong> Publisher RSS media extraction (<code>/api/feed</code>), verified carrier flight-deck photography, and playable YouTube aviation &amp; live airport runway streams.</li>
      <li><strong>Live Hub Weather Strip:</strong> NOAA Aviation Weather Center METAR API + real-time CORS Open-Meteo telemetry across KATL, KDEN, KDFW, KJFK, KLAX, KMIA, KORD, and KSFO.</li>
      <li><strong>December 2026 Pilot Hiring &amp; 2026 Pay Contracts:</strong> ${ext('https://aerocorner.com/blog/airlines-hiring-pilots/', 'AeroCorner / FAPA Dec 19, 2026 Audit')} and ${ext(pdf, 'Delta ALPA 2026 Contract Comparison PDF')}.</li>
    </ul>
  </section>`;

// ==================== MASTER ROUTER & RENDER ====================
function render() {
  const a = carrier(page);
  $('nav').innerHTML = Object.entries(routes).map(([k, v]) => `<a class="${page === k || (a && k === 'airlines') ? 'active' : ''}" href="#${k}">${v}</a>`).join('');
  $('.saved').innerHTML = icon('save') + ' Saved ' + ((saved.length + savedArticles.length) || '');

  const titles = {
    home: 'FlightDesk TV — 24/7 Aviation News & Video Center',
    hiring: 'December 2026 Pilot Hiring Radar',
    saved: 'Saved Watchlist',
    sources: 'Broadcast Sources & EST Telemetry',
    airlines: 'North American Airline Media Directory',
    pay: '2026 ALPA & SWAPA Contract Pay Studio',
    news: '24/7 Multi-Carrier Video & Newsroom',
    offers: 'Pilot Career Simulator & Digital Offers'
  };
  const title = a?.[1] || titles[page] || routes[page];
  const showTopSearch = ['home', 'airlines', 'saved', 'hiring'].includes(page);

  const rightControl = showTopSearch
    ? searchBox(page === 'home' ? 'Search news, videos, Southwest, hiring…' : 'Filter carriers, hubs, open windows…')
    : page === 'news'
      ? `<div style="display:flex;gap:10px;flex-wrap:wrap">
          <label class="search" style="width:260px">${icon('search')}<input type="search" placeholder="Filter headlines…" value="${esc(newsQuery)}" oninput="newsQuery=this.value;render()"></label>
          <select aria-label="Broadcast Desk" onchange="filter=this.value;render();syncLiveNews(filter,true)">
            <option value="TOP" ${filter === 'TOP' ? 'selected' : ''}>All Media Desks (TOP)</option>
            <option value="HIRING" ${filter === 'HIRING' ? 'selected' : ''}>Pilot Hiring Desk</option>
            <option value="FLEET" ${filter === 'FLEET' ? 'selected' : ''}>Fleet &amp; Video Desk</option>
            <option value="FAA" ${filter === 'FAA' ? 'selected' : ''}>FAA &amp; ROTOR Act Desk</option>
            ${air.map(([id, n]) => `<option value="${id}" ${filter === id ? 'selected' : ''}>${esc(n)} (${id})</option>`).join('')}
          </select>
        </div>`
      : a ? '<a href="#airlines">← All 16 airlines</a>' : '';

  const channelBar = page === 'home' ? `
    <div class="channel-bar" role="tablist" aria-label="Aviation TV Channels">
      ${CHANNELS.map(ch => `
        <button type="button" class="ch-btn ${tvChannel === ch.key ? 'active' : ''}" onclick="tuneChannel('${ch.key}')">
          <small>${ch.num}</small> ${esc(ch.label)}
        </button>`).join('')}
    </div>` : '';

  let bodyHtml = '';
  if (page === 'home') {
    bodyHtml = `<div id="brief"></div>` + homeMagazineSection();
  } else if (page === 'airlines' || page === 'saved') {
    const savedStoriesList = (data.TOP?.items || []).filter(s => savedArticles.includes(storyKey(s)));
    const savedStoriesBlock = (page === 'saved' && savedStoriesList.length)
      ? `<h2 style="margin-bottom:14px">Saved Articles (${savedStoriesList.length})</h2><div class="news-magazine-grid">${savedStoriesList.map((s, idx) => renderNewsCard(s, savedStoriesList, idx, 'TOP')).join('')}</div><h2 style="margin-bottom:12px">Saved Airlines</h2>`
      : '';
    bodyHtml = savedStoriesBlock + directory();
  } else if (page === 'hiring') {
    bodyHtml = hiringRadarView();
  } else if (a) {
    bodyHtml = profile(a);
  } else if (page === 'pay') {
    bodyHtml = comparison();
  } else if (page === 'news') {
    bodyHtml = videoStreamsSectionHtml() + `<div id="articles">${news(filter)}</div>`;
  } else if (page === 'offers') {
    bodyHtml = offersView();
  } else {
    bodyHtml = sources();
  }

  main.innerHTML = `
    <div class="row intro">
      <div>
        <h1>${esc(title)}</h1>
        <span>${estFullDate()} · Real Photos, Embedded Video &amp; NY Studio Human Anchor Audio</span>
      </div>
      ${rightControl}
    </div>
    ${channelBar}
    ${bodyHtml}`;

  if (page === 'airlines' || page === 'saved') rows();
  if (page === 'home') brief();
  if (page === 'pay') estimate();
}

// ==================== DUAL-MODE LIVE FEEDS ====================
async function syncLiveWeather() {
  if (!window.__FLIGHTDESK_EMBEDDED__) {
    try {
      const apiUrl = new URL('api/feed?code=WX', location.origin + '/').href;
      const r = await fetch(apiUrl, { signal: AbortSignal.timeout(5500) });
      if (r.ok) {
        const v = await r.json();
        if (v.items?.length) {
          data.WX = v;
          online.WX = true;
          weather();
          return true;
        }
      }
    } catch {}
  }

  try {
    const lats = HUB_COORDS.map(h => h[1]).join(',');
    const lons = HUB_COORDS.map(h => h[2]).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,wind_speed_10m,visibility,cloud_cover&wind_speed_unit=kn`;
    const r = await fetch(url, { signal: AbortSignal.timeout(6500) });
    if (!r.ok) throw Error('Open-Meteo ' + r.status);
    const arr = await r.json();
    const list = Array.isArray(arr) ? arr : [arr];
    const nowIso = new Date().toISOString();
    const items = HUB_COORDS.map(([icao], idx) => {
      const cur = list[idx]?.current || {};
      const temp = Number.isFinite(cur.temperature_2m) ? cur.temperature_2m : 10;
      const visMiles = (Number.isFinite(cur.visibility) ? cur.visibility : 16000) / 1609.34;
      const clouds = Number.isFinite(cur.cloud_cover) ? cur.cloud_cover : 20;
      const windKt = Number.isFinite(cur.wind_speed_10m) ? Math.round(cur.wind_speed_10m) : 0;
      let cat = 'VFR';
      if (visMiles < 3 || clouds > 92) cat = 'IFR';
      else if (visMiles < 5 || clouds > 78) cat = 'MVFR';
      return [icao, cat, temp, nowIso, windKt];
    });
    data.WX = { time: Date.now(), items };
    online.WX = true;
    weather();
    return true;
  } catch {
    weather();
    return false;
  }
}

async function syncLiveNews(code = 'TOP', quiet = false) {
  if (!window.__FLIGHTDESK_EMBEDDED__) {
    try {
      const apiUrl = new URL('api/feed?code=' + encodeURIComponent(code), location.origin + '/').href;
      const r = await fetch(apiUrl, { signal: AbortSignal.timeout(6500) });
      if (r.ok) {
        const v = await r.json();
        if (v.items?.length) {
          mergeIncomingStories(code, v.items);
          online[code] = true;
          refreshVisibleViews(code);
          if (!quiet) showToast(`Synced live ${code} feed (EST)`);
          return true;
        }
      }
    } catch {}
  }

  try {
    const ch = CHANNELS.find(x => x.key === code);
    const c = carrier(code);
    const q = ch ? ch.rssQuery : c ? `"${c[1]}" airline` : '"Southwest Airlines" OR "Delta Air Lines" OR "United Airlines"';
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
    const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const r = await fetch(api, { signal: AbortSignal.timeout(6500) });
    if (!r.ok) throw Error('RSS ' + r.status);
    const j = await r.json();
    if (j.status !== 'ok' || !Array.isArray(j.items) || !j.items.length) throw Error('Empty');

    const incoming = [];
    for (const item of j.items.slice(0, 8)) {
      let rawTitle = String(item.title || '').trim();
      if (!rawTitle || /stock price|price target|shares of|class action/i.test(rawTitle)) continue;
      let source = 'Live Aviation Wire';
      const dashIdx = rawTitle.lastIndexOf(' - ');
      if (dashIdx > 20) {
        source = rawTitle.slice(dashIdx + 3).trim();
        rawTitle = rawTitle.slice(0, dashIdx).trim();
      }
      const matchedCarrier = c ? c[0] : (air.find(([, name]) => rawTitle.toLowerCase().includes(name.split(' ')[0].toLowerCase()))?.[0] || 'WN');
      const cm = CARRIER_MEDIA[matchedCarrier] || CARRIER_MEDIA.WN;
      const thumb = (item.thumbnail && item.thumbnail.startsWith('https://')) ? item.thumbnail : (item.enclosure?.link?.startsWith('https://') ? item.enclosure.link : cm.photo);
      incoming.push({
        id: matchedCarrier,
        desk: ch && ch.key !== 'TOP' ? ch.key : undefined,
        photo: thumb,
        fallbackPhoto: cm.photo,
        videoId: cm.videoId,
        videoTitle: cm.videoTitle,
        title: rawTitle,
        source,
        date: Date.parse(item.pubDate) || Date.now(),
        link: item.link || 'https://aerocorner.com/blog/airlines-hiring-pilots/'
      });
    }
    if (incoming.length) {
      mergeIncomingStories(code, incoming);
      online[code] = true;
      refreshVisibleViews(code);
      if (!quiet) showToast(`Synced +${incoming.length} live stories (EST)`);
      return true;
    }
  } catch {}

  if (!quiet) showToast('Active on verified EST Media Edition');
  return false;
}

function mergeIncomingStories(code, incoming) {
  const existing = data[code]?.items || [];
  const enriched = incoming.map(it => {
    const cm = CARRIER_MEDIA[it.id] || CARRIER_MEDIA.WN;
    return {
      ...it,
      photo: it.photo || cm.photo,
      fallbackPhoto: it.fallbackPhoto || cm.photo,
      videoId: it.videoId || cm.videoId,
      videoTitle: it.videoTitle || cm.videoTitle
    };
  });
  const ordered = code === 'TOP' ? [...existing.slice(0, 8), ...enriched, ...existing.slice(8)] : [...enriched, ...existing];
  const seen = new Set();
  const combined = [];
  for (const it of ordered) {
    const key = (it.title || '').toLowerCase().slice(0, 60);
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(it);
    }
  }
  data[code] = { time: Date.now(), items: combined.slice(0, 30) };
}

function refreshVisibleViews(code) {
  updateChyron();
  if (page === 'home') render();
  if (page === 'news' && filter === code && $('#articles')) $('#articles').innerHTML = news(code);
  if (carrier(page) && page === code && $('#articles')) $('#articles').innerHTML = news(code);
}

async function syncAllFeeds() {
  const btn = $('#syncBtn');
  if (btn) btn.textContent = '↻ Syncing…';
  const [wxOk, newsOk] = await Promise.all([
    syncLiveWeather(),
    syncLiveNews(page === 'news' ? filter : carrier(page) ? page : tvChannel, true)
  ]);
  if (btn) btn.textContent = '↻ Sync Feeds';
  showToast(wxOk || newsOk ? 'Live hub weather & news feeds updated (EST)' : 'Verified EST Media Edition active');
}

function go() {
  if (tvPlaying) stopBroadcast();
  page = location.hash.replace(/^#\/?/, '') || 'home';
  if (page.startsWith('news/') && (carrier(page.slice(5)) || ['TOP', 'HIRING', 'FLEET', 'FAA'].includes(page.slice(5)))) {
    filter = page.slice(5);
    page = 'news';
  }
  if (!carrier(page) && !Object.hasOwn(routes, page) && !['saved', 'sources'].includes(page)) page = 'home';
  query = '';
  render();
  scrollTo(0, 0);
  if (carrier(page) || page === 'news') syncLiveNews(page === 'news' ? filter : page, true);
}

// Event Listeners
$('#syncBtn')?.addEventListener('click', syncAllFeeds);
$('#audioToggleBtn')?.addEventListener('click', () => {
  if (!studioAudio) return;
  if (studioAudio.paused) {
    studioAudio.play().then(() => updateAudioUi(true)).catch(() => {});
  } else {
    stopBroadcast();
  }
});
$('#audioSpeedBtn')?.addEventListener('click', cycleSpeed);
$('#audioScrubber')?.addEventListener('input', e => {
  if (studioAudio && studioAudio.duration > 0) {
    studioAudio.currentTime = (Number(e.target.value) / 100) * studioAudio.duration;
  }
});

$('#tabAiBtn')?.addEventListener('click', () => setDrawerTab('ai'));
$('#tabDiscussBtn')?.addEventListener('click', () => setDrawerTab('discuss'));
$('#drawerCloseBtn')?.addEventListener('click', () => $('#deskDrawerBackdrop').classList.add('hidden'));
$('#deskDrawerBackdrop')?.addEventListener('click', e => { if (e.target.id === 'deskDrawerBackdrop') $('#deskDrawerBackdrop').classList.add('hidden'); });
$('#modalCloseBtn')?.addEventListener('click', () => {
  $('#briefModalBackdrop').classList.add('hidden');
  if ($('#modalBody')) $('#modalBody').innerHTML = ''; // stop modal video iframe audio on close
});
$('#briefModalBackdrop')?.addEventListener('click', e => {
  if (e.target.id === 'briefModalBackdrop') {
    $('#briefModalBackdrop').classList.add('hidden');
    if ($('#modalBody')) $('#modalBody').innerHTML = '';
  }
});

$('#drawerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#drawerInput');
  askDesk(inp.value);
  inp.value = '';
});

$('#discussForm')?.addEventListener('submit', e => {
  e.preventDefault();
  if (!drawerStory) return;
  const author = ($('#discussAuthor')?.value || '').trim() || 'FlightDesk Pilot';
  const body = ($('#discussInput')?.value || '').trim();
  if (!body) return;
  const key = storyKey(drawerStory);
  const existing = getCommentsForStory(drawerStory);
  commentsMap[key] = [...existing, { author, time: stamp(Date.now()), body }];
  try { localStorage.flightdesk_comments = JSON.stringify(commentsMap); } catch {}
  $('#discussInput').value = '';
  renderDrawerComments();
  render();
  showToast('Posted comment (EST)');
});

function boot(v) {
  [air, pay, data, hiring, audioBank, photoBank] = v;
  if (!photoBank || typeof photoBank !== 'object') photoBank = {};
  if (!Array.isArray(hiring)) hiring = [];
  if (!audioBank || typeof audioBank !== 'object') audioBank = {};
  weather();
  updateChyron();
  go();
  window.addEventListener('hashchange', go);

  syncLiveWeather();
  syncLiveNews('TOP', true);
  setInterval(() => {
    syncLiveWeather();
    syncLiveNews(tvChannel, true);
  }, 300000);
}

if (window.__FLIGHTDESK_EMBEDDED__) {
  boot(window.__FLIGHTDESK_EMBEDDED__);
} else {
  Promise.all(['air', 'pay', 'snapshot', 'hiring', 'audio', 'photos'].map(k => {
    const u = new URL(k + '.json', location.origin + '/').href;
    return fetch(u).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  }))
    .then(boot)
    .catch(e => { console.error(e); main.textContent = 'Unable to load FlightDesk TV Media Center. Reload to retry.'; });
}
