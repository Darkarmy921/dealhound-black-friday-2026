# DealHound — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Darkarmy921/dealhound-black-friday-2026/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Darkarmy921/dealhound-black-friday-2026/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder with 36 real deals across 8 stores and 13 categories. Every price was re-checked live on 27 Nov 2026 against the roundup source named on each deal, and every deal carries an honest verdict — REAL DEAL (40%+ off), GOOD PRICE (20–39% off) or ROUTINE SALE (under 20% off) — computed from the verified prices, with the dollars saved and the source shown beside it.

## What it does

- **Search and filter** by product, category, store and minimum discount; **sort** by biggest discount, most dollars saved, or price. Filter state lives in the URL hash, so a filtered view is a shareable link.
- **Deal detail pages** (`#/deal/<id>`) with the full price math, the verdict and its evidence, the price source, the check time, and the store link.
- **Same product, two stores**: the MacBook Air 13 M5 (512GB/16GB) at Amazon ($999) vs Best Buy ($1,049), both prices verified live in the build session.
- **Works offline**: a static site, no network request, no framework, system fonts, no images. Open `app/index.html` in desktop Chrome or serve the `app/` folder with any static server (`node serve.mjs` serves it at http://localhost:8080).

## Deals

36 deals, checked 27 Nov 2026, 15:00 WIB. Sources: TechSpot, TopSave, TradingView / Benzinga, Best Buy roundup, Pete Matheson. Prices move during Black Friday — confirm the price on the store page before you buy. One prep deal (Keychron K2) was dropped during re-check because its source page showed two conflicting prices for it, and replaced with a deal verified in the same session (Apple AirTag 4-pack, $79 vs $100).

## Layout

- `app/index.html` — page shell, header, controls, footer
- `app/main.js` — hash routing, filter state, rendering
- `app/data.js` — the 36 verified deals, sources, cross-store comparison
- `app/views.js` — list, detail and comparison rendering
- `app/filters.js` — price math, verdict rule, store links, search/filter/sort
- `app/style.css` — all styling
- `main.ts` — hand-in program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
- `screenshots/` — real renders of the site in a browser (desktop list, deal detail, phone list, best-savings sort)

---

<sub>Entered on [make.fun](https://make.fun/?ref=ppee1fs7&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
