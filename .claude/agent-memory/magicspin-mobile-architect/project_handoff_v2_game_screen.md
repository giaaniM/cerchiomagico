---
name: project-handoff-v2-game-screen
description: Handoff v2 graphic changes applied — game screen layout, leaderboard, tile sizing, action cards
metadata:
  type: project
---

## Handoff package location
`/Users/valeriopadovano/Downloads/design_handoff_mobile_app/`
Key files: `README.md` (HANDOFF.md), `mobile/screens-game.jsx`, `mobile/tokens.jsx`, `mobile/screens-home.jsx`, `mobile/screens-app.jsx`

## Game screen layout change (handoff v2, 2026-05-28)

The game screen was fully restructured per the handoff spec. Old layout had: wheel canvas + GIRA button + secondary row. New layout (top→bottom):

1. TopBar: status pill (`#game-manche-pill`) + icon cluster (`.game-icon-cluster`) — 3 icons in single rounded container
2. INDIZIO pill (`.game-hint-pill` / `#game-category`) — replaces old category pill
3. Board (neon frame — unchanged)
4. Spin result strip (`.game-spinresult-strip`) — conic mini wheel + €value + ↻Gira button (`#game-spin-btn`)
5. 3 stacked action cards (`.game-actions-stack`): CONSONANTE (primary, cyan), COMPRA VOCALE, RISOLVI
6. Used letters strip
7. Player chips at bottom (`.game-player-chips`) — keyboard-safe, informational only
8. Timer bar (`.game-timer-bar`)

**Why:** Handoff spec explicitly states "player chips at bottom so keyboard never covers actionable controls" and "3 action cards stacked, high on screen".

**How to apply:** Any future multiplayer game screen should follow this layout. The wheel canvas is kept off-screen (fixed left:-9999px, 120×120px) for spin segment calculation only — no longer rendered visually.

## Input system change
Replaced `prompt()` calls in solo-game.js with in-UI action card inputs:
- `game-consonant-display`, `game-vowel-display`, `game-solve-display` — divs with `data-typed` attribute
- `#game-hidden-input` — invisible input for soft keyboard on mobile
- `initActionCardInputs()` — sets up tap-to-focus + keyboard/input event listeners
- `_activeInput` module variable tracks which card is active ('consonant' | 'vowel' | 'solve' | null)
- Desktop: document keydown listener also writes to active display

## Leaderboard changes
- Removed period switcher (Settimana/Mese/Sempre) and scope filter pills (Mondo/Amici/Italia) — hidden via CSS `display:none`, JS wiring removed
- Added `.lb-subtitle` "Classifica generale · tutti i giocatori" below title
- Podium colors updated to handoff spec: #1=gold `#fbbf24`, #2=magenta `#ff00d4`, #3=cyan `#00f2ff`
- `data-rank` attribute added to `.podium-item` elements for CSS targeting

## Tile sizing
Changed from 26×32px to 22×30px (border-radius 3px) per handoff spec. 14-tile row now fits 390pt: 14×22 + 13×3 = 347px.

**Why:** 26×32 overflowed 390pt phone width on 14-col rows.

## Files modified in this session
- `public/app.html` — game screen HTML fully replaced, leaderboard filters removed, lb-subtitle added
- `public/css/app.css` — game screen CSS replaced (old classes removed), lb-subtitle CSS, tile sizing, shake keyframe, wheel canvas offscreen
- `public/js/app-screens.js` — configureGameScreen updated for new DOM IDs, initGameScreen updated, podium colors fixed, lb wiring simplified
- `public/js/solo-game.js` — prompt() replaced with action card inputs, initActionCardInputs() added, showChiamaBtn updated, setSpinValue styled, ensureWheelCanvas fixed to 120px
