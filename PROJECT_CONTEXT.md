# Fanverse India — Workspace Handoff & Starter Prompt

Open this folder as your workspace in Antigravity IDE or the Antigravity app. **[AGENTS.md](./AGENTS.md)** at the repo root is automatically discovered as a directory rule so every new conversation in this workspace already knows the architecture, conventions, and design rules.

---

## Starter Prompt (Optional Copy-Paste for Any New Chat)
> You are working on **Fanverse India**, a zero-build static HTML/CSS/vanilla JS Indian franchise sports almanac (`index.html`, `cricket.html`, `football.html`, `hockey.html`, `hockey-men.html`, `hockey-women.html`, `kabaddi.html`, `my-city.html`, `my-teams.html`, `styles.css`, `js/theme-engine.js`, `js/india-map.js`, `js/sport-pages.js`).
> Follow all rules in `AGENTS.md`: preserve classic `<script>` tags (`file://`-safe), keep `"Hello fans / welcome"` unboxed on Home, enforce 1-favorite-team-per-league in `sessionStorage`, preserve non-distorting Hike-style horizon SVGs & Festival modes, use only original geometric crests (`FANVERSE_CREATE_CREST`) with zero third-party logos, and verify changes with static link/brace checks and Chrome headless renders.

---

## Quick Map
| Area | File | Key Symbols |
| :--- | :--- | :--- |
| Sky, Themes, Heritage SVGs & Festival Drawer | [js/theme-engine.js](./js/theme-engine.js) | `initThemeEngine`, `MONUMENT_POOL`, `CULTURE_POOL`, `FESTIVAL_PROFILES`, `toggleOnePerLeagueTeam` |
| India Map & 27 City Pins | [js/india-map.js](./js/india-map.js) | `CITY_META`, `renderIndiaMapView`, `renderCitySelectorIndiaMap` |
| Leagues, Original Badges, Attax Card & Search | [js/sport-pages.js](./js/sport-pages.js) | `SPORT_DATA`, `TEAM_FORT_META`, `createCrestSVG`, `openGlobalTeamModal`, `renderSportSubpage`, `initGlobalSearch` |
| Favorites Wrapped & PNG Export | [my-teams.html](./my-teams.html) | `?teams=...` share URL, `1080×1350` Canvas PNG export |
| City Hub | [my-city.html](./my-city.html) | Active-only default, defunct toggle, `?city=<mapKey>` |
| Design System & Responsive Rules | [styles.css](./styles.css) | Dark/Light + 6 scene tokens, `.attax-*`, `.search-*`, `.horizon-stickers-row` |
| Portfolio Overview | [README.md](./README.md) | Stack summary & IP non-affiliation notice |
