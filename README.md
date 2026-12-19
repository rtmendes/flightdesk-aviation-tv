# FlightDesk TV — 24/7 Aviation TV News Channel & Pilot Career Desk

Zero-dependency Node 22 + Vercel web application transformed into a **24/7 broadcast Aviation TV News Channel** with dynamic carrier/story data infographics, Web Speech newscast narration, live NOAA METAR weather ticker, breaking-news chyron, live rundown queue, and an interactive **AI Desk** chat drawer on every story.

## What's New in v2 (Aviation TV Edition)
- **Live Broadcast Studio UI**: Dark control-room theme with `● ON AIR` status badge, live UTC/Zulu clock, animated equalizer, and 24/7 scrolling `BREAKING WIRE` chyron.
- **Article- & Carrier-Specific Data Infographics**: Every broadcast segment and news item generates a dynamic SVG telemetry infographic using live carrier data (`air.json`) and 2026 Year-12 pay rates (`pay.json`)—zero generic stock plane photos.
- **Play Newscast (Web Speech Anchor)**: Read stories aloud with auto-advance through the Live Rundown queue.
- **Interactive AI Desk Drawer**: Click **Ask AI Desk** on any broadcast story or carrier card to interrogate pay rates, hiring pipelines, fleet orders, bases, and career trade-offs in context.
- **100% Backwards-Compatible Routing & API**: Preserves all original deep links (`#home`, `#airlines`, `#DL`, `#news`, `#news/DL`, `#pay`, `#saved`, `#sources`), `server.js`, and Vercel serverless `/api/feed` (Google News RSS + NOAA METAR).

## Run Locally (Zero Dependencies)
Requires **Node.js 22+**:
```bash
npm run dev
# Opens on http://127.0.0.1:4876
```

## Push to a Centralized GitHub Repo (Any IDE)
This repository is pre-initialized on the `main` branch and includes `.devcontainer/devcontainer.json`, `.vscode/settings.json`, and `.editorconfig` so it opens cleanly in **VS Code, Cursor, Windsurf, Antigravity, JetBrains, or GitHub Codespaces**.

### Option A: One-command push (with GitHub CLI `gh`)
```bash
./scripts/push-to-github.sh flightdesk-aviation-tv --private
```

### Option B: Standard Git push
1. Create an empty repo on GitHub (`https://github.com/new`) without a README.
2. Run:
```bash
git remote add origin https://github.com/<YOUR_USERNAME>/flightdesk-aviation-tv.git
git push -u origin main
```

## Deploy to Vercel
Connect the GitHub repository in Vercel (Framework Preset: **Other**, Root Directory: `./`, no build command or env vars needed). Every push to `main` auto-deploys both the static TV frontend and `/api/feed.js`.
