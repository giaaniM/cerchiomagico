---
name: project-home-bento-impl
description: HomeHeroBento implementation status — what was done, what changed, decisions made
metadata:
  type: project
---

HomeHeroBento is fully implemented in vanilla JS. The design handoff (screens-home.jsx Variant A) was ~95% already matched by existing code. Changes made in this session:

**HTML (public/app.html):**
- Wrapped all home content in `.home-scroll` div inside `#screen-home` to enable small-phone scrollability
- Changed greeting text from "Ciao" to "CIAO" (literal uppercase, matching design spec)
- Added `id="hero-card"` to the hero card div (whole-card tap → matchmaking)
- Changed mode cards from anonymous `.mode-card` to named `id="home-solo-card"` and `id="home-friends-card"`
- Added `id="home-daily-row"` to daily challenge strip
- Added `id="hero-play-btn"` pressable class to the CTA button inside hero card
- Added `.home-bottom-pad` spacer at bottom of scroll

**CSS (public/css/app.css):**
- `#screen-home` now `overflow-y: auto` with webkit touch scrolling (was `overflow: hidden` via .screen)
- Added `.home-scroll { display:flex; flex-direction:column; min-height:100% }` — scroll container
- Added `.home-bottom-pad { height:12px }` — clearance above tab bar
- `home-topbar` padding-top changed from `calc(8px + sat)` to `calc(6px + sat)` to match design spec
- `.hero-card` — removed `flex-shrink:0`, added `cursor:pointer` + active opacity transition
- `.mode-grid`, `.daily-row`, `.friends-section` — removed `flex-shrink:0` (not needed in scroll ctx)

**JS (public/js/app-screens.js):**
- `initHomeScreen` — replaced `.querySelectorAll + text match` hack with direct ID selectors
- Hero card tap + CTA button tap both route to `play` screen
- `home-solo-card` → `startSoloGame(user, 'it')`
- `home-friends-card` → routes to `play` screen
- `home-daily-row` → `showToast('Sfida del giorno — presto disponibile!')`

**Framework decision:** Vanilla JS confirmed. No migration needed.
- Home screen is static with mock data — no reactive binding required
- Adding React/Preact adds ~30KB bundle + build step for zero benefit
- Existing modular vanilla pattern (initHomeScreen, buildAvatar, etc.) is clean and sufficient

**Why:** Design fidelity is already ~95% achieved with vanilla CSS. The main gaps were scrollability on small phones and ID-based event wiring — both fixed without any framework.
