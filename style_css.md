* { box-sizing: border-box; }
:root {
  --bg: #050912;
  --surface: #0b1323;
  --panel: #101a2f;
  --line: #22314c;
  --text: #f8fafc;
  --body-text: #e2e8f0;
  --muted: #b0c0d8;
  --amber: #f59e0b;
  --amber-soft: rgba(245, 158, 11, 0.18);
  --sky: #38bdf8;
  --emerald: #10b981;
  --red: #ef4444;
}
html { font-size: 16px; -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font: 16px/1.62 'Inter', system-ui, -apple-system, sans-serif;
  padding-bottom: 62px;
  overflow-x: hidden;
}
.sr-anchor { position: absolute; top: 0; width: 1px; height: 1px; pointer-events: none; }
a, button { color: inherit; text-decoration: none; cursor: pointer; }
button, input, select { font: inherit; color: inherit; background: none; border: 0; }
svg { vertical-align: middle; flex: none; }
.hidden { display: none !important; }
.wrap { width: min(1380px, 94%); margin: auto; }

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
.bar { min-height: 70px; gap: 18px; justify-content: space-between; flex-wrap: wrap; padding: 8px 0; }
.brand { font-size: 22px; letter-spacing: -0.6px; font-weight: 900; gap: 9px; }
.tv-badge {
  background: var(--red);
  color: #fff;
  font: 800 13px/1 'JetBrains Mono', monospace;
  padding: 5px 9px;
  border-radius: 5px;
  letter-spacing: 0.6px;
}
nav { gap: 20px; overflow-x: auto; scrollbar-width: none; }
nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 10px 4px;
  font-weight: 700;
  font-size: 15.5px;
  color: var(--muted);
  border-bottom: 3px solid transparent;
  white-space: nowrap;
  transition: color 0.15s;
}
nav a:hover { color: #fff; }
nav .active { border-bottom-color: var(--amber); color: #fff; }
.status-cluster { gap: 10px; margin-left: auto; flex-wrap: wrap; }
.sync-btn {
  min-height: 40px;
  border: 1px solid rgba(56, 189, 248, 0.48);
  background: rgba(56, 189, 248, 0.14);
  color: #bae6fd;
  padding: 8px 14px;
  border-radius: 9px;
  font: 700 13.5px/1 'JetBrains Mono', monospace;
}
.sync-btn:hover { background: var(--sky); color: #050912; }
.on-air {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  background: rgba(239, 68, 68, 0.18);
  border: 1px solid rgba(239, 68, 68, 0.5);
  color: #fecaca;
  padding: 7px 13px;
  border-radius: 999px;
  font: 800 13px/1 'JetBrains Mono', monospace;
}
.pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--red);
  box-shadow: 0 0 8px var(--red);
  animation: blink 1.2s infinite;
}
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
#clock { font: 700 14px 'JetBrains Mono', monospace; gap: 7px; color: #f1f5f9; white-space: nowrap; }
.saved {
  min-height: 40px;
  gap: 7px;
  border: 1px solid #334155;
  background: var(--surface);
  padding: 8px 14px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 700;
}
.saved:hover { border-color: var(--amber); color: var(--amber); }

/* METAR WEATHER STRIP */
.strip { background: #08101f; border-bottom: 1px solid var(--line); }
#wx {
  overflow: auto;
  scrollbar-width: none;
  white-space: nowrap;
  justify-content: space-between;
  min-height: 44px;
  font: 600 13.5px 'JetBrains Mono', monospace;
  gap: 20px;
  padding: 4px 0;
}
#wx a { gap: 7px; color: #e2e8f0; }
#wx a.wx-live { color: #6ee7b7; font-weight: 800; }
#wx a.wx-snap { color: var(--amber); font-weight: 800; }
#wx b { font-weight: 800; color: #f87171; }
#wx .VFR { color: var(--emerald); }
#wx .MVFR { color: var(--sky); }
#wx .IFR { color: #fb923c; }

/* LIVE HUMAN STUDIO AUDIO BAR */
.audio-bar {
  background: linear-gradient(90deg, #0b172e, #15223d);
  border-bottom: 1px solid var(--amber);
  padding: 10px 0;
}
.audio-bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.audio-meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.audio-meta strong { font-size: 15px; color: #fff; }
.audio-controls { display: flex; align-items: center; gap: 10px; flex: 1; max-width: 460px; }
.audio-controls input[type=range] { flex: 1; min-width: 110px; accent-color: var(--amber); }
#audioTimeLbl { font: 700 13.5px 'JetBrains Mono', monospace; color: #fde68a; min-width: 45px; }

/* CHANNEL TUNER */
.channel-bar {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  margin-bottom: 18px;
  padding-bottom: 4px;
}
.ch-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 11px;
  background: var(--surface);
  border: 1px solid #263754;
  color: #e2e8f0;
  font-weight: 700;
  font-size: 14.5px;
  white-space: nowrap;
  transition: all 0.15s;
}
.ch-btn small { font: 800 13px 'JetBrains Mono', monospace; color: var(--amber); }
.ch-btn:hover { border-color: var(--amber); color: #fff; }
.ch-btn.active {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(56, 189, 248, 0.16));
  border-color: var(--amber);
  color: #fff;
}

/* PAGE INTRO & CONTROLS */
.row { justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.intro { margin: 22px 0 16px; }
h1, h2, h3, h4 { margin: 0; }
h1 { font-size: clamp(24px, 2.8vw, 34px); letter-spacing: -0.7px; font-weight: 900; line-height: 1.2; }
h2 { font-size: clamp(20px, 2vw, 24px); letter-spacing: -0.4px; font-weight: 800; gap: 9px; line-height: 1.28; }
.intro span, p, footer, .source, small, .item span, .article span { color: var(--muted); }
.intro span { display: block; margin-top: 5px; font-size: 15px; }
.meta-text { font: 600 13.5px 'JetBrains Mono', monospace; color: var(--muted); }
.source-link { font: 700 14.5px 'Inter', sans-serif; color: var(--sky); }
.search, select, input[type=number], input[type=email] {
  min-height: 44px;
  border: 1px solid #2b3d5b;
  border-radius: 10px;
  background: var(--surface);
  padding: 10px 15px;
  color: var(--text);
  font-size: 15px;
}
.search { width: min(360px, 100%); gap: 10px; }
.search input { width: 100%; outline: none; font-size: 15px; }
.search:focus-within, select:focus, input[type=number]:focus, input[type=email]:focus { border-color: var(--amber); outline: none; }

/* BROADCAST STUDIO + VISUAL RUNDOWN */
#brief, .profile { display: grid; grid-template-columns: 1.52fr 1fr; gap: 20px; margin-bottom: 28px; }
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
  padding: 12px 16px;
  background: #040811;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.tv-topbar-left, .tv-topbar-right { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
.tv-pill {
  font: 800 13px/1.1 'JetBrains Mono', monospace;
  text-transform: uppercase;
  padding: 6px 10px;
  border-radius: 6px;
  background: var(--amber-soft);
  color: #fcd34d;
  border: 1px solid rgba(245, 158, 11, 0.42);
}
.tv-btn {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 9px;
  font: 800 14.5px/1 'Inter', sans-serif;
  background: var(--amber);
  color: #070b12;
  transition: opacity 0.15s;
}
.tv-btn:hover { opacity: 0.92; color: #070b12; }
.tv-btn.ghost {
  background: #14223b;
  color: #f1f5f9;
  border: 1px solid #2e4163;
}
.tv-btn.ghost:hover { border-color: var(--sky); color: var(--sky); }
.speed-btn {
  min-height: 40px;
  font: 700 13.5px/1 'JetBrains Mono', monospace;
  padding: 8px 11px;
  border-radius: 8px;
  background: #111b30;
  border: 1px solid #2d3f5e;
  color: #e2e8f0;
}
.eq { display: inline-flex; align-items: flex-end; gap: 3px; height: 18px; padding: 0 4px; }
.eq i {
  display: block;
  width: 3.5px;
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
.tv-screen img, .tv-screen iframe { width: 100%; height: 100%; border: 0; display: block; }
.tv-screen img { object-fit: cover; transition: transform 0.6s ease; }
.tv-screen img.infographic-fit { object-fit: contain; }
.tv-screen img.kenburns { animation: kbMotion 14s ease-in-out infinite alternate; }
@keyframes kbMotion { 0% { transform: scale(1); } 100% { transform: scale(1.05); } }

.media-mode-switch {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 5;
  display: inline-flex;
  background: rgba(4, 8, 17, 0.9);
  border: 1px solid rgba(56, 189, 248, 0.55);
  border-radius: 9px;
  overflow: hidden;
  backdrop-filter: blur(8px);
}
.media-mode-switch button {
  min-height: 36px;
  font: 700 13px/1 'Inter', sans-serif;
  padding: 7px 12px;
  color: #e2e8f0;
}
.media-mode-switch button.active { background: var(--amber); color: #050912; font-weight: 800; }

.play-video-overlay {
  position: absolute;
  bottom: 12px;
  right: 12px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(239, 68, 68, 0.92);
  color: #fff;
  padding: 8px 13px;
  border-radius: 9px;
  font: 800 13.5px/1 'Inter', sans-serif;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.5);
}
.play-video-overlay:hover { background: #dc2626; }

.cc-strip {
  background: #040811;
  border-bottom: 1px solid var(--line);
  padding: 11px 16px;
  font: 500 15px/1.55 'Inter', sans-serif;
  color: #f1f5f9;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.cc-badge {
  background: #1e293b;
  color: #fcd34d;
  padding: 4px 8px;
  border-radius: 5px;
  font: 800 12.5px/1 'JetBrains Mono', monospace;
  flex: none;
  margin-top: 3px;
}

.tv-lower-third {
  padding: 15px 18px;
  background: #060b16;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.tv-kicker {
  font: 800 13.5px 'JetBrains Mono', monospace;
  color: var(--sky);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.headline {
  display: block;
  font-weight: 800;
  font-size: clamp(19px, 1.8vw, 24px);
  line-height: 1.3;
  color: #fff;
}
.headline:hover { color: #fbbf24; }

/* VISUAL VIDEO CHAPTER THUMBNAIL STRIP */
.chapter-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding: 12px 16px 14px;
  background: #050912;
  border-top: 1px solid var(--line);
}
.chapter-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 7px;
  border-radius: 10px;
  background: #0b1324;
  border: 1px solid #22324f;
  text-align: left;
  transition: all 0.15s;
}
.chapter-card:hover { border-color: #475569; }
.chapter-card.active { border-color: var(--amber); background: rgba(245, 158, 11, 0.14); }
.chapter-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 6px; background: #070d1a; }
.chapter-card span {
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.32;
  color: #f1f5f9;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* VISUAL RUNDOWN WIRE WITH REAL PHOTO THUMBNAILS */
.wire { padding: 0 16px; display: flex; flex-direction: column; max-height: 760px; overflow-y: auto; }
.wire .row { padding: 15px 0; position: sticky; top: 0; background: var(--panel); z-index: 2; border-bottom: 1px solid var(--line); }
.wire h2 svg { color: var(--amber); }
.live {
  font: 700 13px 'JetBrains Mono', monospace;
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.16);
  border: 1px solid rgba(16, 185, 129, 0.38);
  padding: 5px 11px;
  border-radius: 999px;
}
.snap-pill {
  font: 700 13px 'JetBrains Mono', monospace;
  color: #bae6fd;
  background: rgba(56, 189, 248, 0.15);
  border: 1px solid rgba(56, 189, 248, 0.35);
  padding: 5px 11px;
  border-radius: 999px;
}
.rundown-item {
  display: grid;
  grid-template-columns: 124px 1fr auto;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  align-items: center;
  cursor: pointer;
}
.rundown-item:hover h3 { color: #fbbf24; }
.rundown-item.current {
  background: rgba(245, 158, 11, 0.11);
  margin: 0 -16px;
  padding: 13px 16px;
  border-left: 4px solid var(--amber);
}
.rundown-thumb {
  width: 124px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2b3d5d;
  background: #070d1a;
  position: relative;
}
.rundown-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.rundown-item h3 {
  font-size: 15px;
  line-height: 1.36;
  color: #f8fafc;
  font-weight: 700;
}
.rundown-item span { display: block; font-size: 13.5px; color: var(--muted); margin-top: 4px; }
.wire .more { padding: 15px 0; justify-content: center; margin-top: auto; font-size: 15px; }
.more, .primary, .pad a:not(.name), footer a, .intro a, .panel p a { font-weight: 700; color: var(--sky); font-size: 15px; gap: 6px; }
.ask-mini {
  min-height: 38px;
  font: 700 13.5px 'Inter', sans-serif;
  padding: 7px 12px;
  border-radius: 8px;
  background: var(--amber-soft);
  color: #fcd34d;
  border: 1px solid rgba(245, 158, 11, 0.4);
  white-space: nowrap;
}
.ask-mini:hover { background: var(--amber); color: #070b12; }

/* LIVE VIDEO STREAMS DESK */
.video-streams-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  margin-bottom: 28px;
}
.video-stream-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.16s, border-color 0.16s;
}
.video-stream-card:hover { transform: translateY(-3px); border-color: var(--red); }
.video-thumb-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #000; }
.video-thumb-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
.video-play-circle {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.92);
  color: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.55);
}
.live-stream-tag {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(220, 38, 38, 0.94);
  color: #fff;
  font: 800 12.5px/1 'JetBrains Mono', monospace;
  padding: 5px 9px;
  border-radius: 6px;
}
.video-stream-body { padding: 14px 16px; }
.video-stream-body h3 { font-size: 16.5px; font-weight: 800; line-height: 1.35; color: #fff; }
.video-stream-body span { display: block; margin-top: 5px; font-size: 14px; color: var(--muted); }

/* BLOOMBERG 3-COLUMN VISUAL NEWS MAGAZINE GRID */
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  margin: 30px 0 16px;
  flex-wrap: wrap;
}
.section-header small { font-size: 15px; display: block; margin-top: 4px; }
.news-magazine-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 28px;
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
.news-card-media img, .news-card-media iframe { width: 100%; height: 100%; border: 0; display: block; background: #070d1a; }
.news-card-media img { object-fit: cover; }
.news-card-media img.chart-contain { object-fit: contain; }
.metric-pill {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(5, 9, 18, 0.9);
  border: 1px solid rgba(245, 158, 11, 0.6);
  color: #fcd34d;
  font: 800 12.5px/1.1 'JetBrains Mono', monospace;
  padding: 6px 10px;
  border-radius: 7px;
  backdrop-filter: blur(4px);
}
.card-media-pills {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  gap: 6px;
  z-index: 3;
}
.photo-toggle-pill {
  background: rgba(5, 9, 18, 0.9);
  border: 1px solid rgba(56, 189, 248, 0.55);
  color: #e0f2fe;
  font: 700 12.5px/1 'Inter', sans-serif;
  padding: 6px 10px;
  border-radius: 7px;
}
.photo-toggle-pill.vid-pill {
  background: rgba(220, 38, 38, 0.92);
  border-color: rgba(248, 113, 113, 0.65);
  color: #fff;
}
.photo-toggle-pill:hover { background: var(--amber); color: #050912; border-color: var(--amber); }

.news-card-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
.news-card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font: 700 13.5px 'JetBrains Mono', monospace;
  color: var(--sky);
  text-transform: uppercase;
}
.carrier-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #f8fafc;
  font-weight: 700;
  font-size: 14px;
}
.carrier-chip img { width: 24px; height: 24px; border-radius: 5px; background: #fff; padding: 2px; object-fit: contain; }
.news-card-body h3 { font-size: 19px; line-height: 1.35; font-weight: 800; color: #fff; }
.news-card-body h3:hover { color: #fbbf24; }
.news-card-summary {
  font-size: 15.5px;
  line-height: 1.6;
  color: var(--body-text);
  margin: 0;
}
.news-card-time { font: 600 13.5px 'JetBrains Mono', monospace; color: var(--muted); }
.news-card-actions {
  margin-top: auto;
  padding-top: 13px;
  border-top: 1px solid rgba(34, 49, 76, 0.85);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.card-act-btn {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  gap: 6px;
  padding: 8px 13px;
  border-radius: 9px;
  font: 700 14px 'Inter', sans-serif;
  background: #162440;
  border: 1px solid #2b3f66;
  color: #f1f5f9;
}
.card-act-btn:hover { border-color: var(--amber); color: #fcd34d; }
.card-act-btn.primary-chat {
  background: var(--amber-soft);
  border-color: rgba(245, 158, 11, 0.48);
  color: #fcd34d;
}
.card-act-btn.primary-chat:hover { background: var(--amber); color: #050912; }

/* SECTION VISUAL CONTEXT BANNERS */
.section-banner {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--line);
  background: #08101f;
  margin-bottom: 20px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.3);
}
.section-banner img { width: 100%; height: auto; max-height: 250px; object-fit: contain; display: block; margin: auto; }

.spotlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 18px;
  margin-bottom: 28px;
}

/* CARRIER & OFFER VISUAL CARDS */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
  gap: 18px;
}
.carrier-card, .offer-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: border-color 0.15s, transform 0.15s;
}
.carrier-card:hover, .offer-card:hover { border-color: rgba(245, 158, 11, 0.55); transform: translateY(-2px); }
.card-visual-top { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #070d1a; border-bottom: 1px solid var(--line); overflow: hidden; }
.card-visual-top img { width: 100%; height: 100%; object-fit: cover; display: block; }
.card-visual-top img.chart-fit { object-fit: contain; }
.card-body { padding: 18px 20px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
.card-body h3 { font-size: 18.5px; line-height: 1.35; color: #fff; font-weight: 800; }
.card-body p { font-size: 15.5px; line-height: 1.58; color: var(--body-text); }
.card-body small { font-size: 14px; line-height: 1.5; color: var(--muted); }
.card-foot { margin-top: auto; padding-top: 12px; border-top: 1px solid rgba(34, 49, 76, 0.8); display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }

.view-toggle { display: inline-flex; background: var(--surface); border: 1px solid #2b3d5b; border-radius: 10px; overflow: hidden; }
.view-toggle button { min-height: 42px; padding: 8px 15px; font-size: 14.5px; font-weight: 700; color: var(--muted); }
.view-toggle button.active { background: var(--amber); color: #070b12; font-weight: 800; }

/* HIRING STATUS BADGES */
.win-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 999px;
  font: 700 13px 'JetBrains Mono', monospace;
  white-space: nowrap;
}
.win-open { background: rgba(16, 185, 129, 0.18); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.45); }
.win-closed { background: rgba(239, 68, 68, 0.16); color: #fecaca; border: 1px solid rgba(239, 68, 68, 0.4); }
.win-watch { background: rgba(245, 158, 11, 0.18); color: #fde68a; border: 1px solid rgba(245, 158, 11, 0.4); }

/* DIRECTORY & HIRING TABLES */
.tools { margin: 16px 0; }
.tabs { gap: 9px; overflow: auto; scrollbar-width: none; padding-bottom: 2px; }
.tabs button {
  min-height: 42px;
  padding: 9px 16px;
  border: 1px solid #2a3c5a;
  border-radius: 999px;
  white-space: nowrap;
  background: var(--surface);
  font-weight: 700;
  font-size: 14.5px;
  color: #e2e8f0;
}
.tabs .active, .pad a.primary { color: #070b12; background: var(--amber); border-color: var(--amber); font-weight: 800; }
.grid {
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 1.1fr 1.3fr 0.8fr 42px;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid var(--line);
  font-size: 15px;
  gap: 12px;
}
.hiring-grid {
  display: grid;
  grid-template-columns: 1.45fr 0.9fr 0.75fr 1.15fr 0.9fr 1.35fr;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid var(--line);
  font-size: 15px;
  gap: 12px;
}
.grid:last-child, .hiring-grid:last-child { border: 0; }
.grid:hover:not(.labels), .hiring-grid:hover:not(.labels) { background: rgba(30, 41, 59, 0.45); }
.labels { background: #0a101d; color: var(--muted); text-transform: uppercase; font: 800 13px 'JetBrains Mono', monospace; letter-spacing: 0.6px; }
.name { font-size: 16.5px; gap: 10px; font-weight: 800; color: #fff; }
.name small { font: 700 13.5px 'JetBrains Mono', monospace; color: var(--amber); }
.name img { width: 32px; height: 32px; object-fit: contain; border-radius: 6px; background: #fff; padding: 2px; }
em { background: rgba(56, 189, 248, 0.16); color: #bae6fd; padding: 5px 10px; border-radius: 6px; font: 700 13.5px 'JetBrains Mono', monospace; font-style: normal; }
.mark { color: #94a3b8; padding: 8px; min-width: 40px; min-height: 40px; display: inline-grid; place-items: center; }
.on svg { fill: var(--amber); color: var(--amber); }

/* PROFILE, PAY & CAREER TOOLKIT */
.pad { padding: 24px; line-height: 1.65; }
.profile { grid-template-columns: 1fr 1.6fr; align-items: start; }
.primary { min-height: 46px; padding: 12px; border-radius: 10px; justify-content: center; margin: 14px 0; font-size: 15.5px; }
.article { display: flex; gap: 16px; border-top: 1px solid var(--line); padding: 16px 0; align-items: center; justify-content: space-between; }
.article-thumb { width: 170px; aspect-ratio: 16 / 9; border-radius: 10px; overflow: hidden; border: 1px solid #2b3e5e; flex: none; background: #070d1a; }
.article-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.article h3 { color: #f8fafc; font-size: 18px; margin-top: 4px; line-height: 1.35; }
.inputs { gap: 18px; flex-wrap: wrap; margin-bottom: 22px; }
.inputs label { font-size: 14.5px; font-weight: 700; color: #e2e8f0; }
.inputs select, .inputs input[type=number], .inputs input[type=range] { display: block; margin-top: 7px; font-size: 15.5px; min-width: 200px; }
input[type=range] { accent-color: var(--amber); cursor: pointer; height: 28px; }
.rate { padding: 16px 0; border-top: 1px solid rgba(34, 49, 76, 0.7); font-size: 16px; }
.rate > div + div { height: 11px; background: linear-gradient(90deg, var(--sky), var(--amber)); border-radius: 999px; margin-top: 9px; }
h4 { font: 800 13.5px 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.7px; color: var(--amber); margin: 18px 0 6px; }

.calc-layout { display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px; margin-bottom: 24px; }
.calc-results { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.stat-box { background: #0a1222; border: 1px solid var(--line); border-radius: 13px; padding: 16px; }
.stat-box span { display: block; font: 700 13px 'JetBrains Mono', monospace; color: var(--muted); text-transform: uppercase; }
.stat-box strong { display: block; font-size: 24px; font-weight: 800; color: #fff; margin-top: 5px; }
.stat-box small { display: block; font-size: 14px; color: var(--sky); margin-top: 4px; }

/* AI DESK + COMMUNITY DISCUSSION DRAWER */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(2, 6, 15, 0.84);
  backdrop-filter: blur(6px);
  display: flex;
  justify-content: flex-end;
}
.drawer-backdrop.center-modal { justify-content: center; align-items: center; padding: 16px; }
.modal-card {
  width: min(760px, 100%);
  max-height: 90vh;
  background: #0b1222;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.modal-body { padding: 20px 22px; overflow-y: auto; font-size: 15.5px; line-height: 1.65; }
.drawer-panel {
  width: min(580px, 100%);
  height: 100%;
  background: #09101f;
  border-left: 1px solid var(--line);
  display: flex;
  flex-direction: column;
}
.drawer-head {
  padding: 15px 18px;
  border-bottom: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  background: #050912;
}
.drawer-tag { font: 800 13px 'JetBrains Mono', monospace; color: var(--amber); text-transform: uppercase; letter-spacing: 0.6px; }
.drawer-head h3 { font-size: 18px; line-height: 1.35; margin-top: 4px; color: #fff; font-weight: 800; }
.drawer-close { width: 40px; height: 40px; border-radius: 9px; border: 1px solid #334155; color: #e2e8f0; font-size: 18px; flex: none; }
.drawer-graphic { width: 100%; aspect-ratio: 16 / 9; background: #070d1a; border-bottom: 1px solid var(--line); flex: none; }
.drawer-graphic img, .drawer-graphic iframe { width: 100%; height: 100%; object-fit: cover; border: 0; display: block; }
.drawer-summary-box { padding: 14px 18px; background: #0c1528; border-bottom: 1px solid var(--line); }
.drawer-summary-box p { margin: 0 0 12px; font-size: 15px; line-height: 1.58; color: var(--body-text); }
.drawer-tab-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.drawer-tabs { display: inline-flex; gap: 8px; }
.dtab { min-height: 40px; padding: 8px 14px; border-radius: 8px; font-size: 14px; font-weight: 800; background: #16233d; color: #e2e8f0; }
.dtab.active { background: var(--amber); color: #050912; }
.drawer-pane { flex: 1; display: flex; flex-direction: column; min-height: 0; }
.drawer-messages { flex: 1; overflow-y: auto; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; font-size: 15px; }
.msg { max-width: 94%; padding: 12px 15px; border-radius: 13px; line-height: 1.58; font-size: 15px; }
.msg.ai { align-self: flex-start; background: #111d34; border: 1px solid #243554; color: #f1f5f9; }
.msg.user { align-self: flex-end; background: rgba(245, 158, 11, 0.2); border: 1px solid rgba(245, 158, 11, 0.5); color: #fef3c7; }
.drawer-footer { padding: 13px 18px; border-top: 1px solid var(--line); background: #050912; display: flex; flex-direction: column; gap: 10px; }
.drawer-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.drawer-chips button { min-height: 36px; font-size: 13.5px; font-weight: 600; padding: 6px 12px; border-radius: 999px; background: #111b30; border: 1px solid #2b3e5e; color: #e2e8f0; }
.drawer-chips button:hover { border-color: var(--amber); color: #fcd34d; }
.drawer-form { display: flex; gap: 8px; flex-wrap: wrap; }
.drawer-form input { flex: 1; min-width: 160px; min-height: 44px; background: #111b30; border: 1px solid #2b3e5e; border-radius: 9px; padding: 10px 13px; font-size: 15px; outline: none; }
.drawer-form input:focus { border-color: var(--amber); }
.drawer-form button { min-height: 44px; background: var(--amber); color: #070b12; font-weight: 800; padding: 10px 18px; border-radius: 9px; font-size: 15px; }

/* STUDIO TOAST & READABLE BOTTOM CHYRON */
.studio-toast {
  position: fixed;
  bottom: 58px;
  right: 18px;
  z-index: 55;
  background: #0f1c36;
  border: 1px solid var(--sky);
  color: #f0f9ff;
  padding: 12px 18px;
  border-radius: 11px;
  font: 700 14.5px 'Inter', sans-serif;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5);
}
.chyron-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 44px;
  z-index: 45;
  background: #04070e;
  border-top: 2px solid var(--amber);
  display: flex;
  align-items: center;
  font: 600 14.5px 'JetBrains Mono', monospace;
}
.chyron-label {
  background: var(--amber);
  color: #070b12;
  font-weight: 900;
  font-size: 13.5px;
  padding: 0 15px;
  height: 100%;
  display: grid;
  place-items: center;
  flex: none;
  letter-spacing: 0.6px;
}
.chyron-track-wrap { flex: 1; overflow: hidden; white-space: nowrap; }
.chyron-track { display: inline-flex; animation: chyronScroll 230s linear infinite; }
.chyron-track-wrap:hover .chyron-track, .chyron-track-wrap:active .chyron-track { animation-play-state: paused; }
.chyron-item { display: inline-flex; align-items: center; gap: 9px; padding: 0 26px; color: #f1f5f9; }
.chyron-item b { color: var(--amber); }
.chyron-item i { color: var(--muted); font-style: normal; }
@keyframes chyronScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

footer { padding: 30px 0 24px; border-top: 1px solid var(--line); margin-top: 36px; font-size: 14.5px; }

/* MOBILE-FIRST RESPONSIVE OPTIMIZATION */
@media (max-width: 960px) {
  #brief, .profile, .calc-layout { grid-template-columns: 1fr; }
  .chapter-strip { grid-template-columns: repeat(2, 1fr); }
  .grid, .hiring-grid { grid-template-columns: 1fr 1fr; gap: 10px; }
  .labels { display: none; }
}
@media (max-width: 640px) {
  .wrap { width: 93%; }
  .news-magazine-grid, .cards-grid, .video-streams-grid, .calc-results { grid-template-columns: 1fr; }
  .bar { gap: 10px; }
  .status-cluster { width: 100%; justify-content: space-between; }
  .rundown-item { grid-template-columns: 104px 1fr; }
  .rundown-item .ask-mini { grid-column: 1 / -1; justify-self: start; }
  .article { flex-direction: column; align-items: stretch; }
  .article-thumb { width: 100%; }
  .chyron-label { padding: 0 10px; font-size: 12.5px; }
  .drawer-panel { width: 100%; }
}
