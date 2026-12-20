<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>FlightDesk TV | 24/7 Live Aviation Media Center (EST)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
  <script defer src="app.js"></script>
</head>
<body>
  <div id="home" class="sr-anchor"></div>
  <div id="saved" class="sr-anchor"></div>
  <div id="sources" class="sr-anchor"></div>

  <!-- REAL HUMAN STUDIO AUDIO ENGINE -->
  <audio id="studioAudio" preload="auto"></audio>

  <!-- TOP BROADCAST NETWORK HEADER -->
  <header>
    <div class="wrap bar">
      <a href="#home" class="brand" data-nav="home">
        <svg viewBox="0 0 50 38" width="38" fill="#f59e0b" aria-hidden="true">
          <path d="M0 7h27L49 0 22 35l4-17H10z" />
          <path fill="#ffffff" d="M0 7h29L49 0 11 14zm12 11h11l-2 7h-3z" />
        </svg>
        <span>FlightDesk</span>
        <span class="tv-badge">TV LIVE</span>
      </a>
      <nav aria-label="Primary"></nav>
      <div class="status-cluster">
        <button id="syncBtn" class="sync-btn" type="button" title="Refresh live feeds">↻ Sync Feeds</button>
        <span class="on-air"><i class="pulse"></i> ON AIR</span>
        <span id="clock"></span>
        <a class="saved" href="#saved" data-nav="saved">Saved</a>
      </div>
    </div>
  </header>

  <!-- LIVE HUB AVIATION WEATHER STRIP -->
  <div class="strip">
    <div class="wrap" id="wx"></div>
  </div>

  <!-- FLOATING HUMAN ANCHOR AUDIO BAR (VISIBLE WHEN PLAYING) -->
  <div id="audioBar" class="audio-bar hidden" role="region" aria-label="Live Studio Anchor Audio Player">
    <div class="wrap audio-bar-inner">
      <div class="audio-meta">
        <span class="tv-pill">🎙 NY STUDIO ANCHORS</span>
        <strong id="audioNowTitle">FlightDesk TV Live Broadcast (EST)</strong>
      </div>
      <div class="audio-controls">
        <button id="audioToggleBtn" type="button" class="tv-btn">Pause Audio</button>
        <button id="audioSpeedBtn" type="button" class="speed-btn">1.0x</button>
        <input id="audioScrubber" type="range" min="0" max="100" value="0" aria-label="Audio progress" />
        <span id="audioTimeLbl">0:00</span>
      </div>
    </div>
  </div>

  <!-- MAIN STUDIO VIEWPORT -->
  <main class="wrap">Loading FlightDesk TV Media Center…</main>

  <!-- TOAST NOTIFICATION -->
  <div id="studioToast" class="studio-toast hidden" role="status" aria-live="polite"></div>

  <!-- INTERACTIVE AI ANALYST & PILOT DISCUSSION DRAWER -->
  <div id="deskDrawerBackdrop" class="drawer-backdrop hidden" role="dialog" aria-modal="true" aria-label="Article AI Analyst and Discussion">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <span id="drawerTag" class="drawer-tag">LIVE BRIEF · EST</span>
          <h3 id="drawerTitle">Story Briefing</h3>
        </div>
        <button id="drawerCloseBtn" class="drawer-close" type="button" aria-label="Close">✕</button>
      </div>
      <div id="drawerGraphic" class="drawer-graphic"></div>
      <div class="drawer-summary-box">
        <p id="drawerSummary"></p>
        <div class="drawer-tab-bar">
          <div class="drawer-tabs">
            <button id="tabAiBtn" type="button" class="dtab active">✦ Ask AI Analyst</button>
            <button id="tabDiscussBtn" type="button" class="dtab">💬 Discussion (<span id="discussCount">0</span>)</button>
          </div>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <span id="drawerSource" class="meta-text"></span>
            <a id="drawerExtLink" href="https://aerocorner.com/blog/airlines-hiring-pilots/" target="_blank" rel="noopener noreferrer" class="source-link">Read Article ↗</a>
          </div>
        </div>
      </div>

      <!-- Tab 1: AI Analyst -->
      <div id="drawerAiPane" class="drawer-pane">
        <div id="drawerMessages" class="drawer-messages"></div>
        <div class="drawer-footer">
          <div id="drawerChips" class="drawer-chips"></div>
          <form id="drawerForm" class="drawer-form">
            <input id="drawerInput" type="text" placeholder="Ask about 2026 pay, hiring windows, bases, or career impact…" />
            <button type="submit">Ask</button>
          </form>
        </div>
      </div>

      <!-- Tab 2: Pilot Community Discussion -->
      <div id="drawerDiscussPane" class="drawer-pane hidden">
        <div id="discussMessages" class="drawer-messages"></div>
        <form id="discussForm" class="drawer-footer">
          <div class="drawer-form">
            <input id="discussAuthor" type="text" placeholder="Your Name / Callsign" style="max-width:165px" />
            <input id="discussInput" type="text" required placeholder="Add your comment or base intel…" />
            <button type="submit">Post</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- VIDEO & BRIEFING MODAL -->
  <div id="briefModalBackdrop" class="drawer-backdrop center-modal hidden" role="dialog" aria-modal="true" aria-label="Media Player and Briefing Preview">
    <div class="modal-card">
      <div class="drawer-head">
        <div>
          <span id="modalTag" class="drawer-tag">FLIGHTDESK TV MEDIA</span>
          <h3 id="modalTitle">6:00 AM EST Executive Pilot Intelligence</h3>
        </div>
        <button id="modalCloseBtn" class="drawer-close" type="button" aria-label="Close">✕</button>
      </div>
      <div id="modalBody" class="modal-body"></div>
    </div>
  </div>

  <!-- BOTTOM 24/7 BROADCAST CHYRON TICKER -->
  <div class="chyron-bar" aria-label="Breaking Aviation Ticker">
    <div class="chyron-label">BREAKING WIRE</div>
    <div class="chyron-track-wrap">
      <div class="chyron-track" id="chyronTrack">Loading 24/7 aviation broadcast wire (EST)…</div>
    </div>
  </div>

  <footer class="wrap">
    FlightDesk TV &nbsp;/&nbsp; 24/7 Visual Aviation News &amp; Video Network (All times EST) &nbsp;·&nbsp;
    <a href="#sources" data-nav="sources">Data sources &amp; live feed telemetry</a> &nbsp;·&nbsp; Weather for reference only
  </footer>
</body>
</html>
