* { box-sizing: border-box; }
:root {
  --bg: #050912;
  --surface: #0b1221;
  --panel: #10192d;
  --line: #1e293b;
  --text: #f8fafc;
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
  padding-bottom: 54px;
  overflow-x: hidden;
}
.sr-anchor { position: absolute; top: 0; width: 1px; height: 1px; pointer-events: none; }
a, button { color: inherit; text-decoration: none; cursor: pointer; }
button, input, select { font: inherit; color: inherit; background: none; border: 0; }
svg { vertical-align: middle; flex: none; }
.hidden { display: none !important; }
.wrap { width: min(1360px, 94%); margin: auto; }

/* TOP NETWORK HEADER */
header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(5, 9, 18, 0.96);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
}
.bar, .brand, nav, .status-cluster, .saved, #clock, .row, .search, .name, .controls, .tabs, .inputs, #wx, #wx a, h2, .more, .primary {
  display: flex;
  align-items: center;
}
.bar { min-height: 64px; gap: 18px; justify-content: space-between; flex-wrap: wrap; padding: 6px 0; }
.brand { font-size: 20px; letter-spacing: -0.7px; font-weight: 900; gap: 8px; }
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
  font-weight: 700;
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
  border: 1px solid rgba(56, 189, 248, 0.45);
  background: rgba(56, 189, 248, 0.12);
  color: #7dd3fc;
  padding: 6px 11px;
  border-radius: 8px;
  font: 700 11px/1 'JetBrains Mono', monospace;
  transition: all 0.15s;
}
.sync-btn:hover { background: var(--sky); color: #050912; }
.on-air {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(239, 68, 68, 0.18);
  border: 1px solid rgba(239, 68, 68, 0.5);
  color: #fecaca;
  padding: 5px 10px;
  border-radius: 999px;
  font: 800 11px/1 'JetBrains Mono', monospace;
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
  font-weight: 700;
}
.saved:hover { border-color: var(--amber); color: var(--amber); }

/* METAR WEATHER STRIP */
.strip { background: #080e1c; border-bottom: 1px solid var(--line); }
#wx {
  overflow: auto;
  scrollbar-width: none;
  white-space: nowrap;
  justify-content: space-between;
  height: 36px;
  font: 600 11px 'JetBrains Mono', monospace;
  gap: 16px;
}
#wx a { gap: 6px; color: #cbd5e1; }
#wx a.wx-live { color: #6ee7b7; font-weight: 800; }
#wx a.wx-snap { color: var(--amber); font-weight: 700; }
#wx b { font-weight: 800; color: #f87171; }
#wx .VFR { color: var(--emerald); }
#wx .MVFR { color: var(--sky); }
#wx .IFR { color: #fb923c; }

/* CHANNEL TUNER */
.channel-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  margin-bottom: 14px;
}
.ch-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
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
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.24), rgba(56, 189, 248, 0.15));
  border-color: var(--amber);
  color: #fff;
}

/* PAGE INTRO & CONTROLS */
.row { justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.intro { margin: 18px 0 14px; }
h1, h2, h3, h4 { margin: 0; }
h1 { font-size: clamp(22px, 2.2vw, 28px); letter-spacing: -0.8px; font-weight: 900; }
h2 { font-size: 19px; letter-spacing: -0.4px; font-weight: 800; gap: 8px; }
.intro span, p, footer, .source, small, .item span, .article span { color: var(--muted); }
.intro span { display: block; margin-top: 3px; font-size: 12.5px; }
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

/* BROADCAST STUDIO + VISUAL RUNDOWN */
#brief, .profile { display: grid; grid-template-columns: 1.58fr 1fr; gap: 18px; margin-bottom: 24px; }
.tv-stage, .panel {
  border-radius: 16px;
  overflow: hidden;
  background: var(--panel);
  border: 1px solid var(--line);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.4);
}
.tv-stage { display: flex; flex-direction: column; background: #070d1a; }
.tv-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: #040811;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.tv-topbar-left, .tv-topbar-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tv-pill {
  font: 800 10px/1 'JetBrains Mono', monospace;
  text-transform: uppercase;
  padding: 5px 8px;
  border-radius: 5px;
  background: var(--amber-soft);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.38);
}
.tv-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  font: 800 12px/1 'Inter', sans-serif;
  background: var(--amber);
  color: #070b12;
  transition: opacity 0.15s;
}
.tv-btn:hover { opacity: 0.92; color: #070b12; }
.tv-btn.ghost {
  background: #131f36;
  color: #e2e8f0;
  border: 1px solid #2b3c58;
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
  background: #070d1a;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
  position: relative;
}
.tv-screen img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s ease; }
.tv-screen img.infographic-fit { object-fit: contain; }
.tv-screen img.kenburns { animation: kbMotion 13s ease-in-out infinite alternate; }
@keyframes kbMotion { 0% { transform: scale(1); } 100% { transform: scale(1.045); } }

.media-mode-switch {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 4;
  display: inline-flex;
  background: rgba(4, 8, 17, 0.86);
  border: 1px solid rgba(56, 189, 248, 0.45);
  border-radius: 7px;
  overflow: hidden;
  backdrop-filter: blur(6px);
}
.media-mode-switch button {
  font: 700 10px/1 'JetBrains Mono', monospace;
  padding: 5px 8px;
  color: #cbd5e1;
}
.media-mode-switch button.active { background: var(--sky); color: #040811; font-weight: 800; }

.cc-strip {
  background: #040811;
  border-bottom: 1px solid var(--line);
  padding: 7px 14px;
  font: 600 11px/1.4 'JetBrains Mono', monospace;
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
  font-size: 9.5px;
  font-weight: 800;
  flex: none;
}

.tv-lower-third {
  padding: 12px 16px;
  background: #060b16;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tv-kicker {
  font: 800 10.5px 'JetBrains Mono', monospace;
  color: var(--sky);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}
.headline {
  display: block;
  font-weight: 800;
  font-size: clamp(16px, 1.45vw, 20px);
  line-height: 1.25;
  color: #fff;
}
.headline:hover { color: #fbbf24; }

/* VISUAL VIDEO CHAPTER THUMBNAIL STRIP */
.chapter-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  padding: 10px 14px 12px;
  background: #050912;
  border-top: 1px solid var(--line);
}
.chapter-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 5px;
  border-radius: 9px;
  background: #0b1222;
  border: 1px solid #1e293b;
  text-align: left;
  transition: all 0.15s;
}
.chapter-card:hover { border-color: #475569; }
.chapter-card.active { border-color: var(--amber); background: rgba(245, 158, 11, 0.12); }
.chapter-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 5px; background: #070d1a; }
.chapter-card span {
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.25;
  color: #e2e8f0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* VISUAL RUNDOWN WIRE WITH THUMBNAILS */
.wire { padding: 0 14px; display: flex; flex-direction: column; max-height: 675px; overflow-y: auto; }
.wire .row { padding: 13px 0; position: sticky; top: 0; background: var(--panel); z-index: 2; border-bottom: 1px solid var(--line); }
.wire h2 svg { color: var(--amber); }
.live {
  font: 700 10px 'JetBrains Mono', monospace;
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.35);
  padding: 4px 9px;
  border-radius: 999px;
}
.snap-pill {
  font: 700 10px 'JetBrains Mono', monospace;
  color: #7dd3fc;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.3);
  padding: 4px 9px;
  border-radius: 999px;
}
.rundown-item {
  display: grid;
  grid-template-columns: 112px 1fr auto;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
  align-items: center;
  cursor: pointer;
}
.rundown-item:hover h3 { color: #fbbf24; }
.rundown-item.current {
  background: rgba(245, 158, 11, 0.1);
  margin: 0 -14px;
  padding: 10px 14px;
  border-left: 3px solid var(--amber);
}
.rundown-thumb {
  width: 112px;
  aspect-ratio: 16 / 9;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid #26354d;
  background: #070d1a;
  position: relative;
}
.rundown-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.rundown-item h3 {
  font-size: 12.5px;
  line-height: 1.3;
  color: #f8fafc;
  font-weight: 700;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.rundown-item span { display: block; font-size: 11px; color: var(--muted); margin-top: 3px; }
.wire .more { padding: 13px 0; justify-content: center; margin-top: auto; }
.more, .primary, .pad a:not(.name), footer a, .intro a, .panel p a { font-weight: 700; color: var(--sky); font-size: 12.5px; gap: 5px; }
.ask-mini {
  font: 700 10.5px 'JetBrains Mono', monospace;
  padding: 5px 9px;
  border-radius: 7px;
  background: var(--amber-soft);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.35);
  white-space: nowrap;
}
.ask-mini:hover { background: var(--amber); color: #070b12; }

/* BLOOMBERG 3-COLUMN VISUAL NEWS MAGAZINE GRID */
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin: 26px 0 14px;
  flex-wrap: wrap;
}
.news-magazine-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(335px, 1fr));
  gap: 18px;
  margin-bottom: 26px;
}
.news-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
  transition: transform 0.16s, border-color 0.16s;
}
.news-card:hover { transform: translateY(-3px); border-color: rgba(245, 158, 11, 0.6); }
.news-card-media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #070d1a;
  border-bottom: 1px solid var(--line);
  overflow: hidden;
}
.news-card-media img { width: 100%; height: 100%; object-fit: contain; display: block; background: #070d1a; }
.news-card-media img.photo-cover { object-fit: cover; }
.metric-pill {
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: rgba(5, 9, 18, 0.88);
  border: 1px solid rgba(245, 158, 11, 0.55);
  color: #fbbf24;
  font: 800 10px/1 'JetBrains Mono', monospace;
  padding: 5px 8px;
  border-radius: 6px;
  backdrop-filter: blur(4px);
}
.photo-toggle-pill {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(5, 9, 18, 0.86);
  border: 1px solid rgba(56, 189, 248, 0.5);
  color: #7dd3fc;
  font: 700 10px/1 'JetBrains Mono', monospace;
  padding: 4px 8px;
  border-radius: 6px;
}
.photo-toggle-pill:hover { background: var(--sky); color: #050912; }
.news-card-body { padding: 15px 17px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.news-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font: 700 10.5px 'JetBrains Mono', monospace;
  color: var(--sky);
  text-transform: uppercase;
}
.carrier-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #e2e8f0;
  font-weight: 700;
}
.carrier-chip img { width: 20px; height: 20px; border-radius: 4px; background: #fff; padding: 1px; object-fit: contain; }
.news-card-body h3 { font-size: 15.5px; line-height: 1.32; font-weight: 800; color: #fff; }
.news-card-body h3:hover { color: #fbbf24; }
.news-card-summary {
  font-size: 12.5px;
  line-height: 1.5;
  color: #cbd5e1;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.news-card-actions {
  margin-top: auto;
  padding-top: 11px;
  border-top: 1px solid rgba(30, 41, 59, 0.8);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
.card-act-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 7px;
  font: 700 11px 'Inter', sans-serif;
  background: #15213a;
  border: 1px solid #263757;
  color: #e2e8f0;
}
.card-act-btn:hover { border-color: var(--amber); color: #fbbf24; }
.card-act-btn.primary-chat {
  background: var(--amber-soft);
  border-color: rgba(245, 158, 11, 0.45);
  color: #fbbf24;
}
.card-act-btn.primary-chat:hover { background: var(--amber); color: #050912; }

/* SECTION VISUAL CONTEXT BANNERS */
.section-banner {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #08101f;
  margin-bottom: 18px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.3);
}
.section-banner img { width: 100%; height: auto; max-height: 230px; object-fit: contain; display: block; margin: auto; }

.spotlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 16px;
  margin-bottom: 26px;
}

/* CARRIER & OFFER VISUAL CARDS */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 16px;
}
.carrier-card, .offer-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.15s, transform 0.15s;
}
.carrier-card:hover, .offer-card:hover { border-color: rgba(245, 158, 11, 0.55); transform: translateY(-2px); }
.card-visual-top { width: 100%; aspect-ratio: 16 / 8; background: #070d1a; border-bottom: 1px solid var(--line); overflow: hidden; }
.card-visual-top img { width: 100%; height: 100%; object-fit: contain; display: block; }
.card-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.card-body h3 { font-size: 15px; line-height: 1.32; color: #fff; }
.card-foot { margin-top: auto; padding-top: 10px; border-top: 1px solid rgba(30, 41, 59, 0.7); display: flex; justify-content: space-between; align-items: center; gap: 8px; }

.view-toggle { display: inline-flex; background: var(--surface); border: 1px solid #26354d; border-radius: 9px; overflow: hidden; }
.view-toggle button { padding: 7px 12px; font-size: 12px; font-weight: 700; color: var(--muted); }
.view-toggle button.active { background: var(--amber); color: #070b12; font-weight: 800; }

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
  font-weight: 700;
  font-size: 12px;
  color: #cbd5e1;
}
.tabs .active, .pad a.primary { color: #070b12; background: var(--amber); border-color: var(--amber); font-weight: 800; }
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
.article { display: flex; gap: 14px; border-top: 1px solid var(--line); padding: 14px 0; align-items: center; justify-content: space-between; }
.article-thumb { width: 148px; aspect-ratio: 16 / 9; border-radius: 9px; overflow: hidden; border: 1px solid #26354d; flex: none; background: #070d1a; }
.article-thumb img { width: 100%; height: 100%; object-fit: contain; display: block; }
.article h3 { color: #f8fafc; font-size: 15px; margin-top: 3px; }
.inputs { gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
.inputs label { font-size: 12px; font-weight: 700; color: #cbd5e1; }
.inputs select, .inputs input[type=number], .inputs input[type=range] { display: block; margin-top: 6px; font-size: 14px; min-width: 185px; }
input[type=range] { accent-color: var(--amber); cursor: pointer; }
.rate { padding: 14px 0; border-top: 1px solid rgba(30, 41, 59, 0.6); }
.rate > div + div { height: 9px; background: linear-gradient(90deg, var(--sky), var(--amber)); border-radius: 999px; margin-top: 8px; }
h4 { font: 700 11px 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.9px; color: var(--amber); margin: 14px 0 5px; }

.calc-layout { display: grid; grid-template-columns: 1.1fr 1fr; gap: 18px; margin-bottom: 22px; }
.calc-results { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.stat-box { background: #0a1120; border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
.stat-box span { display: block; font: 700 10px 'JetBrains Mono', monospace; color: var(--muted); text-transform: uppercase; }
.stat-box strong { display: block; font-size: 22px; font-weight: 800; color: #fff; margin-top: 4px; }
.stat-box small { display: block; font-size: 11.5px; color: var(--sky); margin-top: 3px; }

/* AI DESK + COMMUNITY DISCUSSION DRAWER */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(2, 6, 15, 0.82);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: flex-end;
}
.drawer-backdrop.center-modal { justify-content: center; align-items: center; padding: 16px; }
.modal-card {
  width: min(640px, 100%);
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
  width: min(540px, 100%);
  height: 100%;
  background: #090f1d;
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}
.drawer-head {
  padding: 13px 16px;
  border-bottom: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  background: #050912;
}
.drawer-tag { font: 800 10px 'JetBrains Mono', monospace; color: var(--amber); text-transform: uppercase; letter-spacing: 0.8px; }
.drawer-head h3 { font-size: 14.5px; line-height: 1.3; margin-top: 3px; color: #fff; }
.drawer-close { width: 30px; height: 30px; border-radius: 8px; border: 1px solid #334155; color: #cbd5e1; }
.drawer-graphic { width: 100%; aspect-ratio: 16 / 9; background: #070d1a; border-bottom: 1px solid var(--line); flex: none; }
.drawer-graphic img { width: 100%; height: 100%; object-fit: contain; display: block; }
.drawer-summary-box { padding: 10px 16px; background: #0c1426; border-bottom: 1px solid var(--line); }
.drawer-summary-box p { margin: 0 0 9px; font-size: 12px; line-height: 1.48; color: #cbd5e1; }
.drawer-tab-bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
.drawer-tabs { display: inline-flex; gap: 6px; }
.dtab { padding: 5px 11px; border-radius: 7px; font-size: 11.5px; font-weight: 800; background: #16223b; color: #cbd5e1; }
.dtab.active { background: var(--amber); color: #050912; }
.drawer-pane { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.drawer-messages { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; font-size: 12.5px; }
.msg { max-width: 92%; padding: 10px 13px; border-radius: 12px; line-height: 1.48; }
.msg.ai { align-self: flex-start; background: #111c32; border: 1px solid #1e293b; color: #e2e8f0; }
.msg.user { align-self: flex-end; background: rgba(245, 158, 11, 0.18); border: 1px solid rgba(245, 158, 11, 0.45); color: #fef3c7; }
.drawer-footer { padding: 11px 16px; border-top: 1px solid var(--line); background: #050912; display: flex; flex-direction: column; gap: 8px; }
.drawer-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.drawer-chips button { font-size: 11px; padding: 5px 10px; border-radius: 999px; background: #111a2e; border: 1px solid #26354d; color: #cbd5e1; }
.drawer-chips button:hover { border-color: var(--amber); color: #fbbf24; }
.drawer-form { display: flex; gap: 7px; }
.drawer-form input { flex: 1; background: #111a2e; border: 1px solid #26354d; border-radius: 8px; padding: 8px 11px; font-size: 12px; outline: none; }
.drawer-form input:focus { border-color: var(--amber); }
.drawer-form button { background: var(--amber); color: #070b12; font-weight: 800; padding: 8px 14px; border-radius: 8px; font-size: 12px; }

/* STUDIO TOAST & BOTTOM CHYRON */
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
  .chapter-strip { grid-template-columns: repeat(2, 1fr); }
  .grid, .hiring-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
  .labels { display: none; }
}
