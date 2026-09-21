---
name: reference-backend-api
description: All backend API endpoints and Supabase tables available for mobile — verified from server.js
metadata:
  type: reference
---

## REST Endpoints (server.js — magicspingame.com)

### Auth
- `POST /api/auth/register` — { username, password, email } → { token, user: {id, username} }
- `POST /api/auth/login` — { username, password } → { token, user }
- `GET /api/auth/me` — (auth) → { id, username }

### Puzzles
- `GET /api/puzzles?lang=it|en` — returns active puzzles array

### Leaderboard (anonymous — no auth)
- `GET /api/leaderboard?mode=solo|mp&lang=it|en&nickname=X` — { top[], userRank, userWindow }
- `POST /api/leaderboard` — { nickname, mode, score, time_seconds, lang }
- `GET /api/leaderboard/rank` — { rank } (position check)

### Friends (auth required)
- `POST /api/friends/request` — { friendUsername }
- `POST /api/friends/accept` — { requesterId }
- `GET /api/friends` — returns accepted friends list [{ id, username }]
- `GET /api/friends/requests` — pending incoming requests
- `GET /api/users/search?q=X` — user search (min 2 chars)

### Challenges (multiplayer)
- Socket.io based — see socket events below

## Supabase Tables (verified from server.js queries)
- `puzzles` — id, hint, phrase, active, lang, created_at
- `users` — id, username, password_hash, email, created_at
- `friendships` — user_id, friend_id, status (pending|accepted)
- `leaderboard` — anonymous score table (solo/mp modes)
- `leaderboard_online` — user_id, wins, losses, total_score (authenticated ranking)
- `profiles` — user profile data (referenced in socket handlers)
- `challenges` — id, challenger_id, opponent_id, status, lang + puzzle refs

## Tables NOT YET in backend (would need to be added for full social features)
- `user_stats` — per-user game stats (win rate, streak, total earned)
- `match_history` — per-game results linked to user_id
- `achievements` — user achievement unlocks

## Socket.io Events (existing)
- `host:join`, `player:join`, `lobby:updated`
- `challenge:create`, `challenge:accept`, `challenge:decline`
- `game:start`, `game:state`, `game:spin`, `game:guess`, `game:solve`
- Various game flow events for multiplayer

## Mobile-specific events (to add when needed)
- `queue:join`, `queue:leave`, `match:found` — for random matchmaking
- `presence:online` — for friends online status
