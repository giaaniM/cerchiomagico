---
name: project-mobile-state
description: Current state of the mobile branch — what is already built, what is placeholder, Capacitor setup
metadata:
  type: project
---

Branch `mobile` already has substantial mobile-first SPA work done.

**Already built and functional:**
- `public/app.html` — full SPA shell with 4 screens (Auth, Home, Play, Leaderboard, Profile) + bottom tab bar
- `public/css/app.css` — design tokens matching the design system (cyan/magenta/gold/midnight palette, Lexend font, glass tab bar)
- `public/js/app-main.js` — SPA router, boot sequence, session check
- `public/js/app-screens.js` — screen init functions (Auth gate, Home, Leaderboard, Profile)
- `public/js/auth.js` — login/register/verifySession calling `/api/auth/*`
- `public/js/native.js` — Capacitor detection, API_BASE and SOCKET_URL switching (native → magicspingame.com)
- `android/` — Capacitor Android project already exists

**Implemented in session 2 (2026-05-27):**
- Play screen (`screen-play`) fully rebuilt as `MatchModeSelect` design from `screens-match.jsx`:
  - Nav header with back button (→ home)
  - Hero "Avversario casuale" card (magenta/purple gradient, online dot, hero CTA button)
  - "Sfida un amico" row (gold icon)
  - "Solitario" row (cyan icon, navigates to `/index.html?solo=1`)
  - "Codice lobby" dashed row
  - All non-implemented actions show a toast "coming soon"
- `showToast()` exported from `app-screens.js` — reusable across all screens, positioned above tabbar
- Toast HTML element added to `app.html` before `<nav#tabbar>`

**Implemented in session 3 (2026-05-27) — Game Screen:**
- `screen-game` added to `app.html` — full 1v1 static layout:
  - Top bar: MANCHE pill + home/sound/? icon buttons
  - Score bar: both player avatars + names + scores + "TUO TURNO" pill (hidden in solo mode)
  - Category pill (gold border)
  - Puzzle board with neon-edge frame (cyan→purple→magenta gradient border trick)
  - Used letters chip strip
  - "ULTIMO LANCIO" strip with mini conic-gradient wheel preview + CHIAMA button
  - GIRA IL CERCHIO main button (magenta/purple gradient, glow)
  - Vocale €1k + Risolvi secondary action grid
- All game screen CSS added to `app.css` (~200 lines, section "GAME SCREEN")
- `initGameScreen(user)` and `configureGameScreen(user, opts)` added to `app-screens.js`
- `renderBoard()`, `buildPhraseRow()`, `renderUsedLetters()` helper functions in app-screens.js
- `window._enterGame(opts)` exposed in `app-main.js` — programmatic entry into game screen
- `window._gameScreenConfigure(opts)` — reconfigure without navigation
- Game screen is NOT a tab destination; tab bar should be hidden when on it (screen CSS has `padding-bottom: 0`)
- All game button handlers are stubs (showToast) — real logic to be layered in next

**Still placeholder / missing:**
- Real wheel animation (canvas/SVG spin)
- Socket.io integration for multiplayer state sync in game screen
- Actual consonant/vowel call flow
- Puzzle fetch from Supabase into game screen (currently uses MOCK_PHRASE_WORDS)
- Matchmaking and friends invite flow beyond toast stubs
- Leaderboard uses old leaderboard.js — not user-auth based
- Profile stats not yet pulled from server

**Key design decisions already made:**
- App logo: "C · Tabellone window" variant — wheel as background, letter tiles spelling MAGIC/SPIN center, cyan→magenta neon ring, magenta triangle pointer, gold "CERCHIO MAGICO" arc text at bottom
- Token set: `--cyan #00f2ff`, `--magenta #ff00d4`, `--purple #a855f7`, `--gold #fbbf24`, `--bg #070b19`
- Font: Lexend (self-hosted)
- Tab bar: 4 tabs — Home, Gioca, Classifica, Profilo
- Bottom tab bar uses iOS-style glass blur: `backdrop-filter: blur(22px)`, 64px height, 28px border-radius, 18px from bottom

**Why:** Mobile branch started before this design system analysis session. Core shell is done; game + social features are the gap.
**How to apply:** Don't rebuild the shell — extend it. Add screens to app.html, wire them in app-main.js, create new JS modules.
