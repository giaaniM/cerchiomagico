---
name: reference-design-system
description: MagicSpin design system — tokens, logo, screen prototypes, color palette source of truth
metadata:
  type: reference
---

## Source files (from designer, in /Users/valeriopadovano/Downloads/wheel (1)/)
- `mobile/tokens.jsx` — full token set, PhraseRow, Avatar, NeonText, Icon components
- `mobile/screens-home.jsx` — HomeHeroBento (variant A), HomeStackedDeck (variant B), TabBar
- `mobile/screens-app.jsx` — GameScreen, LeaderboardScreen, ProfileScreen
- `mobile/screens-match.jsx` — MatchModeSelect, MatchSearching, MatchInviteFriend, MatchVersus
- `handoff/style.tokens.css` — CSS variable token system (canonical reference)
- `public/` — production logo PNGs (32/48/96/192/256/512/1024px) + magicspin-logo.svg

## Color Tokens
- `--cyan: #00f2ff` (primary accent, active states)
- `--magenta: #ff00d4` (CTAs, primary buttons)
- `--purple: #a855f7` (avatar glows, rank)
- `--gold: #fbbf24` (scores, coins, rank badges)
- `--green: #10b981` (online status, success, wins)
- `--bg: #070b19` (page background)
- `--bg-elevated: #0f172a` (cards, modals)

## Logo (preferred variant: C — Tabellone window)
- Wheel segments visible as ring behind center panel
- Center: letter tiles spelling MAGIC / SPIN (white tiles, dark letters)
- Outer ring: cyan→magenta neon gradient stroke
- Top: magenta triangle pointer (arrow)
- Bottom arc text: "CERCHIO MAGICO" in gold
- Sparkle stars at corners (optional — refined version)
- Files: handoff/assets/logo/ and /Downloads/wheel(1)/public/

## Tab Bar (iOS glass style)
- Height 64px, bottom 18px, left/right 12px
- border-radius 28px
- background: rgba(10,14,32,0.72) + blur(22px)
- Active tab: cyan glow pill background, icon + text in cyan
- 4 tabs: Home / Gioca / Classifica / Profilo

## Game Screen Design (from screens-app.jsx)
- Top: manche pill + timer chip, close button, more button
- Player strip: avatar + name + score for each player, center "TUO TURNO" pill
- Category pill: gold border, category label + phrase category text
- Puzzle frame: neon edge border (cyan→magenta gradient stroke), tile rows
- Used letters: small tiles showing guessed letters
- Bottom action area: mini wheel preview + "ULTIMO LANCIO" info, BIG SPIN button (magenta gradient), secondary grid (Vocale + Risolvi)

## Leaderboard Design
- Top: period segmented control (Settimana/Mese/Sempre), scope filter pills (Mondo/Amici/Italia)
- Podium: 3-column layout with avatar + name + colored step
- List: rank number + avatar + name + delta arrow + score
- My row: highlighted with cyan gradient + border

## Profile Design
- Avatar hero with purple glow + gold ring
- Rank badge (medal icon + tier name + points)
- Stats row: 4 cards (Vittorie/Win rate/Streak/Vinti)
- Rank progress bar: cyan→magenta gradient fill
- Achievements grid: 4-column, colored/grayscale states
- Match history: W/L badge + opponent avatar + score + points delta
