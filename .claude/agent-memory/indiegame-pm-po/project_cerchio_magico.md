---
name: Progetto Cerchio Magico
description: Stato attuale del gioco — nome, URL, infrastruttura, SEO, funzionalità chiave
type: project
---

**Nome gioco:** Cerchio Magico
**URL live:** https://cerchiomagico.onrender.com
**Piattaforma hosting:** Render (free tier, presumibilmente)
**Stack:** Next.js + Supabase (migrato da Node.js/Express puro — confermato 2026-05-16)

**SEO — stato al 2026-05-07:**
- Google Search Console aggiunto ieri (2026-05-06), file di verifica presente (google066ef04112dcac44.html)
- Meta tag title, description, keywords presenti in index.html
- sitemap.xml presente e corretta (URL: https://cerchiomagico.onrender.com/sitemap.xml)
- robots.txt presente e corretto, punta alla sitemap
- Schema.org VideoGame implementato in JSON-LD
- OG tags e Twitter card presenti
- Canonical URL impostato
- Valerio non sa ancora come usare Search Console — non ha sottomesso la sitemap, non sa leggere le metriche

**Funzionalità gioco:**
- 2-5 giocatori locali, turni alternati
- Modalità smartphone come controller (sperimentale)
- 5 manche, ruota con 26 spicchi
- Spicchi speciali: PERDITUTTO, PASSA, RADDOPPIA, MEGATURNO (EXPRESS mode), SCUDO, ?500
- Manche finale (final round)
- Vocali a €500
- Categoria mostrata ("hint")

**Groq API:**
- Già integrata nel server ma non attiva (frasi ancora statiche da puzzles.js)
- Strategia consigliata: generazione batch notturna (non real-time) quando si raggiungono 200-300 DAU sostenuti
- Soglia economica reale: ~$1/mese a 1.000 DAU con generazione real-time — problema non è costo ma latenza e rate limit
- Mai generare real-time per ogni partita; usare caching aggressivo

**Analytics GA4 — snapshot 21 apr–18 mag 2026 (28 giorni) — DATI AGGIORNATI:**
- Utenti attivi: 209, Nuovi utenti: 206 (retention quasi zero — <2% ritorno)
- Sessione media: ~10 minuti (chi gioca, gioca davvero — segnale di qualità del prodotto)
- Canali: Direct ~120, Organic Social ~80 (quasi tutto Facebook), Organic Search quasi zero
- Picco traffico 17 maggio: condivisione su pochi gruppi Facebook
- Fidelizzazione: cade a 0% dopo il picco — traffico a ondate, non sostenuto
- 100% web, nessuna app
- Conclusione: traffico quasi interamente Facebook (post virale/condiviso), SEO organic praticamente zero

**Dominio aggiornato (2026-05-19):**
- Produzione: magicspingame.com (custom domain su Render)
- Redirect 301 da cerchiomagico.onrender.com a magicspingame.com (in server.js)
- Stack: Node.js + Express + Socket.io (non Next.js — correzione rispetto a memoria precedente)

**Marketing — canali prioritari identificati (2026-05-15/aggiornato 2026-05-16):**
- P0: Reddit (approccio indiretto: commenti + valore prima del link), Facebook groups famiglie/giochi
- P1: TikTok/Instagram Reels/YouTube Shorts (gameplay clip), Itch.io, community italiane (Discord, forum)
- P2: Directory browser games (Lagged.com, GameDistribution, Newgrounds), newsletter indie
- Reddit: link rimossi quasi ovunque — strategia workaround necessaria (partecipare prima, linkare solo se rilevante o con flair corretto)
- Primo traffico reale arrivato da post Facebook

**SEO/Google — stato al 2026-06-20:**
- BUG CRITICO TROVATO: robots.txt punta ancora a cerchiomagico.onrender.com/sitemap.xml invece di magicspingame.com/sitemap.xml — da correggere subito
- BUG: sitemap.xml ha lastmod 2026-05-17 — da aggiornare a data corrente
- BUG: <title> mette il brand prima delle keyword — da invertire in "Gioco della Ruota Online Gratis — Cerchio Magico"
- Sitemap NON ancora sottomessa in Search Console (confermato al 2026-06-20)
- Problema strutturale: body quasi vuoto (JS-rendered), nessun contenuto HTML statico per Google — serve sezione "Come si gioca"
- FAQPage JSON-LD schema mancante — da aggiungere per rich snippets
- Schema VideoGame gia presente e corretto
- OG image 1200x630 confermata presente
- Dominio migrato a magicspingame.com il 2026-05-19 — redirect 301 da cerchiomagico.onrender.com attivo — Google ancora in fase di consolidamento (finestra 4-12 settimane)
- 0 organic search traffic al 2026-06-20 — tutto Direct (78%) e Organic Social (16%)
- Keyword competitive target: "ruota della fortuna online gratis" — dominata da siti con anni di authority, non raggiungibile in 3 mesi; preferire long-tail ("gioco della ruota 5 giocatori online", "indovina la frase multiplayer italiano")
- Sitelinks Google: nessuno ancora
- Schema Organization con logo NON ancora aggiunto

**Why:** Contesto necessario per consigliare SEO, monetizzazione e roadmap in modo specifico per questo gioco.
**How to apply:** Ogni consiglio su SEO/monetizzazione/distribuzione va calibrato su questo specifico URL, stack e funzionalità.
