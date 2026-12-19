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
  pause: 'M6 4h4v16H6zm8 0h4v16h-4z'
};
const icon = k => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + shapes[k] + '"/></svg>';
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const pdf = 'https://dal.alpa.org/Portals/1/ThemePluginPro/uploads/2025/9/2/DALContractComparison-2026.pdf';

// Tool-verified ICAO hub coordinates (OurAirports / FAA) for CORS live Open-Meteo aviation hub telemetry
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
  { key: 'TOP', num: 'CH 1', label: 'Top Desk 24/7', rssQuery: '"Southwest Airlines" OR "Delta Air Lines" OR "United Airlines" aviation' },
  { key: 'WN', num: 'CH 2', label: 'Southwest Watch', rssQuery: '"Southwest Airlines" pilot OR "737 MAX" OR lounge' },
  { key: 'HIRING', num: 'CH 3', label: 'Pilot Hiring Radar', rssQuery: '"airline pilot hiring" OR "First Officer" airline 2026' },
  { key: 'FLEET', num: 'CH 4', label: 'Fleet & Routes', rssQuery: '"Boeing 737 MAX" OR "Airbus A321neo" airline delivery' },
  { key: 'FAA', num: 'CH 5', label: 'FAA & Safety Wire', rssQuery: '"FAA" aviation safety OR "ROTOR Act"' }
];

let air = [], pay = {}, data = {}, hiring = [], online = {}, saved = [];
let page = 'home', tvChannel = 'TOP', query = '', newsQuery = '', segment = 'All', slide = 0, filter = 'TOP';
let model = 'B-737-800', hours = 75, seat = 0, payHorizon = 1;
let dirView = 'table', newsView = 'gallery', hiringView = 'table', hiringOnlyOpen = false, hiringSort = 'ytd';
let calcCurrentHrs = 250, calcMonthlyHrs = 65, calcTrack = 'WN';
let tvPlaying = false, speechRate = 1.04, autoCycleTimer = null, drawerStory = null, toastTimer = null;

try { saved = JSON.parse(localStorage.flightdesk || '[]'); } catch {}

const carrier = id => air.find(a => a[0] === id);
const hiringInfo = id => hiring.find(h => h.id === id);
const money = n => '$' + Number(n).toFixed(2);
const stamp = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const ext = (url, title, cls = '') => '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + title + ' ' + icon('out') + '</a>';
const logo = id => '<img alt="" src="https://pics.avs.io/80/80/' + id + '.png" onerror="this.hidden=true">';
const save = id => `<button type="button" class="mark ${saved.includes(id) ? 'on' : ''}" aria-label="Save ${esc(carrier(id)?.[1] || id)}" aria-pressed="${saved.includes(id)}" onclick="toggle('${id}')">${icon('save')}</button>`;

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

function tick() {
  const el = $('#clock');
  if (el) el.innerHTML = icon('clock') + new Date().toISOString().slice(11, 19) + 'Z';
}
tick();
setInterval(tick, 1000);

const routes = {
  home: 'Live TV',
  hiring: 'Hiring Radar',
  airlines: 'Airlines',
  pay: 'Pay Studio',
  news: 'Newsroom',
  offers: 'Career Toolkit'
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

// Dynamic carrier- & story-specific Bloomberg Aviation TV infographic
function storyInfographic(story) {
  const c = carrier(story.id) || [story.id, story.id, 'Aviation', 'US Airspace', 'Commercial Fleet', ''];
  const h = hiringInfo(story.id);
  const rates = getCarrierRates(story.id);
  const topRate = rates.length ? rates.reduce((a, b) => (b.ca > a.ca ? b : a), rates[0]) : null;
  const hubs = c[3].split(' ').slice(0, 5);
  const fleets = c[4].split(' ').slice(0, 5);

  const words = story.title.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > 45 && lines.length < 2) {
      lines.push(cur.trim());
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur.length > 47 ? cur.slice(0, 45) + '…' : cur);

  const hubBoxes = hubs.map((hb, i) =>
    `<rect x="${34 + i * 68}" y="220" width="60" height="25" rx="5" fill="#13223b" stroke="#38bdf8" stroke-width="1"/><text x="${64 + i * 68}" y="237" fill="#e0f2fe" font-family="monospace" font-size="11" font-weight="700" text-anchor="middle">${esc(hb)}</text>`
  ).join('');

  const fleetBoxes = fleets.map((fl, i) =>
    `<rect x="${34 + i * 74}" y="282" width="66" height="24" rx="5" fill="#1e293b"/><text x="${67 + i * 74}" y="298" fill="#cbd5e1" font-family="monospace" font-size="10.5" font-weight="600" text-anchor="middle">${esc(fl)}</text>`
  ).join('');

  const hireLine = h && h.ytd2026 !== null
    ? `2026 HIRES: ${h.ytd2026.toLocaleString('en-US')} · FO: ${h.window.slice(0, 14).toUpperCase()}`
    : h ? `FO WINDOW: ${h.window.slice(0, 22).toUpperCase()}` : `SEGMENT: ${c[2].toUpperCase()}`;

  const ratePanel = topRate ? `
    <rect x="414" y="192" width="194" height="136" rx="10" fill="#101c2e" stroke="#f59e0b" stroke-width="1.4"/>
    <text x="428" y="213" fill="#fbbf24" font-family="monospace" font-size="10" font-weight="800">2026 Y12 PAY (${esc(topRate.fleet.slice(0, 13))})</text>
    <text x="428" y="245" fill="#ffffff" font-family="monospace" font-size="23" font-weight="800">${money(topRate.ca)}/hr</text>
    <text x="428" y="264" fill="#10b981" font-family="monospace" font-size="11" font-weight="700">CA · ~$${Math.round(topRate.ca * 75 * 12).toLocaleString('en-US')}/yr</text>
    <text x="428" y="283" fill="#94a3b8" font-family="monospace" font-size="10.5">FO: ${money(topRate.fo)}/hr</text>
    <text x="428" y="303" fill="#38bdf8" font-family="monospace" font-size="9.5" font-weight="700">${esc(hireLine.slice(0, 28))}</text>
    <text x="428" y="318" fill="#64748b" font-family="monospace" font-size="9">ALPA 2026 · 75 CR HRS/MO</text>
  ` : `
    <rect x="414" y="192" width="194" height="136" rx="10" fill="#101c2e" stroke="#38bdf8" stroke-width="1.2"/>
    <text x="428" y="214" fill="#38bdf8" font-family="monospace" font-size="10" font-weight="800">2026 HIRING TELEMETRY</text>
    <text x="428" y="246" fill="#ffffff" font-family="sans-serif" font-size="19" font-weight="800">${esc(h?.y1FoRate ? money(h.y1FoRate) + '/hr Y1' : c[2])}</text>
    <text x="428" y="270" fill="#10b981" font-family="monospace" font-size="10.5" font-weight="700">${esc((h?.window || 'Active Desk').slice(0, 24))}</text>
    <text x="428" y="292" fill="#cbd5e1" font-family="monospace" font-size="9.5">${esc((h?.pathway || 'Direct Entry').slice(0, 26))}</text>
    <text x="428" y="314" fill="#64748b" font-family="monospace" font-size="9">VERIFIED DEC 2026 DESK</text>
  `;

  const deskTag = story.desk ? ` · ${story.desk}` : '';
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="tvbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#070d1a"/><stop offset="100%" stop-color="#0f1b33"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#tvbg)"/>
      <g stroke="#1e293b" stroke-width="1" opacity="0.65">
        <line x1="0" y1="64" x2="640" y2="64"/><line x1="0" y1="178" x2="640" y2="178"/>
      </g>
      <rect x="34" y="20" width="62" height="26" rx="5" fill="#f59e0b"/>
      <text x="65" y="37" fill="#070b12" font-family="monospace" font-size="13" font-weight="800" text-anchor="middle">${esc(c[0])}</text>
      <text x="108" y="37" fill="#f8fafc" font-family="sans-serif" font-size="14.5" font-weight="800">${esc((c[1] + deskTag).toUpperCase().slice(0, 32))}</text>
      <text x="608" y="37" fill="#38bdf8" font-family="monospace" font-size="10.5" font-weight="700" text-anchor="end">${esc(story.source.slice(0, 24))} · ${esc(stamp(story.date))}</text>

      <text x="34" y="102" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="800">${esc(lines[0] || '')}</text>
      <text x="34" y="130" fill="#e2e8f0" font-family="sans-serif" font-size="20" font-weight="800">${esc(lines[1] || '')}</text>
      <text x="34" y="156" fill="#94a3b8" font-family="sans-serif" font-size="15.5" font-weight="700">${esc(lines[2] || '')}</text>

      <text x="34" y="207" fill="#94a3b8" font-family="monospace" font-size="10" font-weight="700" letter-spacing="1">CREW BASES / HUBS</text>
      ${hubBoxes}
      <text x="34" y="270" fill="#94a3b8" font-family="monospace" font-size="10" font-weight="700" letter-spacing="1">FLEET FAMILIES</text>
      ${fleetBoxes}
      ${ratePanel}
      <text x="34" y="343" fill="#64748b" font-family="monospace" font-size="9.5" font-weight="700">${esc(hireLine)}</text>
    </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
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
    `<span class="chyron-item"><b>${esc(h.id)} 2026 HIRES</b>${h.ytd2026.toLocaleString('en-US')} YTD · FO Window: ${esc(h.window)}</span>`
  );
  const payBits = Object.entries(pay['B-737-800']?.[1] || {}).map(([id, r]) =>
    `<span class="chyron-item"><b>${id} 737-800 Y12</b>CA ${money(r[0])}/hr · FO ${money(r[1])}/hr</span>`
  );
  const all = [...newsBits, ...hireBits, ...payBits];
  el.innerHTML = [...all, ...all].join('');
}

function cycleSpeed() {
  const speeds = [1.04, 1.18, 1.3];
  const idx = (speeds.indexOf(speechRate) + 1) % speeds.length;
  speechRate = speeds[idx];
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
  const lbl = $('#tvPlayLbl');
  if (lbl) lbl.textContent = 'Play Newscast';
}

function buildAnchorScript(a) {
  const c = carrier(a.id);
  const h = hiringInfo(a.id);
  const hireSentence = h && h.ytd2026 !== null
    ? ` ${c ? c[1] : a.id} has hired ${h.ytd2026} pilots through October 2026, and its First Officer window is currently ${h.window}.`
    : h ? ` ${c ? c[1] : a.id} hiring status: ${h.window}.` : '';
  return `From the FlightDesk ${c ? c[1] : a.id} desk, via ${a.source}: ${a.title}.${hireSentence}`;
}

function startBroadcast() {
  const list = getChannelStories();
  if (!list.length) return;
  tvPlaying = true;
  const eq = $('#tvEq');
  if (eq) eq.classList.remove('paused');
  const lbl = $('#tvPlayLbl');
  if (lbl) lbl.textContent = 'Pause Broadcast';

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
  : '<span class="snap-pill">● VERIFIED DEC 19 WIRE</span>';

function channelTunerHtml() {
  return `
    <div class="channel-bar" role="tablist" aria-label="Aviation TV Channels">
      ${CHANNELS.map(ch => `
        <button type="button" class="ch-btn ${tvChannel === ch.key ? 'active' : ''}" onclick="tuneChannel('${ch.key}')">
          <small>${ch.num}</small> ${esc(ch.label)}
        </button>
      `).join('')}
    </div>
    <div class="kpi-ribbon">
      <div class="kpi-card"><span>2026 US Major Hires (Jan–Oct)</span><strong>6,179 Pilots</strong><small>+37% vs. full-year 2025 (4,509)</small></div>
      <div class="kpi-card"><span>#1 Hiring Carrier (FAPA)</span><strong>Delta · 1,886</strong><small>264 hired in Oct · ~2,100 FY26</small></div>
      <div class="kpi-card"><span>Southwest 2026 Cadence</span><strong>962 YTD (~1,100 FY)</strong><small>First 737 MAX 7 delivered Dec 15</small></div>
      <div class="kpi-card"><span>Top 2026 Y12 Hourly Pay</span><strong>$483.74 / $394.27</strong><small>Widebody CA (DL/UA/AA) · 737 CA (WN)</small></div>
    </div>`;
}

function feature() {
  const list = getChannelStories();
  if (!list.length) return '<section class="panel pad">No broadcast segments queued for this channel.</section>';
  slide = (slide + list.length) % list.length;
  const a = list[slide];
  const c = carrier(a.id) || [a.id, a.id];
  const chMeta = CHANNELS.find(x => x.key === tvChannel) || CHANNELS[0];
  const imgUri = storyInfographic(a);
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
          <button type="button" id="speedBtn" class="speed-btn" onclick="cycleSpeed()" title="Anchor narration speed">${speedLabel}</button>
          <button type="button" class="tv-btn" onclick="toggleBroadcast()">${icon(tvPlaying ? 'pause' : 'play')} <span id="tvPlayLbl">${tvPlaying ? 'Pause Broadcast' : 'Play Newscast'}</span></button>
          <button type="button" class="tv-btn ghost" onclick="openDrawerByIndex(${slide})">Ask AI Desk</button>
        </div>
      </div>
      <div class="tv-screen">
        <img src="${imgUri}" alt="${esc(a.title)}" />
      </div>
      <div class="cc-strip">
        <span class="cc-badge">CC</span>
        <span id="ccText">${esc(buildAnchorScript(a))}</span>
      </div>
      <div class="tv-lower-third">
        <div class="tv-kicker">${esc(c[1])} &nbsp;/&nbsp; ${stamp(a.date)} &nbsp;·&nbsp; ${esc(a.source)}</div>
        ${ext(a.link, esc(a.title), 'headline')}
        <div class="tv-actions">
          <div class="controls">
            ${list.map((_, i) => `<button type="button" class="dot ${i === slide ? 'active' : ''}" aria-label="Story ${i + 1}" onclick="selectSlide(${i})"></button>`).join('')}
          </div>
          <div class="controls">
            <button type="button" aria-label="Previous" onclick="selectSlide(${slide - 1})">${icon('left')}</button>
            <button type="button" aria-label="Next" onclick="selectSlide(${slide + 1})">${icon('right')}</button>
          </div>
        </div>
      </div>
    </section>
    <section class="panel wire">
      <div class="row"><h2>${icon('radio')} Live Rundown · ${esc(chMeta.num)}</h2><small>Click segment to tune</small></div>
      ${list.map((n, i) => `
        <div class="item ${i === slide ? 'current' : ''}" onclick="selectSlide(${i})">
          <time>${new Date(n.date).toISOString().slice(11, 16)}Z</time>
          <div style="flex:1;min-width:0">
            <h3>${esc(n.title)}</h3>
            <span>${esc(carrier(n.id)?.[1] || n.id)} · ${esc(n.source)}</span>
          </div>
          <button type="button" class="ask-mini" onclick="event.stopPropagation();openDrawerByIndex(${i})">Chat</button>
        </div>
      `).join('')}
      <a class="more" href="#news">Open full multi-carrier newsroom ${icon('arrow')}</a>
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

// INTERACTIVE AI DESK DRAWER
function openDrawerByIndex(idx) {
  const list = getChannelStories();
  if (list[idx]) openDrawer(list[idx]);
}

function openDrawerByStory(id, idx) {
  const list = stories(id);
  if (list[idx]) openDrawer(list[idx]);
}

function openDrawerForCarrier(id) {
  const c = carrier(id);
  if (!c) return;
  const firstStory = stories(id)[0] || {
    id,
    title: `${c[1]} 2026 Pilot Career, Fleet & Base Briefing`,
    source: 'FlightDesk Intelligence',
    date: Date.now(),
    link: 'https://' + c[5]
  };
  openDrawer(firstStory);
}

function openDrawer(story) {
  drawerStory = story;
  const c = carrier(story.id) || [story.id, story.id, 'Carrier', '', '', ''];
  const h = hiringInfo(story.id);
  $('#drawerTag').textContent = `${c[0]} · ${c[2]} ANALYST DESK`;
  $('#drawerTitle').textContent = story.title;
  $('#drawerGraphic').innerHTML = `<img src="${storyInfographic(story)}" alt="${esc(story.title)}" />`;
  $('#drawerSource').textContent = `${story.source} · ${stamp(story.date)}`;
  $('#drawerExtLink').href = story.link;

  const hireIntro = h
    ? ` 2026 hiring status: <strong>${esc(h.window)}</strong>${h.ytd2026 !== null ? ` (${h.ytd2026.toLocaleString('en-US')} pilots hired Jan–Oct 2026)` : ''}.`
    : '';
  const msgs = $('#drawerMessages');
  msgs.innerHTML = `<div class="msg ai"><strong>FlightDesk AI Desk:</strong> Loaded live briefing for <strong>${esc(c[1])}</strong>.${hireIntro} Ask about 2026 pay rates, FO hiring minimums, cadet/flow pathways, bases, or how this story affects pilot seniority.</div>`;

  const chips = $('#drawerChips');
  const prompts = [
    `What is ${c[1]}'s Dec 2026 hiring & pathway status?`,
    `Compare ${c[1]} 2026 Year-12 pay rates`,
    `Show ${c[1]} crew bases & fleet mix`,
    `Career takeaway for aspiring FOs`
  ];
  chips.innerHTML = prompts.map(p => `<button type="button">${esc(p)}</button>`).join('');
  chips.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => askDesk(btn.textContent)));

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
    if (h) {
      ans = `${c[1]} Dec 19, 2026 Hiring Telemetry: FO Window is "${h.window}". ` +
        (h.ytd2026 !== null ? `FAPA logged ${h.ytd2026.toLocaleString('en-US')} hires Jan–Oct 2026 (${h.oct2026} in Oct alone vs. ${h.full2025} in all of 2025). ` : '') +
        (h.y1FoRate ? `Published Y1 FO starting rate: ${money(h.y1FoRate)}/hr. ` : '') +
        `Minimums: ${h.mins}. Primary pathway: ${h.pathway}. ${h.note}`;
    } else {
      ans = `${c[1]} recruits directly via https://${c[5]}. Check their pilot careers portal for current First Officer window dates and minimums.`;
    }
  } else if (ql.includes('pay') || ql.includes('rate') || ql.includes('salary') || ql.includes('compare')) {
    ans = rates.length
      ? `${c[1]} 2026 Year-12 ALPA scheduled hourly rates (at 75 credit hrs/mo): ` +
        rates.slice(0, 4).map(r => `${r.fleet}: CA ${money(r.ca)}/hr (~$${Math.round(r.ca * 75 * 12).toLocaleString('en-US')}/yr) · FO ${money(r.fo)}/hr (~$${Math.round(r.fo * 75 * 12).toLocaleString('en-US')}/yr)`).join(' | ') +
        (h?.y1FoRate ? `. Year-1 new-hire FO starts at ${money(h.y1FoRate)}/hr.` : '.')
      : (h?.y1FoRate
        ? `${c[1]} starts new-hire First Officers around ${money(h.y1FoRate)}/hr (${h.note})`
        : `ALPA's 6-carrier comparison PDF does not list Year-12 tables for ${c[1]}; consult https://${c[5]} for current agreement scales.`);
  } else if (ql.includes('hub') || ql.includes('fleet') || ql.includes('base') || ql.includes('aircraft')) {
    ans = `${c[1]} (${c[2]}) crew bases & key hubs: ${c[3]}. Active aircraft families: ${c[4]}. Direct recruiting portal: https://${c[5]}`;
  } else {
    ans = `Career Takeaway on "${drawerStory.title}": ${h ? h.note + ' ' : ''}For pilots targeting ${c[1]}, watch fleet deliveries across (${c[4]}) and base movement across (${c[3]}), as aircraft deliveries and retirements directly govern class dates and upgrade seniority.`;
  }
  msgs.innerHTML += `<div class="msg ai">${esc(ans)}</div>`;
  msgs.scrollTop = msgs.scrollHeight;
}

// HIRING RADAR VIEW (#hiring)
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

  const toolbar = `
    <div class="row tools">
      <div class="tabs">
        <button type="button" class="${!hiringOnlyOpen ? 'active' : ''}" onclick="hiringOnlyOpen=false;render()">All Tracked (${hiring.length})</button>
        <button type="button" class="${hiringOnlyOpen ? 'active' : ''}" onclick="hiringOnlyOpen=true;render()">Open FO Windows Only</button>
      </div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <select aria-label="Sort hiring table" onchange="hiringSort=this.value;render()">
          <option value="ytd" ${hiringSort === 'ytd' ? 'selected' : ''}>Sort: 2026 YTD Hires</option>
          <option value="oct" ${hiringSort === 'oct' ? 'selected' : ''}>Sort: Oct 2026 Hires</option>
          <option value="y1" ${hiringSort === 'y1' ? 'selected' : ''}>Sort: Y1 FO Pay</option>
          <option value="y12" ${hiringSort === 'y12' ? 'selected' : ''}>Sort: Y12 Top CA Pay</option>
        </select>
        <div class="view-toggle">
          <button type="button" class="${hiringView === 'table' ? 'active' : ''}" onclick="hiringView='table';render()">Table</button>
          <button type="button" class="${hiringView === 'gallery' ? 'active' : ''}" onclick="hiringView='gallery';render()">Cards</button>
        </div>
      </div>
    </div>`;

  if (hiringView === 'gallery') {
    return toolbar + `<div class="cards-grid">` + list.map(h => `
      <article class="carrier-card">
        <div class="card-body">
          <div class="row">
            <a class="name" href="#${h.id}">${logo(h.id)}${esc(h.name)} <small>${h.id}</small></a>
            <span class="win-badge ${badgeCls(h.windowStatus)}">${esc(h.window)}</span>
          </div>
          <p style="margin:4px 0;font-size:12.5px">${esc(h.note)}</p>
          <div style="font:600 11.5px 'JetBrains Mono',monospace;color:#cbd5e1">
            2026 YTD: <b style="color:#fff">${h.ytd2026 !== null ? h.ytd2026.toLocaleString('en-US') : 'Regional'}</b>
            ${h.oct2026 !== null ? ` · Oct: <b style="color:#38bdf8">${h.oct2026}</b>` : ''}
            ${h.y1FoRate ? ` · Y1 FO: <b style="color:#10b981">${money(h.y1FoRate)}/hr</b>` : ''}
          </div>
          <small>Pathway: ${esc(h.pathway)} · Mins: ${esc(h.mins)}</small>
          <div class="card-foot">
            ${ext(h.sourceUrl, 'Verified Source', 'more')}
            <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${h.id}')">Ask AI Desk</button>
          </div>
        </div>
      </article>
    `).join('') + `</div>`;
  }

  return toolbar + `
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

// NEWSROOM ARTICLES (Gallery Infographic Cards + Compact Wire List)
const articleRow = (n, id, idx) => `
  <div class="article">
    <div style="flex:1;min-width:0">
      <small><strong>${esc(carrier(n.id)?.[1] || n.id)}</strong> &nbsp;/&nbsp; ${stamp(n.date)}</small>
      ${ext(n.link, `<h3>${esc(n.title)}</h3>`)}
      <span>${esc(n.source)}</span>
    </div>
    <button type="button" class="ask-mini" onclick="openDrawerByStory('${id}',${idx})">Ask AI Desk</button>
  </div>`;

const articleCard = (n, id, idx) => `
  <article class="story-card">
    <img src="${storyInfographic(n)}" alt="${esc(n.title)}" />
    <div class="card-body">
      <small><strong>${esc(carrier(n.id)?.[1] || n.id)}</strong> · ${stamp(n.date)} · ${esc(n.source)}</small>
      ${ext(n.link, `<h3>${esc(n.title)}</h3>`)}
      <div class="card-foot">
        <a class="more" href="#${n.id}">Carrier Profile ${icon('arrow')}</a>
        <button type="button" class="ask-mini" onclick="openDrawerByStory('${id}',${idx})">Ask AI Desk</button>
      </div>
    </div>
  </article>`;

const searchBox = (placeholder = 'Search airlines, hubs, aircraft…') =>
  `<label class="search">${icon('search')}<input type="search" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(query)}" oninput="query=this.value;if(page==='hiring')render();else rows()"></label>`;

function directory() {
  return `
    <div class="row tools">
      <div class="tabs">${['All', ...new Set(air.map(a => a[2]))].map(s => `<button type="button" class="${s === segment ? 'active' : ''}" onclick="segment='${s}';render()">${s}</button>`).join('')}</div>
      <div style="display:flex;gap:10px;align-items:center">
        <div class="view-toggle">
          <button type="button" class="${dirView === 'table' ? 'active' : ''}" onclick="dirView='table';rows()">Table</button>
          <button type="button" class="${dirView === 'gallery' ? 'active' : ''}" onclick="dirView='gallery';rows()">Gallery</button>
        </div>
        ${page === 'home' ? '<a class="more" href="#airlines">All 16 airlines ' + icon('arrow') + '</a>' : ''}
      </div>
    </div>
    <div id="table"></div>`;
}

function rows() {
  if ($('#brief')) $('#brief').style.display = query.trim() ? 'none' : '';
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
          <div class="card-body">
            <div class="row">
              <a class="name" href="#${id}">${logo(id)}${esc(name)} <small>${id}</small></a>
              ${save(id)}
            </div>
            <div><em>${esc(type)}</em> ${h ? `<span class="win-badge ${h.windowStatus === 'open' ? 'win-open' : h.windowStatus === 'closed' ? 'win-closed' : 'win-watch'}">${esc(h.window)}</span>` : ''}</div>
            <small><strong>Bases:</strong> ${esc(hubs)}</small>
            <small><strong>Fleet:</strong> ${esc(fleet)}</small>
            <div class="card-foot">
              ${ext('https://' + url, 'Pilot Jobs', 'more')}
              <button type="button" class="ask-mini" onclick="openDrawerForCarrier('${id}')">Ask AI Desk</button>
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

function news(id) {
  const raw = stories(id);
  const list = newsQuery.trim()
    ? raw.filter(n => (n.title + ' ' + n.source + ' ' + n.id).toLowerCase().includes(newsQuery.trim().toLowerCase()))
    : raw;
  const label = id === 'TOP' ? 'All Major Desks (24/7 Wire)' : id === 'HIRING' ? 'Pilot Hiring & Pathways Desk' : id === 'FLEET' ? 'Fleet, Orders & Routes Desk' : id === 'FAA' ? 'FAA, ROTOR Act & Safety Desk' : (carrier(id)?.[1] || id);

  return `
    <section class="panel pad">
      <div class="row" style="margin-bottom:12px">
        <div>
          <h2>${esc(label)}</h2>
          <p style="margin:4px 0 0">Live RSS + Verified Dec 19, 2026 Broadcast Desk · ${list.length} stories</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          ${statusBadge(id)}
          <div class="view-toggle">
            <button type="button" class="${newsView === 'gallery' ? 'active' : ''}" onclick="newsView='gallery';render()">Infographics</button>
            <button type="button" class="${newsView === 'list' ? 'active' : ''}" onclick="newsView='list';render()">Wire List</button>
          </div>
        </div>
      </div>
      ${newsView === 'gallery'
        ? `<div class="cards-grid" style="margin-top:14px">${list.map((n, i) => articleCard(n, id, raw.indexOf(n))).join('')}</div>`
        : list.map((n) => articleRow(n, id, raw.indexOf(n))).join('')}
      ${!list.length ? '<p>No stories match your filter.</p>' : ''}
    </section>`;
}

function profile([id, name, type, hubs, fleet, url, ref]) {
  const h = hiringInfo(id);
  return `
    <div class="profile">
      <section class="panel pad">
        <div class="row"><h2>${logo(id)} ${id} · ${esc(type)}</h2>${save(id)}</div>
        ${h ? `
          <h4>Dec 19, 2026 Hiring Status</h4>
          <p style="margin:4px 0"><span class="win-badge ${h.windowStatus === 'open' ? 'win-open' : h.windowStatus === 'closed' ? 'win-closed' : 'win-watch'}">${esc(h.window)}</span></p>
          <p style="font-size:12.5px;margin:6px 0">${esc(h.note)}</p>
          <small><strong>Minimums:</strong> ${esc(h.mins)}<br><strong>Pathway:</strong> ${esc(h.pathway)}</small>
        ` : ''}
        <h4>Key Crew Bases / Hubs</h4>${esc(hubs)}
        <h4>Aircraft Families</h4>${esc(fleet)}
        <p>${ext('https://www.airlinepilotcentral.com/airlines/' + ref, 'AirlinePilotCentral Reference')}</p>
        ${ext('https://' + url, 'Official Pilot Careers Portal', 'primary')}
        <button type="button" class="tv-btn ghost" style="width:100%;justify-content:center;padding:10px" onclick="openDrawerForCarrier('${id}')">Ask AI Desk About ${esc(name)}</button>
        <h4>Year 12 Hourly Rates · Jan 2026</h4>
        <p>Aircraft · Captain / First Officer</p>
        ${Object.entries(pay).filter(([, v]) => v[1][id]).map(([k, [i, r]]) => `<p>${ext(pdf + '#page=' + i, k)}<br><b>${r[id].map(money).join(' / ')}</b></p>`).join('') || '<p>Consult carrier agreement for regional/cargo pay tables.</p>'}
      </section>
      <div id="articles">${news(id)}</div>
    </div>`;
}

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
      <p>Projected ${payHorizon}-year base earnings in USD (hourly rate × ${hours} monthly credit hours × 12 × ${payHorizon}). Excludes profit sharing, 401(k) direct contributions (16–18% at majors), overrides, and per diem.</p>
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

// CAREER TOOLKIT & SELF-LIQUIDATING DIGITAL OFFERS VAULT (#offers)
function offersView() {
  const tracks = {
    WN: { name: 'Southwest Destination 225° → Part 135 Bridge (800h) → 737 FO', bridgeHrs: 800, atpHrs: 1500, y1Fo: 118.00, y12Ca: 394.27 },
    UA: { name: 'United Aviate → Regional Partner (1,500h) → United FO', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 125.52, y12Ca: 483.74 },
    DL: { name: 'Delta Propel → Endeavor Air (1,500h) → Delta FO', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 124.00, y12Ca: 483.74 },
    AA: { name: 'Envoy Wholly-Owned (750h CA Pay Rules) → American Flow', bridgeHrs: 1500, atpHrs: 1500, y1Fo: 90.00, y12Ca: 483.74 }
  };
  const tr = tracks[calcTrack] || tracks.WN;
  const remBridge = Math.max(0, tr.bridgeHrs - calcCurrentHrs);
  const remAtp = Math.max(0, tr.atpHrs - calcCurrentHrs);
  const moBridge = Math.ceil(remBridge / Math.max(10, calcMonthlyHrs));
  const moAtp = Math.ceil(remAtp / Math.max(10, calcMonthlyHrs));
  const y1Annual = Math.round(tr.y1Fo * 75 * 12);
  const y12Annual = Math.round(tr.y12Ca * 75 * 12);

  return `
    <div class="calc-layout">
      <section class="panel pad">
        <span class="tv-pill">INTERACTIVE FLIGHT-DECK SIMULATOR</span>
        <h2 style="margin-top:10px">Pilot Pathway &amp; Seniority ROI Calculator</h2>
        <p>Model your exact timeline from current logbook hours to turbine bridge / Part 121 First Officer and Year-12 Captain earnings.</p>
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
        <p>Based on ${calcMonthlyHrs} logged flight hours/month from ${calcCurrentHrs} TT:</p>
        <div class="calc-results" style="margin-top:12px">
          <div class="stat-box">
            <span>${calcTrack === 'WN' ? '800h Turbine Bridge (JSX/135)' : 'Part 121 R-ATP / ATP Entry'}</span>
            <strong>${moBridge} mos</strong>
            <small>${remBridge.toLocaleString('en-US')} hrs remaining</small>
          </div>
          <div class="stat-box">
            <span>1,500h Unrestricted ATP</span>
            <strong>${moAtp} mos</strong>
            <small>${remAtp.toLocaleString('en-US')} hrs remaining</small>
          </div>
          <div class="stat-box">
            <span>Est. Year-1 FO Base (75h/mo)</span>
            <strong>$${y1Annual.toLocaleString('en-US')}/yr</strong>
            <small>${money(tr.y1Fo)}/hr benchmark</small>
          </div>
          <div class="stat-box">
            <span>2026 Y12 Captain Base</span>
            <strong style="color:#fbbf24">$${y12Annual.toLocaleString('en-US')}/yr</strong>
            <small>${money(tr.y12Ca)}/hr ALPA schedule</small>
          </div>
        </div>
      </section>
    </div>

    <h2 style="margin-bottom:14px">FlightDesk Intelligence Briefings &amp; Career Playbooks</h2>
    <div class="cards-grid">
      <article class="offer-card">
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">DAILY 06:00Z WIRE · FREE</span>
          <h3>FlightDesk 06:00Z Morning Pilot Intelligence Brief</h3>
          <p style="font-size:13px;margin:0">Daily 3-minute digest covering FO hiring window openings, fleet deliveries, SWAPA/ALPA contract moves, and regional flow changes before your preflight.</p>
          <form onsubmit="event.preventDefault();subscribeBrief(this)" style="display:flex;gap:8px;margin-top:8px">
            <input type="email" name="email" required placeholder="pilot@flightdesk.tv" style="flex:1" />
            <button type="submit" class="tv-btn">Join Free</button>
          </form>
        </div>
      </article>
      <article class="offer-card">
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">DIGITAL DOSSIER · INSTANT PREVIEW</span>
          <h3>2027 Major Airline Cadet &amp; Pathway Decision Matrix</h3>
          <p style="font-size:13px;margin:0">Side-by-side breakdown of Southwest Destination 225°, United Aviate, Delta Propel, and American Wholly-Owned flow timelines, training footprints, and seniority math.</p>
          <div class="card-foot">
            <strong style="color:#fbbf24">Included in Studio</strong>
            <button type="button" class="tv-btn ghost" onclick="openBriefModal('matrix')">Open Matrix Preview</button>
          </div>
        </div>
      </article>
      <article class="offer-card">
        <div class="card-body">
          <span class="tv-pill" style="align-self:flex-start">CONTRACT PLAYBOOK · INSTANT PREVIEW</span>
          <h3>2026–2027 Part 121 Pay, Reserve &amp; Base Bidding Guide</h3>
          <p style="font-size:13px;margin:0">Plain-English guide to monthly credit hours, 1:2 duty &amp; 1:4 trip rigs, junior base assignments, and commuter quality-of-life rules across US majors &amp; regionals.</p>
          <div class="card-foot">
            <strong style="color:#fbbf24">Included in Studio</strong>
            <button type="button" class="tv-btn ghost" onclick="openBriefModal('bidding')">Open Guide Preview</button>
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
  showToast(`Subscribed ${em} to the 06:00Z FlightDesk Morning Wire`);
}

function openBriefModal(kind) {
  const backdrop = $('#briefModalBackdrop');
  const title = $('#modalTitle');
  const body = $('#modalBody');
  if (!backdrop || !body) return;

  if (kind === 'matrix') {
    title.textContent = '2027 Major Airline Pathway Comparison Matrix';
    body.innerHTML = `
      <p>Verified December 2026 comparison across the four primary US major airline structured pathways:</p>
      <ul style="padding-left:18px;color:#e2e8f0">
        <li><strong>Southwest Destination 225°:</strong> Cadet, University, Military &amp; Employee tracks → partner flight training &amp; Part 135/regional turbine time (e.g., JSX / SkyWest partners) → competitive pathway to Southwest 737 First Officer (Y12 CA $394.27/hr; ~1,100 hires in 2026, matching cadence planned for 2027).</li>
        <li><strong>United Aviate:</strong> Entry from zero time or commercial/CFI → Aviate regional partners (including SkyWest CRJ450/E175 ops) → defined transition to United First Officer ($125.52/hr Y1 FO; FO window Open Dec 19, 2026).</li>
        <li><strong>Delta Propel:</strong> College, Company &amp; Flight Instructor pathways → Endeavor Air wholly-owned regional bridge → qualified path to Delta Air Lines (#1 hirer in 2026 with 1,886 Jan–Oct hires).</li>
        <li><strong>American Wholly-Owned Flow (Envoy / Piedmont / PSA):</strong> Contractual flow-through to American Airlines without an additional mainline technical interview; Envoy offers 50% Pilot Supply premium + Captain pay at 750 Part-121 hours through Dec 31, 2026.</li>
      </ul>`;
  } else {
    title.textContent = '2026–2027 Part 121 Pay, Rigs & Base Bidding Guide';
    body.innerHTML = `
      <p>Key contract levers every aspiring airline pilot should evaluate alongside hourly rates:</p>
      <ul style="padding-left:18px;color:#e2e8f0">
        <li><strong>Credit Hours vs. Block Hours:</strong> Monthly pay equals hourly rate × credited hours (typically 72–85 credit hrs/mo), boosted by <strong>1:2 duty rigs</strong> (1 hr pay per 2 hrs on duty) and <strong>1:4 trip rigs</strong> (1 hr pay per 4 hrs away from base).</li>
        <li><strong>401(k) Direct Contributions:</strong> Major airline contracts contribute 16%–18% directly into pilot retirement accounts on top of base pay—no employee match required.</li>
        <li><strong>Seniority &amp; Base Commuting:</strong> Living in base eliminates unpaid commuting days and crashpads. Check each carrier's junior bases in the <a href="#airlines" onclick="$('#briefModalBackdrop').classList.add('hidden')">Airlines Directory</a> before locking in a regional or mainline target.</li>
      </ul>`;
  }
  backdrop.classList.remove('hidden');
}

const sources = () => `
  <section class="panel pad">
    <h2>Broadcast Data Sources &amp; Live Feed Telemetry</h2>
    <p>FlightDesk TV combines dual-mode live content feeds with verified December 2026 contract and hiring datasets:</p>
    <ul style="padding-left:18px;line-height:1.7;color:#cbd5e1">
      <li><strong>Live Carrier &amp; Topic News Feeds:</strong> Server-side Google News RSS via <code>/api/feed</code> on Vercel/Node, paired with client-side HTTPS CORS live RSS polling and a verified Dec 19, 2026 baseline snapshot across all 16 North American carriers.</li>
      <li><strong>Live Hub Weather Telemetry:</strong> NOAA Aviation Weather Center METAR API on Vercel/Node + real-time CORS Open-Meteo aviation weather across KATL, KDEN, KDFW, KJFK, KLAX, KMIA, KORD, and KSFO.</li>
      <li><strong>December 2026 Pilot Hiring Counts:</strong> FAPA Jan–Oct 2026 hiring totals, ATP Flight School briefings, and Dec 19, 2026 career-page window audits via ${ext('https://aerocorner.com/blog/airlines-hiring-pilots/', 'AeroCorner Dec 19, 2026 Report')}.</li>
      <li><strong>2026 Year-12 Scheduled Hourly Pay:</strong> ${ext(pdf, 'Delta ALPA 2026 Contract Comparison PDF (pp. 27–36)')}.</li>
    </ul>
    <h4>Current Hub Weather Timestamps</h4>
    <p>${(data.WX?.items || []).map(a => `${a[0]} (${a[1]}, ${Math.round(a[2])}°C) · ${stamp(a[3])}`).join('<br>')}</p>
  </section>`;

function render() {
  const a = carrier(page);
  $('nav').innerHTML = Object.entries(routes).map(([k, v]) => `<a class="${page === k || (a && k === 'airlines') ? 'active' : ''}" href="#${k}">${v}</a>`).join('');
  $('.saved').innerHTML = icon('save') + ' Saved ' + (saved.length || '');

  const titles = {
    home: 'FlightDesk TV — 24/7 Live Aviation Broadcast',
    hiring: 'December 2026 Pilot Hiring Radar',
    saved: 'Saved Airlines Watchlist',
    sources: 'Broadcast Sources & Feed Telemetry',
    airlines: 'North American Airline Directory',
    pay: '2026 ALPA Contract Pay Studio',
    news: '24/7 Multi-Carrier Newsroom',
    offers: 'Pilot Career Toolkit & Briefings'
  };
  const title = a?.[1] || titles[page] || routes[page];
  const dir = ['home', 'airlines', 'saved'].includes(page);

  const rightControl = (dir || page === 'hiring')
    ? searchBox(page === 'hiring' ? 'Filter carriers, pathways, open windows…' : 'Search airlines, hubs, aircraft…')
    : page === 'news'
      ? `<div style="display:flex;gap:10px;flex-wrap:wrap">
          <label class="search" style="width:240px">${icon('search')}<input type="search" placeholder="Filter headlines…" value="${esc(newsQuery)}" oninput="newsQuery=this.value;render()"></label>
          <select aria-label="Broadcast Desk" onchange="filter=this.value;render();syncLiveNews(filter,true)">
            <option value="TOP" ${filter === 'TOP' ? 'selected' : ''}>All Major Desks (TOP)</option>
            <option value="HIRING" ${filter === 'HIRING' ? 'selected' : ''}>Pilot Hiring Desk</option>
            <option value="FLEET" ${filter === 'FLEET' ? 'selected' : ''}>Fleet &amp; Routes Desk</option>
            <option value="FAA" ${filter === 'FAA' ? 'selected' : ''}>FAA &amp; Safety Desk</option>
            ${air.map(([id, n]) => `<option value="${id}" ${filter === id ? 'selected' : ''}>${esc(n)} (${id})</option>`).join('')}
          </select>
        </div>`
      : a ? '<a href="#airlines">← All airlines</a>' : '';

  main.innerHTML = `
    <div class="row intro">
      <div>
        <h1>${esc(title)}</h1>
        <span>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · Live Content Feeds &amp; Verified 2026 Career Telemetry</span>
      </div>
      ${rightControl}
    </div>
    ${page === 'home' ? channelTunerHtml() + '<div id="brief"></div><h2>North American Carrier Desk</h2>' : ''}
    ${dir ? directory() : page === 'hiring' ? hiringRadarView() : a ? profile(a) : page === 'pay' ? comparison() : page === 'news' ? '<div id="articles">' + news(filter) + '</div>' : page === 'offers' ? offersView() : sources()}`;

  if (dir) rows();
  if (page === 'home') brief();
  if (page === 'pay') estimate();
}

// DUAL-MODE LIVE WEATHER ENGINE (Vercel /api/feed -> CORS Open-Meteo Live Aviation Hub Telemetry)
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

  // Browser CORS live aviation hub weather via Open-Meteo
  try {
    const lats = HUB_COORDS.map(h => h[1]).join(',');
    const lons = HUB_COORDS.map(h => h[2]).join(',');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,wind_speed_10m,visibility,cloud_cover&wind_speed_unit=kn`;
    const r = await fetch(url, { signal: AbortSignal.timeout(6500) });
    if (!r.ok) throw Error('Open-Meteo status ' + r.status);
    const arr = await r.json();
    const list = Array.isArray(arr) ? arr : [arr];
    const nowIso = new Date().toISOString();
    const items = HUB_COORDS.map(([icao], idx) => {
      const cur = list[idx]?.current || {};
      const temp = Number.isFinite(cur.temperature_2m) ? cur.temperature_2m : 10;
      const visMeters = Number.isFinite(cur.visibility) ? cur.visibility : 16000;
      const visMiles = visMeters / 1609.34;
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

// DUAL-MODE LIVE RSS NEWS ENGINE (Vercel /api/feed -> CORS rss2json Google News RSS -> Dec 19 Verified Wire)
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
          if (!quiet) showToast(`Synced live ${code} broadcast feed`);
          return true;
        }
      }
    } catch {}
  }

  // Client-side CORS RSS poll via rss2json
  try {
    const ch = CHANNELS.find(x => x.key === code);
    const c = carrier(code);
    const q = ch ? ch.rssQuery : c ? `"${c[1]}" airline` : '"Southwest Airlines" OR "Delta Air Lines" OR "United Airlines"';
    const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-US&gl=US&ceid=US:en`;
    const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    const r = await fetch(api, { signal: AbortSignal.timeout(6500) });
    if (!r.ok) throw Error('RSS status ' + r.status);
    const j = await r.json();
    if (j.status !== 'ok' || !Array.isArray(j.items) || !j.items.length) throw Error('No RSS items');

    const incoming = [];
    for (const item of j.items.slice(0, 10)) {
      let rawTitle = String(item.title || '').trim();
      if (!rawTitle || /stock price|price target|shares of|class action/i.test(rawTitle)) continue;
      let source = 'Live Aviation Wire';
      const dashIdx = rawTitle.lastIndexOf(' - ');
      if (dashIdx > 20) {
        source = rawTitle.slice(dashIdx + 3).trim();
        rawTitle = rawTitle.slice(0, dashIdx).trim();
      }
      const matchedCarrier = c ? c[0] : (air.find(([, name]) => rawTitle.toLowerCase().includes(name.split(' ')[0].toLowerCase()))?.[0] || 'WN');
      const pubMs = Date.parse(item.pubDate) || Date.now();
      incoming.push({
        id: matchedCarrier,
        desk: ch && ch.key !== 'TOP' ? ch.key : undefined,
        title: rawTitle,
        source,
        date: pubMs,
        link: item.link || 'https://aerocorner.com/blog/airlines-hiring-pilots/'
      });
    }
    if (incoming.length) {
      mergeIncomingStories(code, incoming);
      online[code] = true;
      refreshVisibleViews(code);
      if (!quiet) showToast(`Live wire synced: +${incoming.length} fresh ${code} headlines`);
      return true;
    }
  } catch {}

  if (!quiet) showToast('Active on verified Dec 19, 2026 live broadcast wire');
  return false;
}

function mergeIncomingStories(code, incoming) {
  const existing = data[code]?.items || [];
  const seen = new Set();
  const combined = [];
  for (const it of [...incoming, ...existing]) {
    const key = it.title.toLowerCase().slice(0, 65);
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(it);
    }
  }
  data[code] = { time: Date.now(), items: combined.slice(0, 28) };
  if (code !== 'TOP') {
    const topExisting = data.TOP?.items || [];
    const topSeen = new Set();
    const topCombined = [];
    for (const it of [...incoming.slice(0, 4), ...topExisting]) {
      const key = it.title.toLowerCase().slice(0, 65);
      if (!topSeen.has(key)) {
        topSeen.add(key);
        topCombined.push(it);
      }
    }
    data.TOP = { time: Date.now(), items: topCombined.slice(0, 32) };
  }
}

function refreshVisibleViews(code) {
  updateChyron();
  if (page === 'home') brief();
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
  showToast(wxOk || newsOk ? 'Live hub weather & aviation RSS feeds synced' : 'Verified Dec 19, 2026 broadcast telemetry active');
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

// Interactive UI listeners
$('#syncBtn')?.addEventListener('click', syncAllFeeds);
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

function boot(v) {
  [air, pay, data, hiring] = v;
  if (!Array.isArray(hiring)) hiring = [];
  weather();
  updateChyron();
  go();
  window.addEventListener('hashchange', go);

  // Immediately kick off live weather & news RSS sync in both Vercel and standalone/Canvas modes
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
