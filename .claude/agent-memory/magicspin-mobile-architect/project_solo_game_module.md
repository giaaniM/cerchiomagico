---
name: project-solo-game-module
description: Architecture and implementation details of the solo-game.js module for the mobile app
metadata:
  type: project
---

Solo game logic is implemented in `public/js/solo-game.js` — a fully self-contained ES module with zero dependency on web modules (no elements.js, no game-logic.js, no wheel.js imports).

**Why:** The web modules are tightly coupled to the web DOM (elements.js references) and can't be imported safely in the mobile context. A standalone module avoids that coupling while reusing the same game rules.

**How to apply:** Any future mobile game mode (multiplayer, daily challenge) should follow the same pattern — new module, no web imports, hook into the DOM ids defined in `app.html`.

## Key decisions

- Wheel canvas is a `<canvas id="game-wheel-canvas">` injected at runtime into `.game-spin-mini-wheel` (the existing mini-wheel div in the CTA area). Size: 120x120px.
- Wheel drawing is fully self-contained: `drawWheelFrame(rotation)` + `animateSpin(onDone)`. Quintic ease-out over 4200ms, 3-4 full rotations minimum.
- Segments used: `SOLO_SEGMENTS` array (24 segments, hardcoded in solo-game.js). Matches the `SOLO_WHEEL_SEGMENTS` in web's wheel.js but simplified (no TEMPO+ penalties, MEGATURNO replaced with 600€).
- RADDOPPIA: doubles next numeric spin value via `_state.multiplier`, resets to 1 after use.
- SCUDO: sets module-level `_hasShield = true`, absorbs next CROLLO or PASSA silently.
- ?500: treated as fixed €500 value (no mystery card UI — simplicity over feature parity).
- Input for consonants/vowels/solve uses `prompt()` (acceptable for v1 — task brief permits this).
- Played phrase tracking via localStorage key `ms_played_phrases_v1` (same key as the web app for shared deduplication).
- Offline fallback phrases embedded in the module (14 IT, 11 EN).

## Button wiring (in app-screens.js)

- `#game-spin-btn` → `soloGame.onSpin()`
- `#game-chiama-btn` → `soloGame.onChiama()`
- `#game-vowel-btn` → `soloGame.onVowel()`
- `#game-solve-btn` → `soloGame.onSolve()`

## Entry points

- Home screen "Solitario" card → `startSoloGame(user, 'it')`
- Play screen `#play-go-solo` row → `startSoloGame(user, 'it')`

Both call `window._enterGame({ mode: 'solo' })` internally to switch to the game screen, then populate the DOM themselves.

## Files modified (mobile only)

- `public/js/solo-game.js` — new module (created)
- `public/js/app-screens.js` — import added, initPlayScreen solo handler replaced, home card wired, initGameScreen stubs replaced with real soloGame calls
