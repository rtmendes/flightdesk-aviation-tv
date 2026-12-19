const $ = s => document.querySelector(s);
const main = $('main');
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
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'
};
const icon = k => '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + shapes[k] + '"/></svg>';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const svgUri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.trim());
const pdf = 'https://dal.alpa.org/Portals/1/ThemePluginPro/uploads/2025/9/2/DALContractComparison-2026.pdf';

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
  { key: 'TOP', num: 'CH 1', label: 'Top Visual Desk', rssQuery: '"Southwest Airlines" OR "Delta Air Lines" OR "United Airlines" aviation' },
  { key: 'WN', num: 'CH 2', label: 'Southwest Watch', rssQuery: '"Southwest Airlines" pilot OR "737 MAX" OR lounge' },
  { key: 'HIRING', num: 'CH 3', label: 'Pilot Hiring & Pay', rssQuery: '"airline pilot hiring" OR "First Officer" airline 2026' },
  { key: 'FLEET', num: 'CH 4', label: 'Fleet & Cabins', rssQuery: '"Boeing 737 MAX" OR "Airbus A321neo" airline delivery' },
  { key: 'FAA', num: 'CH 5', label: 'FAA & ROTOR Act', rssQuery: '"FAA" aviation safety OR "ROTOR Act"' }
];

let air = [], pay = {}, data = {}, hiring = [], online = {}, saved = [], savedArticles = [], commentsMap = {}, photoMode = {};
let page = 'home', tvChannel = 'TOP', homeCat = 'All', query = '', newsQuery = '', segment = 'All', slide = 0, filter = 'TOP';
let model = 'B-737-800', hours = 75, seat = 0, payHorizon = 1;
let dirView = 'gallery', newsView = 'gallery', hiringView = 'gallery', hiringOnlyOpen = false, hiringSort = 'ytd';
let calcCurrentHrs = 250, calcMonthlyHrs = 65, calcTrack = 'WN';
let sloState = { step: 1, bump: false, oto1: false, mrr: false };
let tvPlaying = false, speechRate = 1.04, autoCycleTimer = null, drawerStory = null, drawerTab = 'ai', toastTimer = null;

try { saved = JSON.parse(localStorage.flightdesk || '[]'); } catch {}
try { savedArticles = JSON.parse(localStorage.flightdesk_articles || '[]'); } catch {}
try { commentsMap = JSON.parse(localStorage.flightdesk_comments || '{}'); } catch {}

const carrier = id => air.find(a => a[0] === id);
const hiringInfo = id => hiring.find(h => h.id === id);
const money = n => '$' + Number(n).toFixed(2);
const stamp = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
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
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3400);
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

function toggleMediaMode(key) {
  photoMode[key] = !photoMode[key];
  render();
}

function tick() {
  const el = $('#clock');
  if (el) el.innerHTML = icon('clock') + new Date().toISOString().slice(11, 19) + 'Z';
}
tick();
setInterval(tick, 1000);

const routes = {
  home: 'Live TV & News',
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
  el.innerHTML = `<a href="#sources" class="${isLive ? 'wx-live' : 'wx-snap'}">${icon('weather')} ${isLive ? '● LIVE HUB WX' : 'DEC 19 WX'}</a>` +
    (data.WX?.items || []).map(([id, c, t, d, wind]) =>
      `<a target="_blank" rel="noopener noreferrer" title="${stamp(d)}${wind ? ' · Wind ' + wind + ' kt' : ''}" href="https://aviationweather.gov/data/metar/?ids=${id}">${id.slice(1)} <b class="${c}">${c}</b> ${Number.isFinite(t) ? Math.round(t) + '°C' : ''}</a>`
    ).join('');
}

function getCarrierRates(id) {
  return Object.entries(pay)
    .filter(([, v]) => v[1][id])
    .map(([k, [, r]]) => ({ fleet: k, ca: r[id][0], fo: r[id][1] }));
}

// ==================== BESPOKE CONTENT-SPECIFIC DATA INFOGRAPHICS ENGINE ====================
// Every article renders a unique chart/diagram tailored to its exact topic & numbers (never a generic plane or identical box)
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
        <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#071022"/><stop offset="100%" stop-color="#10203b"/></linearGradient></defs>
        <rect width="640" height="360" fill="url(#g1)"/>
        <text x="32" y="36" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">FAPA JAN–OCT 2026 PILOT HIRING LEADERBOARD</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">6,179 Major Pilots Hired YTD (+37% vs. FY 2025)</text>
        <g font-family="monospace" font-size="12" font-weight="700">
          <text x="32" y="106" fill="#f8fafc">1. DELTA (DL)</text>
          <rect x="172" y="90" width="298" height="24" rx="5" fill="#f59e0b"/><text x="480" y="107" fill="#fbbf24">1,886 (+264 Oct)</text>
          <text x="32" y="146" fill="#e2e8f0">2. AMERICAN (AA)</text>
          <rect x="172" y="130" width="243" height="24" rx="5" fill="#38bdf8"/><text x="425" y="147" fill="#7dd3fc">1,537 (+203 Oct)</text>
          <text x="32" y="186" fill="#e2e8f0">3. UNITED (UA)</text>
          <rect x="172" y="170" width="196" height="24" rx="5" fill="#0ea5e9"/><text x="378" y="187" fill="#6ee7b7">1,242 · FO OPEN</text>
          <text x="32" y="226" fill="#e2e8f0">4. SOUTHWEST (WN)</text>
          <rect x="172" y="210" width="152" height="24" rx="5" fill="#fbbf24"/><text x="334" y="227" fill="#fde68a">962 (~1,100 FY)</text>
          <text x="32" y="266" fill="#cbd5e1">5. FRONTIER (F9)</text>
          <rect x="172" y="250" width="58" height="24" rx="5" fill="#10b981"/><text x="240" y="267" fill="#6ee7b7">313 · FO OPEN</text>
        </g>
        <rect x="32" y="298" width="576" height="40" rx="8" fill="#072b22" stroke="#10b981" stroke-width="1.3"/>
        <text x="320" y="323" fill="#a7f3d0" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">BIG 3 + SOUTHWEST ACCOUNT FOR 91% OF 2026 MAJOR AIRLINE HIRES</text>
      </svg>`);
  }

  if (kind === 'max7_delivery') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081120"/>
        <text x="32" y="36" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">FLEET MILESTONE · LAUNCH CUSTOMER HANDOVER (DEC 15, 2026)</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">First Boeing 737 MAX 7 Delivered to Southwest</text>
        <rect x="32" y="88" width="182" height="118" rx="10" fill="#111d35" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="123" y="116" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">CABIN CAPACITY</text>
        <text x="123" y="156" fill="#ffffff" font-family="monospace" font-size="34" font-weight="800" text-anchor="middle">150</text>
        <text x="123" y="182" fill="#94a3b8" font-family="monospace" font-size="11" text-anchor="middle">SEATS (REPLACES -700)</text>

        <rect x="229" y="88" width="182" height="118" rx="10" fill="#111d35" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="320" y="116" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">REVENUE ENTRY</text>
        <text x="320" y="156" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800" text-anchor="middle">Q1 2027</text>
        <text x="320" y="182" fill="#6ee7b7" font-family="monospace" font-size="11" text-anchor="middle">AFTER 7-YR CERT WAIT</text>

        <rect x="426" y="88" width="182" height="118" rx="10" fill="#111d35" stroke="#10b981" stroke-width="1.5"/>
        <text x="517" y="116" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">2026 SWAPA Y12 CA</text>
        <text x="517" y="156" fill="#ffffff" font-family="monospace" font-size="27" font-weight="800" text-anchor="middle">$394.27</text>
        <text x="517" y="182" fill="#fbbf24" font-family="monospace" font-size="11" text-anchor="middle">/HR · 20% RETIRE NEC</text>

        <rect x="32" y="226" width="576" height="54" rx="9" fill="#0d182c" stroke="#263757"/>
        <text x="50" y="249" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="700">PILOT HIRING &amp; RETIREMENT TAILWIND</text>
        <text x="50" y="269" fill="#f8fafc" font-family="monospace" font-size="13" font-weight="800">~1,100 Hires in 2026 → Matching 2027 Cadence · 50% Retire in 10 Yrs</text>

        <rect x="32" y="296" width="576" height="38" rx="8" fill="#231a07" stroke="#f59e0b"/>
        <text x="320" y="320" fill="#fde68a" font-family="monospace" font-size="12.5" font-weight="800" text-anchor="middle">D225° TAKEAWAY: UNLOCKS THIN SHORT-HAUL &amp; HIGH-ALTITUDE BASES (DEN/MDW/DAL)</text>
      </svg>`);
  }

  if (kind === 'cabin_coastliner') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#071122"/>
        <text x="32" y="36" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">TRANSCON FLEET DEPLOYMENT · LAUNCHES JAN 7, 2027</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">United A321neo 'Coastliner' 161-Seat Cabin Spec</text>
        <text x="32" y="102" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="700">PROPORTIONAL CABIN DECK LAYOUT (161 TOTAL SEATS + STARLINK WI-FI)</text>
        <rect x="32" y="114" width="135" height="62" rx="8" fill="#1d4ed8"/>
        <text x="99" y="142" fill="#ffffff" font-family="monospace" font-size="18" font-weight="800" text-anchor="middle">20 SEATS</text>
        <text x="99" y="162" fill="#bfdbfe" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">POLARIS LIE-FLAT</text>

        <rect x="175" y="114" width="105" height="62" rx="8" fill="#7c3aed"/>
        <text x="227" y="142" fill="#ffffff" font-family="monospace" font-size="18" font-weight="800" text-anchor="middle">12 SEATS</text>
        <text x="227" y="162" fill="#ddd6fe" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">PREMIUM PLUS</text>

        <rect x="288" y="114" width="320" height="62" rx="8" fill="#0ea5e9"/>
        <text x="448" y="142" fill="#050912" font-family="monospace" font-size="19" font-weight="800" text-anchor="middle">129 ECONOMY SEATS</text>
        <text x="448" y="162" fill="#082f49" font-family="monospace" font-size="11" font-weight="800" text-anchor="middle">SEATBACK SCREENS + STARLINK</text>

        <rect x="32" y="198" width="280" height="84" rx="10" fill="#101c33" stroke="#38bdf8"/>
        <text x="50" y="224" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700">INITIAL COASTLINER FLEET</text>
        <text x="50" y="254" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800">7 AIRCRAFT</text>
        <text x="50" y="272" fill="#94a3b8" font-family="monospace" font-size="10.5">AT START OF 2027 · TRANSCON HUBS</text>

        <rect x="328" y="198" width="280" height="84" rx="10" fill="#101c33" stroke="#f59e0b"/>
        <text x="346" y="224" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700">2026 UPA A321NEO Y12 PAY</text>
        <text x="346" y="254" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800">$388.27/hr CA</text>
        <text x="346" y="272" fill="#6ee7b7" font-family="monospace" font-size="10.5">FO: $265.19/hr · FO WINDOW OPEN</text>

        <rect x="32" y="298" width="576" height="38" rx="8" fill="#0b253c" stroke="#38bdf8"/>
        <text x="320" y="321" fill="#bae6fd" font-family="monospace" font-size="12" font-weight="800" text-anchor="middle">NEW-HIRE IMPACT: EXPANDS EWR / LAX / SFO NARROWBODY BIDDING &amp; UPGRADES</text>
      </svg>`);
  }

  if (kind === 'cabin_crj450') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081221"/>
        <text x="32" y="36" fill="#10b981" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">REGIONAL FLEET CONVERSION · DEBUTED DEC 18, 2026 (ORD–SBN)</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">SkyWest / United Express CRJ450 vs. CRJ200</text>
        <rect x="32" y="92" width="276" height="170" rx="11" fill="#151d2e" stroke="#475569"/>
        <text x="50" y="120" fill="#94a3b8" font-family="monospace" font-size="12" font-weight="800">LEGACY CRJ200</text>
        <text x="50" y="158" fill="#cbd5e1" font-family="monospace" font-size="30" font-weight="800">50 SEATS</text>
        <text x="50" y="184" fill="#94a3b8" font-family="sans-serif" font-size="12.5">• 0 First Class seats (all economy)</text>
        <text x="50" y="210" fill="#94a3b8" font-family="sans-serif" font-size="12.5">• Tight overhead rollerboard space</text>
        <text x="50" y="236" fill="#94a3b8" font-family="sans-serif" font-size="12.5">• Scope-limited aging cabin</text>

        <rect x="332" y="92" width="276" height="170" rx="11" fill="#0b2229" stroke="#10b981" stroke-width="1.8"/>
        <text x="350" y="120" fill="#6ee7b7" font-family="monospace" font-size="12" font-weight="800">NEW CRJ450 CONVERSION</text>
        <text x="350" y="158" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800">41 SEATS</text>
        <text x="350" y="184" fill="#e2e8f0" font-family="sans-serif" font-size="12.5" font-weight="600">✓ 7 First + 16 Econ Plus + 18 Econ</text>
        <text x="350" y="210" fill="#e2e8f0" font-family="sans-serif" font-size="12.5" font-weight="600">✓ Free Starlink Wi-Fi + Closet Bins</text>
        <text x="350" y="236" fill="#fbbf24" font-family="sans-serif" font-size="12.5" font-weight="700">✓ 50+ Aircraft Planned by 2028</text>

        <rect x="32" y="282" width="576" height="50" rx="8" fill="#101c33" stroke="#38bdf8"/>
        <text x="320" y="305" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">SKYWEST PILOT IMPACT: $92/HR Y1 FO · EXTENDS ORD REGIONAL JET FLYING</text>
        <text x="320" y="323" fill="#7dd3fc" font-family="monospace" font-size="11" text-anchor="middle">NEXT ROUTE: CHICAGO O'HARE – FORT WAYNE (FWA) + 2027 SPOKE EXPANSION</text>
      </svg>`);
  }

  if (kind === 'rotor_vote') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#080f1e"/>
        <text x="32" y="36" fill="#10b981" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">CONGRESSIONAL AVIATION SAFETY MANDATE · SENT TO WHITE HOUSE</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">ROTOR Act Passes House 413–9 With Portable ADS-B Path</text>

        <text x="32" y="99" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="700">U.S. HOUSE VOTE BREAKDOWN (97.9% BIPARTISAN APPROVAL + UNANIMOUS SENATE)</text>
        <rect x="32" y="110" width="554" height="34" rx="6" fill="#10b981"/>
        <rect x="590" y="110" width="18" height="34" rx="4" fill="#ef4444"/>
        <text x="309" y="132" fill="#04130e" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">413 YEAS (PASSED)</text>

        <rect x="32" y="164" width="182" height="114" rx="10" fill="#101a2e" stroke="#f59e0b"/>
        <text x="123" y="190" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">GA COST SAVINGS</text>
        <text x="123" y="226" fill="#ffffff" font-family="monospace" font-size="27" font-weight="800" text-anchor="middle">Up to $9K</text>
        <text x="123" y="252" fill="#cbd5e1" font-family="monospace" font-size="10" text-anchor="middle">PORTABLE ADS-B IN OK</text>

        <rect x="229" y="164" width="182" height="114" rx="10" fill="#101a2e" stroke="#38bdf8"/>
        <text x="320" y="190" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">FEE BAN PROTECTION</text>
        <text x="320" y="226" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800" text-anchor="middle">SEP 2029</text>
        <text x="320" y="252" fill="#cbd5e1" font-family="monospace" font-size="10" text-anchor="middle">NO ADS-B LANDING FEES</text>

        <rect x="426" y="164" width="182" height="114" rx="10" fill="#101a2e" stroke="#10b981"/>
        <text x="517" y="190" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">EQUIPAGE DEADLINE</text>
        <text x="517" y="226" fill="#ffffff" font-family="monospace" font-size="27" font-weight="800" text-anchor="middle">BY 2032</text>
        <text x="517" y="252" fill="#cbd5e1" font-family="monospace" font-size="10" text-anchor="middle">+ FAA-DOD OFFICE &amp; ACAS X</text>

        <rect x="32" y="296" width="576" height="38" rx="8" fill="#0d1c33" stroke="#334155"/>
        <text x="320" y="320" fill="#e2e8f0" font-family="monospace" font-size="12" font-weight="700" text-anchor="middle">PROTECTS TRAINING AIRCRAFT COSTS WHILE UPGRADING TERMINAL TRAFFIC AWARENESS</text>
      </svg>`);
  }

  if (kind === 'lounge_denver') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#09101f"/>
        <text x="32" y="36" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">SOUTHWEST ICON LOUNGE™ ROLLOUT · CHASE PREMIUM CARD NETWORK</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">Denver Concourse C (~70,000 Sq Ft) · Largest in Americas</text>

        <rect x="32" y="88" width="240" height="132" rx="11" fill="#1e170a" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="152" y="116" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="800" text-anchor="middle">DENVER FOOTPRINT</text>
        <text x="152" y="158" fill="#ffffff" font-family="monospace" font-size="32" font-weight="800" text-anchor="middle">~70,000</text>
        <text x="152" y="182" fill="#fde68a" font-family="monospace" font-size="11.5" font-weight="700" text-anchor="middle">SQ FT · #6 IN WORLD</text>
        <text x="152" y="203" fill="#94a3b8" font-family="monospace" font-size="10" text-anchor="middle">11+ LOUNGES PLANNED</text>

        <rect x="290" y="88" width="318" height="132" rx="11" fill="#101b31" stroke="#38bdf8"/>
        <text x="308" y="115" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="800">5-CITY STAGED OPENING SCHEDULE</text>
        <text x="308" y="143" fill="#6ee7b7" font-family="monospace" font-size="12.5" font-weight="700">• LATE 2027: Austin (AUS) &amp; Nashville (BNA)</text>
        <text x="308" y="170" fill="#e2e8f0" font-family="monospace" font-size="12.5" font-weight="700">• 2028: Baltimore (BWI) &amp; Honolulu (HNL)</text>
        <text x="308" y="197" fill="#fbbf24" font-family="monospace" font-size="12.5" font-weight="800">• 2029: Denver (DEN) Concourse C Mezzanine</text>

        <rect x="32" y="240" width="576" height="92" rx="10" fill="#0d172a" stroke="#263757"/>
        <text x="50" y="266" fill="#94a3b8" font-family="monospace" font-size="11" font-weight="700">WHY UP-MARKETING MATTERS FOR SOUTHWEST PILOTS</text>
        <text x="50" y="290" fill="#ffffff" font-family="sans-serif" font-size="13.5" font-weight="700">Assigned seating + Extra Legroom + Chase lounge card locks in high-yield</text>
        <text x="50" y="312" fill="#cbd5e1" font-family="sans-serif" font-size="13">business flyers at AUS, BNA, BWI &amp; DEN—fortifying major crew base stability.</text>
      </svg>`);
  }

  if (kind === 'pathway_runway') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#081020"/>
        <text x="32" y="36" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">RUNWAY COMPARISON · FAST-TRACK TO MAINLINE SENIORITY</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">Southwest D225° + JSX (800h) vs. Aviate (1,200 PIC)</text>

        <text x="32" y="102" fill="#fbbf24" font-family="sans-serif" font-size="12.5" font-weight="800">SOUTHWEST D225° (962 HIRES YTD · ~1,100 CADENCE IN 2027)</text>
        <rect x="32" y="112" width="76" height="34" rx="5" fill="#334155"/><text x="70" y="133" fill="#fff" font-family="monospace" font-size="10.5" text-anchor="middle">PART 141</text>
        <rect x="114" y="112" width="60" height="34" rx="5" fill="#475569"/><text x="144" y="133" fill="#fff" font-family="monospace" font-size="10.5" text-anchor="middle">CFI</text>
        <rect x="180" y="112" width="90" height="34" rx="5" fill="#0284c7"/><text x="225" y="133" fill="#fff" font-family="monospace" font-size="10.5" font-weight="800" text-anchor="middle">JSX 800H</text>
        <rect x="276" y="112" width="332" height="34" rx="5" fill="#f59e0b"/><text x="442" y="134" fill="#050912" font-family="monospace" font-size="12.5" font-weight="800" text-anchor="middle">SOUTHWEST 737 · $394.27 CA · 20% NEC</text>

        <text x="32" y="190" fill="#38bdf8" font-family="sans-serif" font-size="12.5" font-weight="800">UNITED AVIATE (1,200 TURBINE PIC REQUIRED AT PARTNER)</text>
        <rect x="32" y="200" width="76" height="34" rx="5" fill="#334155"/><text x="70" y="221" fill="#fff" font-family="monospace" font-size="10.5" text-anchor="middle">PART 141</text>
        <rect x="114" y="200" width="60" height="34" rx="5" fill="#475569"/><text x="144" y="221" fill="#fff" font-family="monospace" font-size="10.5" text-anchor="middle">CFI</text>
        <rect x="180" y="200" width="150" height="34" rx="5" fill="#0369a1"/><text x="255" y="221" fill="#fff" font-family="monospace" font-size="10.5" font-weight="800" text-anchor="middle">UAX 1,200 PIC</text>
        <rect x="336" y="200" width="272" height="34" rx="5" fill="#38bdf8"/><text x="472" y="222" fill="#050912" font-family="monospace" font-size="12.5" font-weight="800" text-anchor="middle">UNITED · $483.74 WB · 18% NEC</text>

        <rect x="32" y="270" width="576" height="58" rx="9" fill="#063e30" stroke="#10b981" stroke-width="1.5"/>
        <text x="320" y="296" fill="#a7f3d0" font-family="monospace" font-size="13.5" font-weight="800" text-anchor="middle">50% OF SOUTHWEST PILOTS RETIRE OVER THE NEXT DECADE</text>
        <text x="320" y="316" fill="#6ee7b7" font-family="monospace" font-size="11.5" text-anchor="middle">FASTER MAINLINE SENIORITY NUMBER = +$400K TO $700K+ CAREER ADVANTAGE</text>
      </svg>`);
  }

  if (kind === 'pay_staircase') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#07101f"/>
        <text x="32" y="36" fill="#38bdf8" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">2026 CONTRACT PAY STAIRCASE · FO APPLICATION OPEN</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">United 2026 UPA Scale: $125.52 → $483.74/hr + 18% NEC</text>

        <rect x="42" y="218" width="92" height="72" rx="6" fill="#1e3a8a"/><text x="88" y="208" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">$125.52</text><text x="88" y="308" fill="#cbd5e1" font-family="monospace" font-size="10.5" text-anchor="middle">Y1 FO</text>
        <rect x="154" y="188" width="92" height="102" rx="6" fill="#1d4ed8"/><text x="200" y="178" fill="#93c5fd" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">$192.22</text><text x="200" y="308" fill="#cbd5e1" font-family="monospace" font-size="10.5" text-anchor="middle">Y2 NB FO</text>
        <rect x="266" y="164" width="92" height="126" rx="6" fill="#0284c7"/><text x="312" y="154" fill="#7dd3fc" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">$239.41</text><text x="312" y="308" fill="#cbd5e1" font-family="monospace" font-size="10.5" text-anchor="middle">Y2 WB FO</text>
        <rect x="378" y="124" width="92" height="166" rx="6" fill="#0ea5e9"/><text x="424" y="114" fill="#38bdf8" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">$388.27</text><text x="424" y="308" fill="#cbd5e1" font-family="monospace" font-size="10.5" text-anchor="middle">Y12 NB CA</text>
        <rect x="490" y="92" width="106" height="198" rx="6" fill="#f59e0b"/><text x="543" y="82" fill="#fbbf24" font-family="monospace" font-size="14" font-weight="800" text-anchor="middle">$483.74</text><text x="543" y="308" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">Y12 WB CA</text>

        <text x="320" y="338" fill="#6ee7b7" font-family="monospace" font-size="11.5" font-weight="700" text-anchor="middle">1,242 HIRED JAN–OCT 2026 (~1,800 FY) · UNRESTRICTED ATP WINDOW OPEN</text>
      </svg>`);
  }

  if (kind === 'fare_bundles') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#08101e"/>
        <text x="32" y="36" fill="#f59e0b" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">CABIN MONETIZATION ARCHITECTURE · EFFECTIVE 2026</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">Southwest Assigned Seating &amp; 3-Tier Cabin Yield</text>

        <rect x="32" y="92" width="182" height="136" rx="10" fill="#1f1708" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="123" y="118" fill="#fbbf24" font-family="monospace" font-size="12" font-weight="800" text-anchor="middle">EXTRA LEGROOM</text>
        <text x="123" y="156" fill="#ffffff" font-family="monospace" font-size="27" font-size-adjust="0.5" font-weight="800" text-anchor="middle">+5 INCHES</text>
        <text x="123" y="182" fill="#fde68a" font-family="sans-serif" font-size="11.5" text-anchor="middle">Front &amp; Exit Rows</text>
        <text x="123" y="204" fill="#94a3b8" font-family="monospace" font-size="10.5" text-anchor="middle">GROUPS 1–2 + DRINKS</text>

        <rect x="229" y="92" width="182" height="136" rx="10" fill="#0e1c33" stroke="#38bdf8"/>
        <text x="320" y="118" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="800" text-anchor="middle">PREFERRED SEAT</text>
        <text x="320" y="156" fill="#ffffff" font-family="monospace" font-size="25" font-weight="800" text-anchor="middle">FORWARD</text>
        <text x="320" y="182" fill="#cbd5e1" font-family="sans-serif" font-size="11.5" text-anchor="middle">Standard Pitch · Fast Exit</text>
        <text x="320" y="204" fill="#94a3b8" font-family="monospace" font-size="10.5" text-anchor="middle">GROUPS 3–4 · A-LIST FREE</text>

        <rect x="426" y="92" width="182" height="136" rx="10" fill="#101828" stroke="#475569"/>
        <text x="517" y="118" fill="#cbd5e1" font-family="monospace" font-size="12" font-weight="800" text-anchor="middle">STANDARD / BASIC</text>
        <text x="517" y="156" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800" text-anchor="middle">$45 / $55</text>
        <text x="517" y="182" fill="#94a3b8" font-family="sans-serif" font-size="11.5" text-anchor="middle">1st / 2nd Checked Bag</text>
        <text x="517" y="204" fill="#6ee7b7" font-family="monospace" font-size="10.5" text-anchor="middle">CARDMEMBERS 1ST FREE</text>

        <rect x="32" y="250" width="576" height="80" rx="10" fill="#0d182c" stroke="#263757"/>
        <text x="320" y="278" fill="#ffffff" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">PAID SEAT UPGRADES: $4 TO $250/SEGMENT · 4 BUNDLES</text>
        <text x="320" y="304" fill="#7dd3fc" font-family="sans-serif" font-size="12.5" text-anchor="middle">Ancillary revenue expansion directly supports fleet renewal and 2027 pilot hiring.</text>
      </svg>`);
  }

  if (kind === 'regional_split') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#08101f"/>
        <text x="32" y="36" fill="#10b981" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">REGIONAL COMPENSATION &amp; FLOW SCORECARD · DEC 2026</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">Envoy Air (AA Flow) vs. Republic Airways (300+ E-Jets)</text>

        <rect x="32" y="88" width="280" height="238" rx="12" fill="#0e1c2f" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="50" y="118" fill="#7dd3fc" font-family="monospace" font-size="13" font-weight="800">ENVOY AIR (MQ · AA WHOLLY OWNED)</text>
        <text x="50" y="156" fill="#ffffff" font-family="monospace" font-size="27" font-weight="800">$90+ × 1.5x</text>
        <text x="50" y="178" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700">50% PILOT SUPPLY PREMIUM</text>
        <text x="50" y="210" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ Captain Pay at 750 Part-121 hrs</text>
        <text x="50" y="236" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ Direct Contractual Flow to AA</text>
        <text x="50" y="262" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ 1:2 Duty &amp; 1:4 Trip Rigs + 100% DH</text>
        <text x="50" y="294" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">BASES: DFW · ORD · MIA · PHX</text>

        <rect x="328" y="88" width="280" height="238" rx="12" fill="#131c2e" stroke="#f59e0b" stroke-width="1.6"/>
        <text x="346" y="118" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="800">REPUBLIC AIRWAYS (YX · E170/175)</text>
        <text x="346" y="156" fill="#ffffff" font-family="monospace" font-size="25" font-weight="800">$145–$224/hr</text>
        <text x="346" y="178" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">PUBLISHED PILOT PAY RANGE</text>
        <text x="346" y="210" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ 300+ E170/175s (World's Largest)</text>
        <text x="346" y="236" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ Flies for AA, Delta &amp; United</text>
        <text x="346" y="262" fill="#e2e8f0" font-family="sans-serif" font-size="12.5">✓ No Junior Manning · 8 Full Sims</text>
        <text x="346" y="294" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700">BASES: LGA · EWR · BOS · ORD · IND</text>
      </svg>`);
  }

  if (kind === 'pay_benchmark') {
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#071222"/>
        <text x="32" y="36" fill="#10b981" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">YEAR-1 FIRST OFFICER HOURLY BENCHMARK · DEC 2026</text>
        <text x="32" y="62" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">Alaska Tops Published Y1 FO Pay ($129.71) + 500-Jet Plan</text>

        <g font-family="monospace" font-weight="800">
          <rect x="64" y="114" width="84" height="162" rx="7" fill="#10b981"/>
          <text x="106" y="103" fill="#6ee7b7" font-size="13" text-anchor="middle">$129.71</text>
          <text x="106" y="296" fill="#ffffff" font-size="11.5" text-anchor="middle">ALASKA</text>

          <rect x="188" y="120" width="84" height="156" rx="7" fill="#38bdf8"/>
          <text x="230" y="109" fill="#7dd3fc" font-size="13" text-anchor="middle">$125.52</text>
          <text x="230" y="296" fill="#ffffff" font-size="11.5" text-anchor="middle">UNITED</text>

          <rect x="312" y="142" width="84" height="134" rx="7" fill="#f59e0b"/>
          <text x="354" y="131" fill="#fbbf24" font-size="13" text-anchor="middle">$107.28</text>
          <text x="354" y="296" fill="#ffffff" font-size="11.5" text-anchor="middle">ALLEGIANT</text>

          <rect x="436" y="146" width="84" height="130" rx="7" fill="#818cf8"/>
          <text x="478" y="135" fill="#c7d2fe" font-size="13" text-anchor="middle">$105.00</text>
          <text x="478" y="296" fill="#ffffff" font-size="11.5" text-anchor="middle">BREEZE</text>
        </g>
        <rect x="32" y="312" width="576" height="32" rx="6" fill="#0d1e36"/>
        <text x="320" y="332" fill="#bae6fd" font-family="monospace" font-size="11.5" font-weight="700" text-anchor="middle">ALASKA + HAWAIIAN COMBINED FLEET TARGET: 500+ AIRCRAFT BY 2030</text>
      </svg>`);
  }

  if (kind === 'lcc_expansion' || kind === 'cargo_rebound' || kind === 'canada_watch') {
    const isCargo = kind === 'cargo_rebound';
    const isCan = kind === 'canada_watch';
    const accent = isCan ? '#f87171' : isCargo ? '#f59e0b' : '#10b981';
    const tag = isCan ? 'CANADIAN SCHEDULE &amp; LABOR MONITOR · Q1 2027' : isCargo ? 'WIDEBODY CARGO CONTRACT REBOUND · 2026' : 'LOW-COST CARRIER OPEN WINDOWS &amp; INTL ROUTES';
    const head = isCan ? 'WestJet -4.5% Early-2027 Capacity · Air Canada Labor' : isCargo ? 'FedEx Resumes Hiring (+94 Pilots) After ~40% Pay Lift' : 'Frontier Opens FO &amp; Cadet Doors (313 Hires) + Medellín';
    const box1 = isCan ? ['WESTJET Q1 PLAN', '-4.5%', 'CAPACITY TRIM ON FUEL'] : isCargo ? ['JUNE 2026 CONTRACT', '+40%', 'HOURLY PAY INCREASE'] : ['FRONTIER 2026 YTD', '313 HIRES', 'VS. 246 IN ALL OF 2025'];
    const box2 = isCan ? ['FLEET &amp; BASES', 'YYC · YYZ', 'B737 &amp; B787 NETWORK'] : isCargo ? ['JUL–OCT RESTART', '94 PILOTS', 'VS. 0 HIRED IN 2025'] : ['FO &amp; UNIV WINDOWS', 'OPEN NOW', '$100/HR Y1 A320 FO'];
    const box3 = isCan ? ['AIR CANADA (AC)', 'LABOR WATCH', 'UNION CONTESTS LAW'] : isCargo ? ['ENTRY MECHANISM', 'PROFILE', '1,500 FW · 500 PIC'] : ['ALLEGIANT OCT SURGE', '+39 HIRES', '$107.28/HR NEW CONTRACT'];
    return svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
        <rect width="640" height="360" fill="#08101f"/>
        <text x="32" y="36" fill="${accent}" font-family="monospace" font-size="12" font-weight="800" letter-spacing="1.4">${tag}</text>
        <text x="32" y="63" fill="#ffffff" font-family="sans-serif" font-size="19.5" font-weight="800">${head}</text>
        <rect x="32" y="96" width="182" height="142" rx="10" fill="#101b30" stroke="${accent}" stroke-width="1.5"/>
        <text x="123" y="125" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box1[0]}</text>
        <text x="123" y="170" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">${box1[1]}</text>
        <text x="123" y="205" fill="${accent}" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box1[2]}</text>

        <rect x="229" y="96" width="182" height="142" rx="10" fill="#101b30" stroke="#38bdf8"/>
        <text x="320" y="125" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box2[0]}</text>
        <text x="320" y="170" fill="#ffffff" font-family="monospace" font-size="26" font-weight="800" text-anchor="middle">${box2[1]}</text>
        <text x="320" y="205" fill="#7dd3fc" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box2[2]}</text>

        <rect x="426" y="96" width="182" height="142" rx="10" fill="#101b30" stroke="#f59e0b"/>
        <text x="517" y="125" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box3[0]}</text>
        <text x="517" y="170" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800" text-anchor="middle">${box3[1]}</text>
        <text x="517" y="205" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${box3[2]}</text>

        <rect x="32" y="262" width="576" height="62" rx="9" fill="#0d1729" stroke="#263757"/>
        <text x="320" y="290" fill="#e2e8f0" font-family="sans-serif" font-size="13.5" font-weight="700" text-anchor="middle">${esc((story.title || '').slice(0, 74))}</text>
        <text x="320" y="311" fill="#94a3b8" font-family="monospace" font-size="11" text-anchor="middle">SOURCE: ${esc((story.source || 'LIVE WIRE').toUpperCase())} · ${esc(stamp(story.date))}</text>
      </svg>`);
  }

  // Dynamic Live-RSS Smart Infographic for any fresh live wire article
  const extractedNums = (story.title || '').match(/(\$?\d[\d,.]*%?|\b737\b|\bA32\d\b|\bB7\d\d\b|\bE175\b)/g) || [];
  const heroStat = extractedNums[0] || (topRate ? money(topRate.ca) + '/hr' : (h?.ytd2026 ? h.ytd2026 + ' Hires' : c[0]));
  const words = (story.title || '').split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > 44 && lines.length < 2) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur.length > 46 ? cur.slice(0, 44) + '…' : cur);

  const barRates = rates.length ? rates.slice(0, 3) : [{ fleet: c[4].split(' ')[0] || 'JET', ca: h?.y1FoRate || 125, fo: 92 }];
  const barsSvg = barRates.map((r, idx) => {
    const w = Math.max(60, Math.min(240, Math.round((r.ca / 500) * 240)));
    return `
      <text x="34" y="${228 + idx * 34}" fill="#cbd5e1" font-family="monospace" font-size="11" font-weight="700">${esc(r.fleet.slice(0, 14))}</text>
      <rect x="152" y="${214 + idx * 34}" width="${w}" height="19" rx="4" fill="${idx === 0 ? '#f59e0b' : '#38bdf8'}"/>
      <text x="${160 + w}" y="${228 + idx * 34}" fill="#ffffff" font-family="monospace" font-size="11" font-weight="800">${money(r.ca)}/hr</text>`;
  }).join('');

  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs><linearGradient id="gdyn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#070e1c"/><stop offset="100%" stop-color="#11213d"/></linearGradient></defs>
      <rect width="640" height="360" fill="url(#gdyn)"/>
      <rect x="34" y="22" width="58" height="25" rx="5" fill="#f59e0b"/>
      <text x="63" y="39" fill="#050912" font-family="monospace" font-size="12.5" font-weight="800" text-anchor="middle">${esc(c[0])}</text>
      <text x="104" y="39" fill="#f8fafc" font-family="sans-serif" font-size="14" font-weight="800">${esc(c[1].toUpperCase())} LIVE BRIEF</text>
      <text x="606" y="39" fill="#38bdf8" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="end">${esc(story.source.slice(0, 24))}</text>
      <line x1="34" y1="62" x2="606" y2="62" stroke="#1e293b"/>

      <text x="34" y="98" fill="#ffffff" font-family="sans-serif" font-size="19.5" font-weight="800">${esc(lines[0] || '')}</text>
      <text x="34" y="125" fill="#e2e8f0" font-family="sans-serif" font-size="19.5" font-weight="800">${esc(lines[1] || '')}</text>
      <text x="34" y="151" fill="#94a3b8" font-family="sans-serif" font-size="15.5" font-weight="700">${esc(lines[2] || '')}</text>

      <text x="34" y="196" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="800">2026 CONTRACT &amp; FLEET BENCHMARKS</text>
      ${barsSvg}

      <rect x="432" y="186" width="174" height="134" rx="11" fill="#0c172b" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="519" y="213" fill="#7dd3fc" font-family="monospace" font-size="10" font-weight="800" text-anchor="middle">KEY SIGNAL METRIC</text>
      <text x="519" y="252" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800" text-anchor="middle">${esc(String(heroStat).slice(0, 11))}</text>
      <text x="519" y="278" fill="#6ee7b7" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${esc((h?.window || c[2]).slice(0, 20))}</text>
      <text x="519" y="302" fill="#94a3b8" font-family="monospace" font-size="9.5" text-anchor="middle">HUBS: ${esc(c[3].split(' ').slice(0, 3).join('·'))}</text>
    </svg>`);
}

// Bespoke Carrier Card Visual Header Banner (for Airlines & Hiring Radar cards)
function carrierBannerSvg(id) {
  const c = carrier(id) || [id, id, 'Carrier', 'US Hubs', 'Fleet', ''];
  const h = hiringInfo(id);
  const rates = getCarrierRates(id);
  const top = rates.length ? rates.reduce((a, b) => (b.ca > a.ca ? b : a), rates[0]) : null;
  const hubs = c[3].split(' ').slice(0, 5);
  return svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 260">
      <defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#071021"/><stop offset="100%" stop-color="#132444"/></linearGradient></defs>
      <rect width="560" height="260" fill="url(#cb)"/>
      <rect x="24" y="20" width="54" height="24" rx="5" fill="#f59e0b"/>
      <text x="51" y="37" fill="#050912" font-family="monospace" font-size="12.5" font-weight="800" text-anchor="middle">${esc(c[0])}</text>
      <text x="88" y="37" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="800">${esc(c[1])}</text>
      <text x="536" y="37" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="800" text-anchor="end">${esc(h ? h.window.toUpperCase() : c[2].toUpperCase())}</text>

      <rect x="24" y="64" width="246" height="106" rx="10" fill="#0c172c" stroke="#263757"/>
      <text x="40" y="88" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">2026 HIRING TELEMETRY</text>
      <text x="40" y="124" fill="#ffffff" font-family="monospace" font-size="26" font-weight="800">${h && h.ytd2026 !== null ? h.ytd2026.toLocaleString('en-US') + ' YTD' : h?.y1FoRate ? money(h.y1FoRate) + '/hr' : esc(c[2])}</text>
      <text x="40" y="150" fill="#38bdf8" font-family="monospace" font-size="11" font-weight="700">${esc((h?.pathway || 'Direct Recruiting').slice(0, 29))}</text>

      <rect x="286" y="64" width="250" height="106" rx="10" fill="#0c172c" stroke="#f59e0b"/>
      <text x="302" y="88" fill="#fbbf24" font-family="monospace" font-size="10.5" font-weight="700">${top ? '2026 Y12 TOP CAPTAIN' : 'FLEET &amp; PAY SCALE'}</text>
      <text x="302" y="124" fill="#ffffff" font-family="monospace" font-size="26" font-weight="800">${top ? money(top.ca) + '/hr' : h?.y1FoRate ? money(h.y1FoRate) + ' Y1' : 'PART 121'}</text>
      <text x="302" y="150" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="700">${top ? 'FO: ' + money(top.fo) + '/hr · ' + esc(top.fleet.slice(0, 12)) : esc(c[4].slice(0, 26))}</text>

      <text x="24" y="198" fill="#94a3b8" font-family="monospace" font-size="10" font-weight="700">CREW BASES:</text>
      ${hubs.map((hb, i) => `<rect x="${108 + i * 68}" y="183" width="60" height="22" rx="4" fill="#162744" stroke="#38bdf8" stroke-width="0.8"/><text x="${138 + i * 68}" y="198" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="middle">${esc(hb)}</text>`).join('')}
      <text x="24" y="236" fill="#cbd5e1" font-family="monospace" font-size="10.5">FLEET: ${esc(c[4])}</text>
    </svg>`);
}

// Section Context Infographic Banners
const SECTION_BANNERS = {
  slo: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 210">
      <rect width="1100" height="210" fill="#070e1c"/>
      <text x="34" y="36" fill="#f59e0b" font-family="monospace" font-size="12.5" font-weight="800" letter-spacing="1.5">SELF-LIQUIDATING DIGITAL OFFER ARCHITECTURE · $0 NET CAC PILOT MEDIA FLYWHEEL</text>
      <rect x="34" y="58" width="215" height="118" rx="10" fill="#101c33" stroke="#38bdf8"/><text x="141" y="88" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">STEP 1 · FRONT-END</text><text x="141" y="124" fill="#10b981" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">$37</text><text x="141" y="152" fill="#e2e8f0" font-family="sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">Airline Career &amp; Cadet ROI Kit</text>
      <text x="266" y="124" fill="#f59e0b" font-family="monospace" font-size="22" font-weight="800">→</text>
      <rect x="296" y="58" width="215" height="118" rx="10" fill="#1c170d" stroke="#f59e0b"/><text x="403" y="88" fill="#fbbf24" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">STEP 2 · ORDER BUMP</text><text x="403" y="124" fill="#fbbf24" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">+$27</text><text x="403" y="152" fill="#e2e8f0" font-family="sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">Checkride &amp; Written Survival</text>
      <text x="528" y="124" fill="#f59e0b" font-family="monospace" font-size="22" font-weight="800">→</text>
      <rect x="558" y="58" width="215" height="118" rx="10" fill="#0d1e34" stroke="#38bdf8"/><text x="665" y="88" fill="#7dd3fc" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">STEP 3 · 1-CLICK OTO</text><text x="665" y="124" fill="#38bdf8" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">+$147</text><text x="665" y="152" fill="#e2e8f0" font-family="sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">AI Airline Interview Studio</text>
      <text x="790" y="124" fill="#10b981" font-family="monospace" font-size="22" font-weight="800">→</text>
      <rect x="820" y="58" width="246" height="118" rx="10" fill="#063e30" stroke="#10b981" stroke-width="1.6"/><text x="943" y="88" fill="#6ee7b7" font-family="monospace" font-size="11" font-weight="800" text-anchor="middle">STEP 4 · RECURRING MRR</text><text x="943" y="124" fill="#ffffff" font-family="monospace" font-size="28" font-weight="800" text-anchor="middle">$49/mo</text><text x="943" y="152" fill="#a7f3d0" font-family="sans-serif" font-size="12.5" font-weight="700" text-anchor="middle">FlightDesk Terminal Pro</text>
    </svg>`),
  pay: svgUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 200">
      <rect width="1100" height="200" fill="#070f1e"/>
      <text x="34" y="36" fill="#38bdf8" font-family="monospace" font-size="12.5" font-weight="800" letter-spacing="1.5">2026 ALPA &amp; SWAPA CONTRACT BENCHMARKS · VERIFIED SCHEDULED RATES + DIRECT 401(K) NEC</text>
      <rect x="34" y="56" width="325" height="116" rx="10" fill="#111d34" stroke="#f59e0b"/><text x="54" y="86" fill="#fbbf24" font-family="monospace" font-size="12" font-weight="800">SOUTHWEST B737-800 Y12 CA</text><text x="54" y="126" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800">$394.27/hr</text><text x="54" y="152" fill="#6ee7b7" font-family="monospace" font-size="11.5" font-weight="700">FO $275.99/hr · ~20% Co. Retirement</text>
      <rect x="386" y="56" width="325" height="116" rx="10" fill="#111d34" stroke="#38bdf8"/><text x="406" y="86" fill="#7dd3fc" font-family="monospace" font-size="12" font-weight="800">DL / UA / AA WIDEBODY Y12 CA</text><text x="406" y="126" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800">$483.74/hr</text><text x="406" y="152" fill="#cbd5e1" font-family="monospace" font-size="11.5" font-weight="700">FO $330.44/hr · 17%–18% Direct NEC</text>
      <rect x="738" y="56" width="328" height="116" rx="10" fill="#111d34" stroke="#10b981"/><text x="758" y="86" fill="#6ee7b7" font-family="monospace" font-size="12" font-weight="800">TOP PUBLISHED Y1 NEW-HIRE FO</text><text x="758" y="126" fill="#ffffff" font-family="monospace" font-size="30" font-weight="800">$129.71/hr</text><text x="758" y="152" fill="#fde68a" font-family="monospace" font-size="11.5" font-weight="700">Alaska · SWA ~$144.66 Equiv · UA $125.52</text>
    </svg>`)
};

function getStoryMedia(story) {
  const key = storyKey(story);
  const hasPhoto = Boolean(story.photo);
  const usePhoto = hasPhoto && photoMode[key];
  return {
    key,
    hasPhoto,
    usePhoto,
    src: usePhoto ? story.photo : storyInfographic(story),
    fallback: storyInfographic(story)
  };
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
  return `${story.id} · LIVE BROADCAST WIRE`;
}

function getCommentsForStory(story) {
  const key = storyKey(story);
  if (commentsMap[key]?.length) return commentsMap[key];
  const c = carrier(story.id);
  return [
    {
      author: 'Capt. Mercer (121 Check Airman)',
      time: '2h ago',
      body: `Key watch item on ${c ? c[1] : story.id}: aircraft deliveries and training center throughput remain the #1 leading indicator for Q1–Q2 2027 class dates.`
    },
    {
      author: 'D225_Pathway',
      time: '54m ago',
      body: 'Comparing seniority progression and base quality of life makes a huge difference over a 15-year career runway.'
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
    `<span class="chyron-item"><b>${esc(n.id)}</b>${esc(n.title)} <i>(${esc(n.source)})</i></span>`
  );
  const hireBits = hiring.filter(h => h.ytd2026).slice(0, 6).map(h =>
    `<span class="chyron-item"><b>${esc(h.id)} 2026 HIRES</b>${h.ytd2026.toLocaleString('en-US')} YTD · FO: ${esc(h.window)}</span>`
  );
  const payBits = Object.entries(pay['B-737-800']?.[1] || {}).map(([id, r]) =>
    `<span class="chyron-item"><b>${id} 737-800 Y12</b>CA ${money(r[0])}/hr · FO ${money(r[1])}/hr</span>`
  );
  const all = [...newsBits, ...hireBits, ...payBits];
  el.innerHTML = [...all, ...all].join('');
}

function cycleSpeed() {
  const speeds = [1.04, 1.18, 1.3];
  speechRate = speeds[(speeds.indexOf(speechRate) + 1) % speeds.length];
  const btn = $('#speedBtn');
  if (btn) btn.textContent = (speechRate === 1.04 ? '1.0x' : speechRate === 1.18 ? '1.15x' : '1.25x');
  if (tvPlaying) startBroadcast();
}

function stopBroadcast() {
  tvPlaying = false;
  clearInterval(autoCycleTimer);
  autoCycleTimer = null;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const eq = $('#tvEq');
  if (eq) eq.classList.add('paused');
  const img = $('#tvHeroImg');
  if (img) img.classList.remove('kenburns');
  const lbl = $('#tvPlayLbl');
  if (lbl) lbl.textContent = 'Play Newscast';
}

function buildAnchorScript(a) {
  return `${a.title}. ${getStorySummary(a)}`;
}

function speakSingleStory(title, summary) {
  stopBroadcast();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`${title}. ${summary}`);
    u.rate = speechRate;
    window.speechSynthesis.speak(u);
    showToast('Narrating story brief aloud…');
  } else {
    showToast('Audio narration unavailable in this browser');
  }
}

function startBroadcast() {
  const list = getChannelStories();
  if (!list.length) return;
  tvPlaying = true;
  $('#tvEq')?.classList.remove('paused');
  $('#tvHeroImg')?.classList.add('kenburns');
  const lbl = $('#tvPlayLbl');
  if (lbl) lbl.textContent = 'Pause TV';

  const a = list[(slide + list.length) % list.length];
  const spoken = buildAnchorScript(a);
  const cc = $('#ccText');
  if (cc) cc.textContent = spoken;

  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(spoken);
    u.rate = speechRate;
    u.onend = () => {
      if (!tvPlaying) return;
      slide = (slide + 1) % list.length;
      brief();
      startBroadcast();
    };
    window.speechSynthesis.speak(u);
  } else {
    clearInterval(autoCycleTimer);
    autoCycleTimer = setInterval(() => {
      slide = (slide + 1) % list.length;
      brief();
    }, 6500);
  }
}

function toggleBroadcast() {
  if (tvPlaying) stopBroadcast();
  else startBroadcast();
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
  ? '<span class="live">● LIVE RSS SYNCED</span>'
  : '<span class="snap-pill">● VERIFIED DEC 19 EDITION</span>';

// ==================== BROADCAST TV HERO + VISUAL THUMBNAIL RUNDOWN ====================
function feature() {
  const list = getChannelStories();
  if (!list.length) return '<section class="panel pad">No broadcast segments queued.</section>';
  slide = (slide + list.length) % list.length;
  const a = list[slide];
  const c = carrier(a.id) || [a.id, a.id];
  const chMeta = CHANNELS.find(x => x.key === tvChannel) || CHANNELS[0];
  const media = getStoryMedia(a);
  const speedLabel = speechRate === 1.04 ? '1.0x' : speechRate === 1.18 ? '1.15x' : '1.25x';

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
          <button type="button" id="speedBtn" class="speed-btn" onclick="cycleSpeed()" title="Anchor speed">${speedLabel}</button>
          <button type="button" class="tv-btn" onclick="toggleBroadcast()">${icon(tvPlaying ? 'pause' : 'play')} <span id="tvPlayLbl">${tvPlaying ? 'Pause TV' : 'Play Newscast'}</span></button>
          <button type="button" class="tv-btn ghost" onclick="openDrawerByIndex(${slide})">${icon('chat')} Chat &amp; Discuss</button>
        </div>
      </div>
      <div class="tv-screen">
        ${media.hasPhoto ? `
          <div class="media-mode-switch">
            <button type="button" class="${!media.usePhoto ? 'active' : ''}" onclick="toggleMediaMode('${media.key}')">Infographic</button>
            <button type="button" class="${media.usePhoto ? 'active' : ''}" onclick="toggleMediaMode('${media.key}')">News Photo</button>
          </div>` : ''}
        <img id="tvHeroImg" class="${media.usePhoto ? '' : 'infographic-fit'} ${tvPlaying ? 'kenburns' : ''}" src="${media.src}" alt="${esc(a.title)}" onerror="this.onerror=null;this.classList.add('infographic-fit');this.src='${media.fallback}'" />
      </div>
      <div class="cc-strip">
        <span class="cc-badge">ANCHOR BRIEF</span>
        <span id="ccText">${esc(getStorySummary(a))}</span>
      </div>
      <div class="tv-lower-third">
        <div class="tv-kicker">${esc(c[1])} &nbsp;/&nbsp; ${esc(a.cat || 'LIVE DESK')} &nbsp;·&nbsp; ${stamp(a.date)} &nbsp;·&nbsp; ${esc(a.source)}</div>
        ${ext(a.link, esc(a.title), 'headline')}
      </div>
      <div class="chapter-strip" aria-label="Broadcast Video Chapters">
        ${list.slice(0, 4).map((chStory, idx) => {
          const chImg = storyInfographic(chStory);
          return `
            <button type="button" class="chapter-card ${idx === slide ? 'active' : ''}" onclick="selectSlide(${idx})">
              <img src="${chImg}" alt="${esc(chStory.title)}" />
              <span>${esc(chStory.title)}</span>
            </button>`;
        }).join('')}
      </div>
    </section>

    <section class="panel wire">
      <div class="row"><h2>${icon('radio')} Visual Rundown · ${esc(chMeta.num)}</h2><small>${list.length} segments</small></div>
      ${list.map((n, i) => {
        const thumb = storyInfographic(n);
        return `
          <div class="rundown-item ${i === slide ? 'current' : ''}" onclick="selectSlide(${i})">
            <div class="rundown-thumb">
              <img src="${thumb}" alt="${esc(n.title)}" />
            </div>
            <div style="min-width:0">
              <h3>${esc(n.title)}</h3>
              <span>${esc(carrier(n.id)?.[1] || n.id)} · ${esc(n.source)}</span>
            </div>
            <button type="button" class="ask-mini" onclick="event.stopPropagation();openDrawerByIndex(${i})">Chat</button>
          </div>`;
      }).join('')}
      <a class="more" href="#news">Explore all visual newsroom stories ${icon('arrow')}</a>
    </section>`;
}

function selectSlide(idx) {
  const list = getChannelStories();
  if (!list.length) return;
  slide = (idx + list.length) % list.length;
  brief();
  if (tvPlaying) startBroadcast();
}

function brief() {
  if ($('#brief')) $('#brief').innerHTML = feature();
}

// ==================== VISUAL NEWS MAGAZINE CARD RENDERER (USED ON #HOME & #NEWS) ====================
function renderNewsCard(story, listRef, idx, listCode = 'TOP') {
  const c = carrier(story.id) || [story.id, story.id];
  const media = getStoryMedia(story);
  const summary = getStorySummary(story);
  const metric = getStoryMetric(story);
  const isSaved = savedArticles.includes(media.key);
  const cCount = getCommentsForStory(story).length;

  return `
    <article class="news-card">
      <div class="news-card-media">
        <img class="${media.usePhoto ? 'photo-cover' : ''}" src="${media.src}" alt="${esc(story.title)}" onerror="this.onerror=null;this.classList.remove('photo-cover');this.src='${media.fallback}'" />
        <span class="metric-pill">${esc(metric)}</span>
        ${media.hasPhoto ? `<button type="button" class="photo-toggle-pill" onclick="toggleMediaMode('${media.key}')">${media.usePhoto ? 'View Chart' : 'Real Photo'}</button>` : ''}
      </div>
      <div class="news-card-body">
        <div class="news-card-meta">
          <a href="#${c[0]}" class="carrier-chip">${logo(c[0])} <span>${esc(c[1])}</span></a>
          <span>${esc(story.cat || story.desk || 'AVIATION WIRE')}</span>
        </div>
        ${ext(story.link, `<h3>${esc(story.title)}</h3>`)}
        <p class="news-card-summary">${esc(summary)}</p>
        <small style="font:600 10.5px 'JetBrains Mono',monospace">${esc(story.source)} · ${stamp(story.date)}</small>
        <div class="news-card-actions">
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="card-act-btn primary-chat" onclick="openDrawerDirect('${listCode}', ${idx})">${icon('chat')} AI &amp; Discuss (${cCount})</button>
            <button type="button" class="card-act-btn" onclick="speakByCode('${listCode}', ${idx})">${icon('play')} Listen</button>
          </div>
          <button type="button" class="mark ${isSaved ? 'on' : ''}" title="Save article" onclick="toggleSaveArticle('${media.key}')">${icon('save')}</button>
        </div>
      </div>
    </article>`;
}

function speakByCode(code, idx) {
  const list = code === 'HOME_GRID' ? getFilteredHomeStories() : stories(code);
  const s = list[idx];
  if (s) speakSingleStory(s.title, getStorySummary(s));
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

function homeMagazineSection() {
  const cats = ['All', 'Southwest Watch', 'Pilot Hiring & Pay', 'Fleet & Routes', 'Regional & 135', 'FAA & Legislation', 'Saved Articles'];
  const filtered = getFilteredHomeStories();

  return `
    <div class="section-header">
      <div>
        <h2>Featured Visual Intelligence Feed</h2>
        <small>Every story includes a content-specific data infographic, plain-English career takeaway, audio narration &amp; AI Analyst chat</small>
      </div>
      <div class="tabs">
        ${cats.map(cat => `<button type="button" class="${homeCat === cat ? 'active' : ''}" onclick="homeCat='${cat}';render()">${esc(cat)}</button>`).join('')}
      </div>
    </div>

    <div class="news-magazine-grid">
      ${filtered.slice(0, 12).map((s, idx) => renderNewsCard(s, filtered, idx, 'HOME_GRID')).join('')}
    </div>
    ${!filtered.length ? '<div class="panel pad" style="margin-bottom:24px"><p>No visual stories match your current filter. <button type="button" class="ask-mini" onclick="homeCat=\'All\';query=\'\';render()">Reset Feed</button></p></div>' : ''}

    <div class="section-header">
      <div>
        <h2>Interactive Career Desks &amp; Visual Terminals</h2>
        <small>Deep-dive data tools for pilot hiring windows, 2026 union pay contracts, and pathway ROI</small>
      </div>
    </div>
    <div class="spotlight-grid">
      <a href="#hiring" class="news-card">
        <div class="news-card-media"><img src="${storyInfographic({ chartType: 'hiring_leaderboard', id: 'DL', title: 'Hiring Leaderboard' })}" alt="2026 Pilot Hiring Radar" /></div>
        <div class="news-card-body">
          <span class="tv-kicker">LIVE FAPA &amp; PORTAL AUDIT</span>
          <h3>December 2026 Pilot Hiring Radar (6,179 Hires)</h3>
          <p class="news-card-summary">Compare open vs. closed First Officer windows, monthly hiring velocity, and pathway minimums across 14 US majors &amp; regionals.</p>
        </div>
      </a>
      <a href="#pay" class="news-card">
        <div class="news-card-media"><img src="${storyInfographic({ chartType: 'pay_staircase', id: 'UA', title: '2026 Contract Pay Studio' })}" alt="2026 ALPA Contract Pay Studio" /></div>
        <div class="news-card-body">
          <span class="tv-kicker">ALPA &amp; SWAPA 2026 SCALES</span>
          <h3>2026 Contract Pay &amp; 10-Year Earnings Studio</h3>
          <p class="news-card-summary">Simulate Captain and First Officer pay across 9 aircraft families from 65 to 100 monthly credit hours with official contract PDF links.</p>
        </div>
      </a>
      <a href="#offers" class="news-card">
        <div class="news-card-media"><img src="${storyInfographic({ chartType: 'pathway_runway', id: 'WN', title: 'Pathway & SLO Simulator' })}" alt="Pilot Pathway Simulator and Career Kits" /></div>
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
  const firstStory = stories(id)[0] || {
    id,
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
      <div style="display:flex;justify-content:space-between;font:700 11px 'JetBrains Mono',monospace;color:#fbbf24;margin-bottom:4px">
        <span>${esc(cm.author)}</span><span style="color:#64748b">${esc(cm.time)}</span>
      </div>
      <div>${esc(cm.body)}</div>
    </div>`).join('');
}

function openDrawer(story, tab = 'ai') {
  drawerStory = story;
  const c = carrier(story.id) || [story.id, story.id, 'Carrier', '', '', ''];
  const h = hiringInfo(story.id);
  $('#drawerTag').textContent = `${c[0]} · ${c[2]} INTELLIGENCE DESK`;
  $('#drawerTitle').textContent = story.title;
  $('#drawerGraphic').innerHTML = `<img src="${storyInfographic(story)}" alt="${esc(story.title)}" />`;
  $('#drawerSummary').textContent = getStorySummary(story);
  $('#drawerSource').textContent = `${story.source} · ${stamp(story.date)}`;
  $('#drawerExtLink').href = story.link;

  const hireIntro = h
    ? ` Dec 2026 FO Window: <strong>${esc(h.window)}</strong>${h.ytd2026 !== null ? ` (${h.ytd2026.toLocaleString('en-US')} hired Jan–Oct 2026)` : ''}.`
    : '';
  const msgs = $('#drawerMessages');
  msgs.innerHTML = `<div class="msg ai"><strong>FlightDesk AI Analyst:</strong> Loaded visual briefing for <strong>${esc(c[1])}</strong>.${hireIntro} Ask me about 2026 hourly pay, pathway speed, crew bases, or what this headline means for your seniority timeline.</div>`;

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
      ? `${c[1]} Dec 19, 2026 Hiring Audit: First Officer window is "${h.window}". ` +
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
    ans = `Pilot Career Takeaway: ${getStorySummary(drawerStory)} On a 15-year career runway to FAA Age 65, reaching a mainline seniority list 12–18 months sooner via an 800-hour Part 135 turbine bridge (such as JSX into Destination 225°) compounds into $400K–$700K+ in extra career earnings and 18%–20% direct 401(k) contributions.`;
  }
  msgs.innerHTML += `<div class="msg ai">${esc(ans)}</div>`;
  msgs.scrollTop = msgs.scrollHeight;
}

// ==================== HIRING RADAR VIEW (#hiring) WITH VISUAL CARDS & BANNER ====================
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
          <button type="button" class="${hiringView === 'gallery' ? 'active' : ''}" onclick="hiringView='gallery';render()">Visual Cards</button>
          <button type="button" class="${hiringView === 'table' ? 'active' : ''}" onclick="hiringView='table';render()">Data Table</button>
        </div>
      </div>
    </div>`;

  if (hiringView === 'gallery') {
    return topBanner + toolbar + `<div class="cards-grid">` + list.map(h => `
      <article class="carrier-card">
        <div class="card-visual-top"><img src="${carrierBannerSvg(h.id)}" alt="${esc(h.name)} hiring infographic" /></div>
        <div class="card-body">
          <div class="row">
            <a class="name" href="#${h.id}">${logo(h.id)}${esc(h.name)} <small>${h.id}</small></a>
            <span class="win-badge ${badgeCls(h.windowStatus)}">${esc(h.window)}</span>
          </div>
          <p style="margin:2px 0;font-size:12.5px;color:#cbd5e1">${esc(h.note)}</p>
          <small><strong>Pathway:</strong> ${esc(h.pathway)}<br><strong>Mins:</strong> ${esc(h.mins)}</small>
          <div class="card-foot">
            ${ext(h.sourceUrl, 'Verified Audit', 'more')}
            <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${h.id}')">Ask AI Analyst</button>
          </div>
        </div>
      </article>
    `).join('') + `</div>`;
  }

  return topBanner + toolbar + `
    <div class="panel">
      <div class="hiring-grid labels">
        <span>Carrier</span><span>Jan–Oct 2026</span><span>Oct 2026</span><span>FO Window (Dec 19)</span><span>Pay Benchmark</span><span>Pathway &amp; Action</span>
      </div>
      ${list.map(h => `
        <div class="hiring-grid">
          <a class="name" href="#${h.id}">${logo(h.id)}${esc(h.name)} <small>${h.id}</small></a>
          <span><strong style="color:#fff">${h.ytd2026 !== null ? h.ytd2026.toLocaleString('en-US') : 'Regional'}</strong>${h.full2025 !== null ? ` <small>(${h.full2025} '25)</small>` : ''}</span>
          <span>${h.oct2026 !== null ? '+' + h.oct2026 : 'Active'}</span>
          <span><span class="win-badge ${badgeCls(h.windowStatus)}">${esc(h.window)}</span></span>
          <span style="font:600 11.5px 'JetBrains Mono',monospace">${h.y1FoRate ? 'Y1 ' + money(h.y1FoRate) : h.y12TopCa ? 'Y12 ' + money(h.y12TopCa) : 'Contract'}</span>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <small style="color:#cbd5e1">${esc(h.pathway)}</small>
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
        <button type="button" class="${dirView === 'gallery' ? 'active' : ''}" onclick="dirView='gallery';rows()">Visual Cards</button>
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
      return `
        <article class="carrier-card">
          <div class="card-visual-top"><img src="${carrierBannerSvg(id)}" alt="${esc(name)} fleet and pay overview" /></div>
          <div class="card-body">
            <div class="row">
              <a class="name" href="#${id}">${logo(id)}${esc(name)} <small>${id}</small></a>
              ${save(id)}
            </div>
            <p style="margin:0;font-size:12.5px;color:#cbd5e1">${esc(h ? h.note : `${type} operator flying ${fleet} across ${hubs}.`)}</p>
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

// ==================== NEWSROOM (#news) WITH VISUAL INFOGRAPHIC CARDS & THUMBNAIL WIRE ====================
const articleWireRow = (n, id, idx) => `
  <div class="article">
    <div class="article-thumb"><img src="${storyInfographic(n)}" alt="${esc(n.title)}" /></div>
    <div style="flex:1;min-width:0">
      <small><strong>${esc(carrier(n.id)?.[1] || n.id)}</strong> &nbsp;/&nbsp; ${stamp(n.date)} &nbsp;·&nbsp; ${esc(n.source)}</small>
      ${ext(n.link, `<h3>${esc(n.title)}</h3>`)}
      <p style="margin:4px 0 0;font-size:12.5px">${esc(getStorySummary(n))}</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:6px">
      <button type="button" class="ask-mini" onclick="openDrawerDirect('${id}',${idx})">AI &amp; Discuss</button>
      <button type="button" class="card-act-btn" onclick="speakByCode('${id}',${idx})">${icon('play')} Listen</button>
    </div>
  </div>`;

function news(id) {
  const raw = stories(id);
  const list = newsQuery.trim()
    ? raw.filter(n => (n.title + ' ' + (n.summary || '') + ' ' + n.source + ' ' + n.id).toLowerCase().includes(newsQuery.trim().toLowerCase()))
    : raw;
  const label = id === 'TOP' ? 'All Visual Desks (24/7 Network)' : id === 'HIRING' ? 'Pilot Hiring & Pathways Desk' : id === 'FLEET' ? 'Fleet, Cabins & Routes Desk' : id === 'FAA' ? 'FAA, ROTOR Act & Safety Desk' : (carrier(id)?.[1] || id);

  return `
    <div>
      <div class="row" style="margin-bottom:14px">
        <div>
          <h2>${esc(label)}</h2>
          <small>Every story features an article-specific infographic, career summary &amp; interactive AI Analyst chat · ${list.length} stories</small>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          ${statusBadge(id)}
          <div class="view-toggle">
            <button type="button" class="${newsView === 'gallery' ? 'active' : ''}" onclick="newsView='gallery';render()">Magazine Grid</button>
            <button type="button" class="${newsView === 'list' ? 'active' : ''}" onclick="newsView='list';render()">Visual Wire</button>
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
  return `
    <div class="section-banner"><img src="${carrierBannerSvg(id)}" alt="${esc(name)} visual career banner" /></div>
    <div class="profile">
      <section class="panel pad">
        <div class="row"><h2>${logo(id)} ${id} · ${esc(type)}</h2>${save(id)}</div>
        ${h ? `
          <h4>Dec 19, 2026 Hiring Status</h4>
          <p style="margin:4px 0"><span class="win-badge ${h.windowStatus === 'open' ? 'win-open' : h.windowStatus === 'closed' ? 'win-closed' : 'win-watch'}">${esc(h.window)}</span></p>
          <p style="font-size:12.5px;margin:6px 0;color:#e2e8f0">${esc(h.note)}</p>
          <small><strong>Minimums:</strong> ${esc(h.mins)}<br><strong>Pathway:</strong> ${esc(h.pathway)}</small>
        ` : ''}
        <h4>Key Crew Bases / Hubs</h4>${esc(hubs)}
        <h4>Aircraft Families</h4>${esc(fleet)}
        <p>${ext('https://www.airlinepilotcentral.com/airlines/' + ref, 'AirlinePilotCentral Profile')}</p>
        ${ext('https://' + url, 'Official Pilot Careers Portal', 'primary')}
        <button type="button" class="tv-btn ghost" style="width:100%;justify-content:center;padding:10px" onclick="openDrawerForCarrier('${id}')">Ask AI Analyst About ${esc(name)}</button>
        <h4>Year 12 Hourly Rates · Jan 2026</h4>
        <p>Aircraft · Captain / First Officer</p>
        ${Object.entries(pay).filter(([, v]) => v[1][id]).map(([k, [i, r]]) => `<p>${ext(pdf + '#page=' + i, k)}<br><b>${r[id].map(money).join(' / ')}</b></p>`).join('') || '<p>Consult carrier agreement for regional/cargo pay tables.</p>'}
      </section>
      <div id="articles">${news(id)}</div>
    </div>`;
}

// ==================== PAY STUDIO (#pay) WITH VISUAL BANNER ====================
function comparison() {
  const [p] = pay[model];
  return `
    <div class="section-banner"><img src="${SECTION_BANNERS.pay}" alt="2026 ALPA and SWAPA Contract Pay Infographic" /></div>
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
      <p style="margin-top:16px">${ext(pdf + '#page=' + p, 'Verified Source: Delta ALPA 2026 Contract Comparison · Page ' + p)}</p>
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
          <div>${money(r[seat])}/hr &nbsp;·&nbsp; <b style="color:#fbbf24">$${total.toLocaleString('en-US')}</b> <small>(${payHorizon}yr)</small></div>
        </div>
        <div style="width:${Math.min(100, (r[seat] / 500) * 100)}%"></div>
      </div>`;
  }).join('');
}

// ==================== CAREER TOOLKIT & VISUAL SELF-LIQUIDATING OFFERS (#offers) ====================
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
    <div class="section-banner"><img src="${SECTION_BANNERS.slo}" alt="Self-Liquidating Pilot Career Offer Flywheel" /></div>

    <div class="calc-layout">
      <section class="panel pad">
        <span class="tv-pill">INTERACTIVE RUNWAY SIMULATOR</span>
        <h2 style="margin-top:10px">Pilot Pathway &amp; Seniority ROI Calculator</h2>
        <p>Model your exact timeline from current logbook hours to 800h Part 135 turbine bridge, 1,500h ATP, and 2026 mainline pay.</p>
        <div class="inputs" style="margin-top:14px">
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
        <div class="calc-results" style="margin-top:12px">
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
            <strong style="color:#fbbf24">$${y12Annual.toLocaleString('en-US')}/yr</strong>
            <small>${money(tr.y12Ca)}/hr ALPA/SWAPA</small>
          </div>
        </div>
      </section>
    </div>

    <div class="section-header">
      <div>
        <h2>Visual Career Intelligence Kits &amp; Briefings</h2>
        <small>Interactive self-liquidating digital offer stack + free 06:00Z Morning Wire</small>
      </div>
      <div class="tv-pill">SIMULATED CART AOV: $${cartTotal}${sloState.mrr ? ' + $49/mo PRO' : ''}</div>
    </div>

    <div class="cards-grid">
      <article class="offer-card">
        <div class="card-visual-top"><img src="${storyInfographic({ chartType: 'pathway_runway', id: 'WN', title: 'Cadet & Career ROI Kit' })}" alt="Airline Career and Cadet ROI Kit Infographic" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">FRONT-END KIT · $37 (+ $27 BUMP)</span>
          <h3>The 2027 Airline Career &amp; Cadet Fine-Print ROI Kit</h3>
          <p style="font-size:12.5px;margin:0;color:#cbd5e1">Decodes D225°, Aviate, Propel, Envoy flow, 800-hour Part 135 CASS/KCM/healthcare perks (JSX, Contour, Cape Air), and Age-65 lifetime math.</p>
          <label style="display:flex;gap:8px;align-items:center;padding:8px 10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px dashed rgba(245,158,11,0.5);font-size:12px;margin-top:4px">
            <input type="checkbox" ${sloState.bump ? 'checked' : ''} onchange="sloState.bump=this.checked;render()" />
            <span><strong>+$27 Bump:</strong> 7-Written &amp; Checkride Survival Pack (2-fail cap protection)</span>
          </label>
          <div class="card-foot">
            <strong style="color:#10b981;font-family:'JetBrains Mono',monospace">$${37 + (sloState.bump ? 27 : 0)} Instant Access</strong>
            <button type="button" class="tv-btn" onclick="openBriefModal('matrix')">Preview Kit</button>
          </div>
        </div>
      </article>

      <article class="offer-card">
        <div class="card-visual-top"><img src="${storyInfographic({ chartType: 'regional_split', id: 'MQ', title: 'AI Airline Interview Studio' })}" alt="AI Airline Panel and Technical Interview Studio" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">ONE-CLICK OTO · +$147</span>
          <h3>AI Airline Panel &amp; Technical Oral Interview Studio</h3>
          <p style="font-size:12.5px;margin:0;color:#cbd5e1">Practice Southwest D225°, United Aviate Denver FTC, JSX, and SkyWest HR + technical oral boards with 2026 contract &amp; STAR templates.</p>
          <div class="card-foot">
            <button type="button" class="tv-btn ${sloState.oto1 ? '' : 'ghost'}" onclick="sloState.oto1=!sloState.oto1;render();showToast(sloState.oto1?'Added $147 Interview Studio to bundle':'Removed OTO')">${sloState.oto1 ? '✓ Added (+$147)' : '+ Add OTO ($147)'}</button>
            <button type="button" class="card-act-btn" onclick="openBriefModal('bidding')">Preview Guide</button>
          </div>
        </div>
      </article>

      <article class="offer-card">
        <div class="card-visual-top"><img src="${storyInfographic({ chartType: 'hiring_leaderboard', id: 'DL', title: 'FlightDesk Terminal Pro' })}" alt="FlightDesk 06:00Z Pro Terminal" /></div>
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">DAILY 06:00Z BRIEF &amp; TERMINAL PRO</span>
          <h3>FlightDesk 06:00Z Morning Wire &amp; Pro Alerts</h3>
          <p style="font-size:12.5px;margin:0;color:#cbd5e1">Get the free daily 06:00Z pilot hiring &amp; fleet digest, or toggle the $49/mo Pro Terminal real-time FO window alert tier.</p>
          <form onsubmit="event.preventDefault();subscribeBrief(this)" style="display:flex;gap:7px;margin-top:4px">
            <input type="email" name="email" required placeholder="pilot@flightdesk.tv" style="flex:1;padding:7px 10px;font-size:12px" />
            <button type="submit" class="tv-btn">Join Free</button>
          </form>
          <div class="card-foot">
            <small style="color:#6ee7b7">80%+ Automated Digital Margin</small>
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
  showToast(`Subscribed ${em} to the 06:00Z FlightDesk Visual Morning Wire`);
}

function openBriefModal(kind) {
  const backdrop = $('#briefModalBackdrop');
  const title = $('#modalTitle');
  const body = $('#modalBody');
  if (!backdrop || !body) return;

  if (kind === 'matrix') {
    title.textContent = '2027 Major Airline Pathway & Part 135 Bridge Matrix';
    body.innerHTML = `
      <img src="${storyInfographic({ chartType: 'pathway_runway', id: 'WN', title: 'Pathway Matrix' })}" alt="Pathway Matrix" style="width:100%;border-radius:10px;border:1px solid #1e293b;margin-bottom:12px" />
      <ul style="padding-left:18px;color:#e2e8f0">
        <li><strong>Southwest Destination 225° + JSX (800h):</strong> Enter turbine jet operations ~700 hours earlier than Part 121 regionals with company-paid KCM, CASS jumpseat, $110/mo medical, and 2-year bridge into Southwest 737 FO ($394.27/hr Y12 CA + ~20% company retirement).</li>
        <li><strong>United Aviate:</strong> Unrestricted ATP FO window currently Open ($125.52/hr Y1 FO → $483.74/hr Y12 WB CA + 18% NEC); Aviate transition requires 1,200 turbine PIC hours at partner carriers.</li>
        <li><strong>Delta Propel:</strong> Feeds #1 2026 pilot hirer (1,886 Jan–Oct hires) via Endeavor Air wholly-owned regional bridge.</li>
        <li><strong>American Wholly-Owned Flow (Envoy / Piedmont / PSA):</strong> Contractual flow to AA; Envoy offers 50% Pilot Supply premium + Captain pay at 750 Part-121 hours through Dec 31, 2026.</li>
      </ul>`;
  } else {
    title.textContent = '2026–2027 Part 121 Pay, Rigs & Base Bidding Playbook';
    body.innerHTML = `
      <img src="${SECTION_BANNERS.pay}" alt="2026 Pay Benchmarks" style="width:100%;border-radius:10px;border:1px solid #1e293b;margin-bottom:12px" />
      <ul style="padding-left:18px;color:#e2e8f0">
        <li><strong>SWAPA TFP vs. Block-Hour Math:</strong> Multiply Southwest TFP rates by ~1.149 for block-hour equivalence (Year-1 FO ~$144.66/hr equiv; 18% NEC + 2% cash balance = ~20% company-funded retirement).</li>
        <li><strong>1:2 Duty &amp; 1:4 Trip Rigs:</strong> Guarantee paid credit hours during long airport sits or multi-day pairings.</li>
        <li><strong>Base Quality of Life:</strong> Driving to base beats commuting across every seniority tier—compare junior bases in the <a href="#airlines" onclick="$('#briefModalBackdrop').classList.add('hidden')">Visual Airlines Directory</a>.</li>
      </ul>`;
  }
  backdrop.classList.remove('hidden');
}

const sources = () => `
  <section class="panel pad">
    <h2>Broadcast Data Sources &amp; Visual Infographic Telemetry</h2>
    <p>FlightDesk TV combines live RSS and hub weather feeds with article-specific SVG data visualizations built from verified December 2026 aviation records:</p>
    <ul style="padding-left:18px;line-height:1.7;color:#cbd5e1">
      <li><strong>Live Carrier &amp; Topic News Wire:</strong> Server-side Google News RSS via <code>/api/feed</code> on Vercel paired with client-side HTTPS CORS live RSS sync and verified Dec 19, 2026 editorial summaries.</li>
      <li><strong>Live Hub Weather Strip:</strong> NOAA Aviation Weather Center METAR API + real-time CORS Open-Meteo telemetry across KATL, KDEN, KDFW, KJFK, KLAX, KMIA, KORD, and KSFO.</li>
      <li><strong>December 2026 Pilot Hiring Audit:</strong> FAPA Jan–Oct 2026 hiring counts, ATP briefings, and Dec 19, 2026 FO window checks via ${ext('https://aerocorner.com/blog/airlines-hiring-pilots/', 'AeroCorner Dec 19, 2026 Report')}.</li>
      <li><strong>2026 Scheduled Hourly Pay:</strong> ${ext(pdf, 'Delta ALPA 2026 Contract Comparison PDF (pp. 27–36)')}.</li>
    </ul>
  </section>`;

// ==================== MASTER ROUTER & RENDER ====================
function render() {
  const a = carrier(page);
  $('nav').innerHTML = Object.entries(routes).map(([k, v]) => `<a class="${page === k || (a && k === 'airlines') ? 'active' : ''}" href="#${k}">${v}</a>`).join('');
  $('.saved').innerHTML = icon('save') + ' Saved ' + ((saved.length + savedArticles.length) || '');

  const titles = {
    home: 'FlightDesk TV — 24/7 Visual Aviation News Network',
    hiring: 'December 2026 Pilot Hiring Radar',
    saved: 'Saved Watchlist',
    sources: 'Broadcast Sources & Feed Telemetry',
    airlines: 'Visual North American Airline Directory',
    pay: '2026 ALPA & SWAPA Contract Pay Studio',
    news: '24/7 Visual Multi-Carrier Newsroom',
    offers: 'Pilot Career Simulator & Digital Offers'
  };
  const title = a?.[1] || titles[page] || routes[page];
  const showTopSearch = ['home', 'airlines', 'saved', 'hiring'].includes(page);

  const rightControl = showTopSearch
    ? searchBox(page === 'home' ? 'Search visual stories, Southwest, hiring, MAX 7…' : 'Filter carriers, hubs, open windows…')
    : page === 'news'
      ? `<div style="display:flex;gap:10px;flex-wrap:wrap">
          <label class="search" style="width:240px">${icon('search')}<input type="search" placeholder="Filter headlines…" value="${esc(newsQuery)}" oninput="newsQuery=this.value;render()"></label>
          <select aria-label="Broadcast Desk" onchange="filter=this.value;render();syncLiveNews(filter,true)">
            <option value="TOP" ${filter === 'TOP' ? 'selected' : ''}>All Visual Desks (TOP)</option>
            <option value="HIRING" ${filter === 'HIRING' ? 'selected' : ''}>Pilot Hiring Desk</option>
            <option value="FLEET" ${filter === 'FLEET' ? 'selected' : ''}>Fleet &amp; Cabins Desk</option>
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
      ? `<h2 style="margin-bottom:12px">Saved Visual Articles (${savedStoriesList.length})</h2><div class="news-magazine-grid">${savedStoriesList.map((s, idx) => renderNewsCard(s, savedStoriesList, idx, 'TOP')).join('')}</div><h2 style="margin-bottom:10px">Saved Airlines</h2>`
      : '';
    bodyHtml = savedStoriesBlock + directory();
  } else if (page === 'hiring') {
    bodyHtml = hiringRadarView();
  } else if (a) {
    bodyHtml = profile(a);
  } else if (page === 'pay') {
    bodyHtml = comparison();
  } else if (page === 'news') {
    bodyHtml = `<div id="articles">${news(filter)}</div>`;
  } else if (page === 'offers') {
    bodyHtml = offersView();
  } else {
    bodyHtml = sources();
  }

  main.innerHTML = `
    <div class="row intro">
      <div>
        <h1>${esc(title)}</h1>
        <span>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · Article-Specific Data Infographics, Audio Anchor &amp; Live Feeds</span>
      </div>
      ${rightControl}
    </div>
    ${channelBar}
    ${bodyHtml}`;

  if (page === 'airlines' || page === 'saved') rows();
  if (page === 'home') brief();
  if (page === 'pay') estimate();
}

// ==================== DUAL-MODE LIVE FEEDS (VERCEL /api/feed + BROWSER CORS) ====================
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
          if (!quiet) showToast(`Synced live ${code} visual feed`);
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
      const thumb = (item.thumbnail && item.thumbnail.startsWith('https://')) ? item.thumbnail : (item.enclosure?.link?.startsWith('https://') ? item.enclosure.link : undefined);
      incoming.push({
        id: matchedCarrier,
        desk: ch && ch.key !== 'TOP' ? ch.key : undefined,
        photo: thumb,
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
      if (!quiet) showToast(`Synced +${incoming.length} live visual wire stories`);
      return true;
    }
  } catch {}

  if (!quiet) showToast('Active on verified Dec 19, 2026 visual edition');
  return false;
}

function mergeIncomingStories(code, incoming) {
  const existing = data[code]?.items || [];
  // Keep our rich curated lead stories at the top of TOP so the homepage hero & lead magazine cards stay rich, appending new breaking wire items cleanly
  const ordered = code === 'TOP' ? [...existing.slice(0, 8), ...incoming, ...existing.slice(8)] : [...incoming, ...existing];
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
  if (btn) btn.textContent = '↻ Sync Wire';
  showToast(wxOk || newsOk ? 'Live hub weather & visual news feeds synced' : 'Verified Dec 19, 2026 visual edition active');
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
$('#tabAiBtn')?.addEventListener('click', () => setDrawerTab('ai'));
$('#tabDiscussBtn')?.addEventListener('click', () => setDrawerTab('discuss'));
$('#drawerCloseBtn')?.addEventListener('click', () => $('#deskDrawerBackdrop').classList.add('hidden'));
$('#deskDrawerBackdrop')?.addEventListener('click', e => { if (e.target.id === 'deskDrawerBackdrop') $('#deskDrawerBackdrop').classList.add('hidden'); });
$('#modalCloseBtn')?.addEventListener('click', () => $('#briefModalBackdrop').classList.add('hidden'));
$('#briefModalBackdrop')?.addEventListener('click', e => { if (e.target.id === 'briefModalBackdrop') $('#briefModalBackdrop').classList.add('hidden'); });

$('#drawerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#drawerInput');
  askDesk(inp.value);
  inp.value = '';
});

$('#discussForm')?.addEventListener('submit', e => {
  e.preventDefault();
  if (!drawerStory) return;
  const author = ($('#discussAuthor')?.value || '').trim() || 'FlightDesk Reader';
  const body = ($('#discussInput')?.value || '').trim();
  if (!body) return;
  const key = storyKey(drawerStory);
  const existing = getCommentsForStory(drawerStory);
  commentsMap[key] = [...existing, { author, time: 'Just now', body }];
  try { localStorage.flightdesk_comments = JSON.stringify(commentsMap); } catch {}
  $('#discussInput').value = '';
  renderDrawerComments();
  render();
  showToast('Posted comment to article discussion');
});

function boot(v) {
  [air, pay, data, hiring] = v;
  if (!Array.isArray(hiring)) hiring = [];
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
  Promise.all(['air', 'pay', 'snapshot', 'hiring'].map(k => {
    const u = new URL(k + '.json', location.origin + '/').href;
    return fetch(u).then(r => r.json());
  }))
    .then(boot)
    .catch(e => { console.error(e); main.textContent = 'Unable to load FlightDesk TV briefing. Reload to retry.'; });
}
