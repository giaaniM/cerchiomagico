---
name: matchmaking-screens
description: Matchmaking UI screens (searching + versus) added to app.html — CSS, JS wiring, flow, developer hooks
metadata:
  type: project
---

Two full-screen matchmaking UIs added to `public/app.html` and styled in `public/css/app.css`.

## Screens added

**`#screen-searching`** — radar animation, user avatar in center, elapsed timer, animated dots, cancel button.
- CSS classes: `.searching-nav`, `.radar-wrap`, `.radar-ring` (x4 staggered @keyframes radar-pulse), `.radar-center`, `.searching-dots`, `.searching-dot`, `.searching-cancel`
- JS: `startSearchingTimer()` / `stopSearchingTimer()` update `#searching-timer` every 1s.
- Entry: "TROVA AVVERSARIO" button in play screen calls `showScreen('searching')` + starts timer.
- Exit: Cancel or back → `showScreen('play')` + stop timer.

**`#screen-versus`** — two avatars (cyan left, magenta right), "VS" gradient badge, game-info chips, countdown 3→2→1→"Via!" + CTA button.
- CSS classes: `.versus-inner`, `.versus-players`, `.versus-avatar-wrap--cyan/magenta`, `.versus-vs`, `.versus-countdown`, `.versus-start-btn`
- JS: `setupVersusScreen(user)` populates avatars, runs countdown via `@keyframes countdown-pop` reset on each tick, shows `.versus-start-btn` at 0.
- `window._versusCountdownTimer` tracks timeout handle for cancellation.
- CTA → `window._enterGame({ mode: 'pvp' })`.

## SCREENS registry

Both screens added to `SCREENS` array in `app-main.js`. Tab bar hidden for `searching` and `versus` (alongside auth and game).

## Developer hooks

```js
// From browser console — simulates receiving a match from server:
window._simulateMatchFound('NomeAvversario');
// → stops timer, fills opponent slot, enters versus screen with countdown
```

**Why:** In production this is triggered by a Socket.io `match-found` event from the server queue. The hook allows QA/dev testing without a live backend.

**How to apply:** When implementing real matchmaking, replace `_simulateMatchFound` with the socket event handler; keep the `setupVersusScreen` + `window._appRouter('versus')` call pattern intact.

[[backend_api_inventory]]
