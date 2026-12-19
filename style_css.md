* { box-sizing: border-box; }
:root {
  --bg: #060a13;
  --surface: #0c1322;
  --panel: #111a2e;
  --line: #1e293b;
  --text: #f1f5f9;
  --muted: #94a3b8;
  --amber: #f59e0b;
  --amber-soft: rgba(245, 158, 11, 0.16);
  --sky: #38bdf8;
  --emerald: #10b981;
  --red: #ef4444;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 14px/1.5 'Inter', system-ui, -apple-system, sans-serif;
  padding-bottom: 52px;
  overflow-x: hidden;
}
.sr-anchor { position: absolute; top: 0; width: 1px; height: 1px; pointer-events: none; }
a, button { color: inherit; text-decoration: none; cursor: pointer; }
button, input, select { font: inherit; color: inherit; background: none; border: 0; }
svg { vertical-align: middle; flex: none; }
.hidden { display: none !important; }
.wrap { width: min(1340px, 94%); margin: auto; }

/* TOP NETWORK HEADER */
header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(6, 10, 19, 0.96);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.bar, .brand, nav, .status-cluster, .saved, #clock, .row, .search, .name, .controls, .tabs, .inputs, #wx, #wx a, h2, .more, .primary {
  display: flex;
  align-items: center;
}
.bar { min-height: 64px; gap: 18px; justify-content: space-between; flex-wrap: wrap; padding: 6px 0; }
.brand { font-size: 20px; letter-spacing: -0.7px; font-weight: 800; gap: 8px; }
.tv-badge {
  background: var(--red);
  color: #fff;
  font: 800 10px/1 'JetBrains Mono', monospace;
  padding: 4px 7px;
  border-radius: 4px;
  letter-spacing: 0.8px;
}
nav { gap: 18px; overflow-x: auto; scrollbar-width: none; }
nav a {
  display: inline-flex;
  align-items: center;
  padding: 10px 2px;
  font-weight: 600;
  font-size: 13px;
  color: var(--muted);
  border-bottom: 3px solid transparent;
  white-space: nowrap;
  transition: color 0.15s;
}
nav a:hover { color: #fff; }
nav .active { border-bottom-color: var(--amber); color: #fff; }
.status-cluster { gap: 10px; margin-left: auto; flex-wrap: wrap; }
.sync-btn {
  border: 1px solid rgba(56, 189, 248, 0.4);
  background: rgba(56, 189, 248, 0.12);
  color: #7dd3fc;
  padding: 6px 11px;
  border-radius: 8px;
  font: 700 11px/1 'JetBrains Mono', monospace;
  transition: all 0.15s;
}
.sync-btn:hover { background: var(--sky); color: #060a13; }
.on-air {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(239, 68, 68, 0.16);
  border: 1px solid rgba(239, 68, 68, 0.45);
  color: #fca5a5;
  padding: 5px 10px;
  border-radius: 999px;
  font: 700 11px/1 'JetBrains Mono', monospace;
  letter-spacing: 0.7px;
}
.pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--red);
  box-shadow: 0 0 8px var(--red);
  animation: blink 1.2s infinite;
}
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
#clock { font: 600 11.5px 'JetBrains Mono', monospace; gap: 6px; color: #cbd5e1; }
.saved {
  gap: 6px;
  border: 1px solid #334155;
  background: var(--surface);
  padding: 6px 11px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
}
.saved:hover { border-color: var(--amber); color: var(--amber); }

/* METAR WEATHER STRIP */
.strip { background: #090f1d; border-bottom: 1px solid var(--line); }
#wx {
  overflow: auto;
  scrollbar-width: none;
  white-space: nowrap;
  justify-content: space-between;
  height: 38px;
  font: 500 11px 'JetBrains Mono', monospace;
  gap: 16px;
}
#wx a { gap: 6px; color: #cbd5e1; }
#wx a.wx-live { color: #6ee7b7; font-weight: 800; }
#wx a.wx-snap { color: var(--amber); font-weight: 700; }
#wx b { font-weight: 700; color: #f87171; }
#wx .VFR { color: var(--emerald); }
#wx .MVFR { color: var(--sky); }
#wx .IFR { color: #fb923c; }

/* CHANNEL TUNER & KPI BAR */
.channel-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  margin-bottom: 14px;
  padding-bottom: 2px;
}
.ch-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid #22314a;
  color: #cbd5e1;
  font-weight: 700;
  font-size: 12px;
  white-space: nowrap;
  transition: all 0.15s;
}
.ch-btn small { font: 800 10px 'JetBrains Mono', monospace; color: var(--amber); }
.ch-btn:hover { border-color: var(--amber); color: #fff; }
.ch-btn.active {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.22), rgba(56, 189, 248, 0.14));
  border-color: var(--amber);
  color: #fff;
  box-shadow: 0 4px 14px rgba(245, 158, 11, 0.15);
}

.kpi-ribbon {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(195px, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}
.kpi-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 15px;
}
.kpi-card span { display: block; font: 700 10px 'JetBrains Mono', monospace; color: var(--muted); text-transform: uppercase; letter-spacing: 0.7px; }
.kpi-card strong { display: block; font-size: 20px; font-weight: 800; color: #fff; margin-top: 3px; }
.kpi-card small { display: block; font-size: 11.5px; color: var(--emerald); margin-top: 2px; }

/* PAGE INTRO & CONTROLS */
.row { justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.intro { margin: 20px 0 14px; }
h1, h2, h3, h4 { margin: 0; }
h1 { font-size: clamp(22px, 2.3vw, 28px); letter-spacing: -0.8px; font-weight: 800; }
h2 { font-size: 18px; letter-spacing: -0.4px; font-weight: 800; gap: 8px; }
.intro span, p, footer, .source, small, .item span, .article span { color: var(--muted); }
.intro span { display: block; margin-top: 3px; font-size: 13px; }
.search, select, input[type=number], input[type=email] {
  border: 1px solid #26354d;
  border-radius: 9px;
  background: var(--surface);
  padding: 9px 13px;
  color: var(--text);
}
.search { width: min(320px, 100%); gap: 9px; font-size: 13px; }
.search input { width: 100%; outline: none; }
.search:focus-within, select:focus, input[type=number]:focus, input[type=email]:focus { border-color: var(--amber); outline: none; }

/* BROADCAST STAGE + RUNDOWN */
#brief, .profile { display: grid; grid-template-columns: 1.62fr 1fr; gap: 18px; margin-bottom: 26px; }
.tv-stage, .panel {
  border-radius: 16px;
  overflow: hidden;
  background: var(--panel);
  border: 1px solid var(--line);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}
.tv-stage { display: flex; flex-direction: column; background: #080e1b; }
.tv-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 15px;
  background: #050912;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.tv-topbar-left, .tv-topbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tv-pill {
  font: 700 10px/1 'JetBrains Mono', monospace;
  text-transform: uppercase;
  padding: 5px 8px;
  border-radius: 5px;
  background: var(--amber-soft);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.35);
}
.tv-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  font: 700 12px/1 'Inter', sans-serif;
  background: var(--amber);
  color: #070b12;
  transition: opacity 0.15s;
}
.tv-btn:hover { opacity: 0.92; color: #070b12; }
.tv-btn.ghost {
  background: #141f35;
  color: #e2e8f0;
  border: 1px solid #2a3a54;
}
.tv-btn.ghost:hover { border-color: var(--sky); color: var(--sky); }
.speed-btn {
  font: 700 10.5px/1 'JetBrains Mono', monospace;
  padding: 6px 8px;
  border-radius: 7px;
  background: #111a2e;
  border: 1px solid #2a3a54;
  color: #cbd5e1;
}
.speed-btn:hover { border-color: var(--amber); color: var(--amber); }
.eq { display: inline-flex; align-items: flex-end; gap: 2px; height: 14px; padding: 0 4px; }
.eq i {
  display: block;
  width: 3px;
  background: var(--amber);
  border-radius: 2px;
  height: 30%;
  animation: eqAnim 0.7s ease-in-out infinite;
}
.eq.paused i { animation-play-state: paused; height: 28% !important; }
@keyframes eqAnim { 0%, 100% { height: 25%; } 50% { height: 100%; } }

.tv-screen {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #080f1e;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
  position: relative;
}
.tv-screen img { width: 100%; height: 100%; object-fit: contain; display: block; }
.cc-strip {
  background: #040811;
  border-bottom: 1px solid var(--line);
  padding: 7px 16px;
  font: 600 11.5px/1.4 'JetBrains Mono', monospace;
  color: #e2e8f0;
  display: flex;
  align-items: center;
  gap: 8px;
}
.cc-badge {
  background: #1e293b;
  color: #fbbf24;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 800;
  flex: none;
}

.tv-lower-third {
  padding: 14px 18px;
  background: #070c17;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.tv-kicker {
  font: 700 11px 'JetBrains Mono', monospace;
  color: var(--sky);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}
.headline {
  display: block;
  font-weight: 800;
  font-size: clamp(17px, 1.6vw, 22px);
  line-height: 1.26;
  color: #fff;
}
.headline:hover { color: #fbbf24; }
.tv-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 1px solid rgba(30, 41, 59, 0.8);
}
.controls { gap: 7px; }
.controls button {
  border: 1px solid #334155;
  background: #0e1729;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #cbd5e1;
}
.controls button:hover { border-color: var(--amber); color: var(--amber); }
.controls .dot { width: 8px; height: 8px; border-radius: 999px; background: #334155; border: 0; }
.controls .dot.active { width: 24px; background: var(--amber); }

/* RUNDOWN WIRE PANEL */
.wire { padding: 0 18px; display: flex; flex-direction: column; max-height: 620px; overflow-y: auto; }
.wire .row { padding: 14px 0; position: sticky; top: 0; background: var(--panel); z-index: 2; border-bottom: 1px solid var(--line); }
.wire h2 svg { color: var(--amber); }
.live {
  font: 700 10.5px 'JetBrains Mono', monospace;
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.35);
  padding: 4px 9px;
  border-radius: 999px;
}
.snap-pill {
  font: 700 10.5px 'JetBrains Mono', monospace;
  color: #7dd3fc;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.3);
  padding: 4px 9px;
  border-radius: 999px;
}
.item, .article {
  display: flex;
  gap: 12px;
  border-top: 1px solid var(--line);
  padding: 12px 0;
  align-items: flex-start;
  justify-content: space-between;
}
.item:first-of-type { border-top: 0; }
.item { cursor: pointer; }
.item:hover h3, .article:hover h3 { color: #fbbf24; }
.item.current { background: rgba(245, 158, 11, 0.09); margin: 0 -18px; padding: 12px 18px; border-left: 3px solid var(--amber); }
.item time { font: 700 11px 'JetBrains Mono', monospace; color: var(--amber); flex: none; margin-top: 2px; }
.item h3 { font-size: 13px; line-height: 1.34; color: #f8fafc; font-weight: 700; }
.item span, .article span { display: block; font-size: 11.5px; margin-top: 4px; }
.wire .more { border-top: 1px solid var(--line); padding: 14px 0; justify-content: center; margin-top: auto; }
.more, .primary, .pad a:not(.name), footer a, .intro a, .panel p a { font-weight: 600; color: var(--sky); font-size: 13px; gap: 5px; }
.ask-mini {
  font: 700 11px 'JetBrains Mono', monospace;
  padding: 5px 9px;
  border-radius: 7px;
  background: var(--amber-soft);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.35);
  white-space: nowrap;
  flex: none;
}
.ask-mini:hover { background: var(--amber); color: #070b12; }

/* GALLERY & VIEW SWITCHERS */
.view-toggle { display: inline-flex; background: var(--surface); border: 1px solid #26354d; border-radius: 9px; overflow: hidden; }
.view-toggle button { padding: 7px 12px; font-size: 12px; font-weight: 600; color: var(--muted); }
.view-toggle button.active { background: var(--amber); color: #070b12; font-weight: 800; }

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 16px;
}
.story-card, .carrier-card, .offer-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.15s, transform 0.15s;
}
.story-card:hover, .carrier-card:hover, .offer-card:hover { border-color: rgba(245, 158, 11, 0.55); transform: translateY(-2px); }
.story-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: contain; background: #070d1a; border-bottom: 1px solid var(--line); }
.card-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.card-body h3 { font-size: 15px; line-height: 1.32; color: #fff; }
.card-foot { margin-top: auto; padding-top: 10px; border-top: 1px solid rgba(30, 41, 59, 0.7); display: flex; justify-content: space-between; align-items: center; gap: 8px; }

/* HIRING STATUS BADGES */
.win-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  border-radius: 999px;
  font: 700 10.5px 'JetBrains Mono', monospace;
  white-space: nowrap;
}
.win-open { background: rgba(16, 185, 129, 0.16); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.4); }
.win-closed { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.35); }
.win-watch { background: rgba(245, 158, 11, 0.16); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.35); }

/* DIRECTORY & HIRING TABLES */
.tools { margin: 14px 0; }
.tabs { gap: 8px; overflow: auto; scrollbar-width: none; }
.tabs button {
  padding: 7px 14px;
  border: 1px solid #26354d;
  border-radius: 999px;
  white-space: nowrap;
  background: var(--surface);
  font-weight: 600;
  font-size: 12px;
  color: #cbd5e1;
}
.tabs .active, .pad a.primary { color: #070b12; background: var(--amber); border-color: var(--amber); font-weight: 700; }
.grid {
  display: grid;
  grid-template-columns: 1.55fr 0.75fr 1.1fr 1.35fr 0.75fr 36px;
  align-items: center;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line);
  font-size: 13px;
  gap: 10px;
}
.hiring-grid {
  display: grid;
  grid-template-columns: 1.45fr 0.85fr 0.7fr 1.15fr 0.85fr 1.35fr;
  align-items: center;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line);
  font-size: 13px;
  gap: 10px;
}
.grid:last-child, .hiring-grid:last-child { border: 0; }
.grid:hover:not(.labels), .hiring-grid:hover:not(.labels) { background: rgba(30, 41, 59, 0.45); }
.labels { background: #0a101d; color: var(--muted); text-transform: uppercase; font: 700 10.5px 'JetBrains Mono', monospace; letter-spacing: 0.8px; }
.name { font-size: 14px; gap: 10px; font-weight: 700; color: #fff; }
.name small { font: 600 11px 'JetBrains Mono', monospace; color: var(--amber); }
.name img { width: 28px; height: 28px; object-fit: contain; border-radius: 6px; background: #fff; padding: 2px; }
em { background: rgba(56, 189, 248, 0.14); color: #7dd3fc; padding: 4px 8px; border-radius: 5px; font: 600 11px 'JetBrains Mono', monospace; font-style: normal; }
.mark { color: #64748b; padding: 6px; }
.on svg { fill: var(--amber); color: var(--amber); }

/* PROFILE, PAY & CAREER TOOLKIT */
.pad { padding: 22px; line-height: 1.6; }
.profile { grid-template-columns: 1fr 1.65fr; align-items: start; }
.primary { padding: 11px; border-radius: 8px; justify-content: center; margin: 12px 0; }
.article { padding: 15px 0; }
.article h3 { color: #f8fafc; font-size: 15.5px; margin-top: 4px; }
.inputs { gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
.inputs label { font-size: 12px; font-weight: 700; color: #cbd5e1; }
.inputs select, .inputs input[type=number], .inputs input[type=range] { display: block; margin-top: 6px; font-size: 14px; min-width: 185px; }
input[type=range] { accent-color: var(--amber); cursor: pointer; }
.rate { padding: 14px 0; border-top: 1px solid rgba(30, 41, 59, 0.6); }
.rate > div + div { height: 9px; background: linear-gradient(90deg, var(--sky), var(--amber)); border-radius: 999px; margin-top: 8px; }
#table p { padding: 16px; }
h4 { font: 700 11px 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.9px; color: var(--amber); margin: 14px 0 5px; }

.calc-layout { display: grid; grid-template-columns: 1.1fr 1fr; gap: 18px; margin-bottom: 22px; }
.calc-results { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.stat-box { background: #0a1120; border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
.stat-box span { display: block; font: 700 10px 'JetBrains Mono', monospace; color: var(--muted); text-transform: uppercase; }
.stat-box strong { display: block; font-size: 22px; font-weight: 800; color: #fff; margin-top: 4px; }
.stat-box small { display: block; font-size: 11.5px; color: var(--sky); margin-top: 3px; }

/* AI DESK DRAWER & MODAL */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(2, 6, 15, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: flex-end;
}
.drawer-backdrop.center-modal { justify-content: center; align-items: center; padding: 16px; }
.modal-card {
  width: min(620px, 100%);
  max-height: 88vh;
  background: #0b1222;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.modal-body { padding: 18px 20px; overflow-y: auto; font-size: 13.5px; line-height: 1.6; }
.drawer-panel {
  width: min(520px, 100%);
  height: 100%;
  background: #0a101e;
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}
.drawer-head {
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  background: #060a13;
}
.drawer-tag {
  font: 700 10px 'JetBrains Mono', monospace;
  color: var(--amber);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}
.drawer-head h3 { font-size: 15px; line-height: 1.3; margin-top: 4px; color: #fff; }
.drawer-close {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid #334155;
  color: #cbd5e1;
}
.drawer-graphic { width: 100%; aspect-ratio: 16 / 9; background: #080f1e; border-bottom: 1px solid var(--line); flex: none; }
.drawer-graphic img { width: 100%; height: 100%; object-fit: contain; display: block; }
.drawer-meta {
  padding: 8px 18px;
  font: 600 11px 'JetBrains Mono', monospace;
  color: var(--muted);
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  background: #0d1526;
}
.drawer-meta a { color: var(--sky); }
.drawer-messages { flex: 1; overflow-y: auto; padding: 14px 18px; display: flex; flex-direction: column; gap: 10px; font-size: 12.5px; }
.msg { max-width: 92%; padding: 10px 13px; border-radius: 12px; line-height: 1.48; }
.msg.ai { align-self: flex-start; background: #121c31; border: 1px solid #1e293b; color: #e2e8f0; }
.msg.user { align-self: flex-end; background: rgba(245, 158, 11, 0.18); border: 1px solid rgba(245, 158, 11, 0.45); color: #fef3c7; }
.drawer-footer { padding: 12px 18px; border-top: 1px solid var(--line); background: #060a13; display: flex; flex-direction: column; gap: 8px; }
.drawer-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.drawer-chips button {
  font-size: 11px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #111a2e;
  border: 1px solid #26354d;
  color: #cbd5e1;
}
.drawer-chips button:hover { border-color: var(--amber); color: #fbbf24; }
.drawer-form { display: flex; gap: 8px; }
.drawer-form input {
  flex: 1;
  background: #111a2e;
  border: 1px solid #26354d;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 12.5px;
  outline: none;
}
.drawer-form input:focus { border-color: var(--amber); }
.drawer-form button {
  background: var(--amber);
  color: #070b12;
  font-weight: 800;
  padding: 9px 16px;
  border-radius: 8px;
  font-size: 12.5px;
}

/* STUDIO TOAST */
.studio-toast {
  position: fixed;
  bottom: 50px;
  right: 18px;
  z-index: 55;
  background: #0f1b33;
  border: 1px solid var(--sky);
  color: #e0f2fe;
  padding: 10px 15px;
  border-radius: 10px;
  font: 600 12px 'JetBrains Mono', monospace;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
}

/* BOTTOM 24/7 CHYRON TICKER */
.chyron-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 36px;
  z-index: 45;
  background: #04070e;
  border-top: 1px solid var(--amber);
  display: flex;
  align-items: center;
  font: 600 11.5px 'JetBrains Mono', monospace;
}
.chyron-label {
  background: var(--amber);
  color: #070b12;
  font-weight: 800;
  padding: 0 14px;
  height: 100%;
  display: grid;
  place-items: center;
  flex: none;
  letter-spacing: 0.7px;
}
.chyron-track-wrap { flex: 1; overflow: hidden; white-space: nowrap; }
.chyron-track { display: inline-flex; animation: chyronScroll 55s linear infinite; }
.chyron-track-wrap:hover .chyron-track { animation-play-state: paused; }
.chyron-item { display: inline-flex; align-items: center; gap: 8px; padding: 0 22px; color: #e2e8f0; }
.chyron-item b { color: var(--amber); }
.chyron-item i { color: var(--muted); font-style: normal; }
@keyframes chyronScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

footer { padding: 28px 0 20px; border-top: 1px solid var(--line); margin-top: 32px; font-size: 12.5px; }

@media (max-width: 960px) {
  #brief, .profile, .calc-layout { grid-template-columns: 1fr; }
  .grid, .hiring-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
  .labels { display: none; }
}
