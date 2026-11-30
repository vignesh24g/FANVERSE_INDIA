# Fanverse India — Workspace Agent Rules

These rules apply automatically whenever working inside the `fanverse-india` workspace.

## 1. Architecture & Script Loading Rules
- **No Build Step / No ES Modules:** Keep the project pure static HTML5, CSS3, and classic non-module JS (`<script src="./...">`) so every page works directly over `file://` as well as HTTP/GitHub Pages without CORS errors.
- **Script Order on HTML Pages:** Always load scripts in this exact order before initialization calls:
  1. `./js/theme-engine.js`
  2. `./js/india-map.js`
  3. `./js/sport-pages.js`
  4. Entry script (`./script.js` on `index.html`, or inline `window.initThemeEngine(...)` / `window.renderSportSubpage(...)`).
- **Node/npm Absence:** Do not introduce npm packages, TypeScript, JSX, or Vite builds unless the user explicitly asks to migrate the stack. Use static Python checks and headless Chrome screenshots for validation.

## 2. Core Design & Product Decisions (Do Not Revert)
- **Home Center Greeting:** Keep `"Hello fans"` and `"welcome"` centered and visually unboxed (`background: transparent`) on `index.html` so background heritage art stays clearly visible.
- **League Coverage Scope:**
  - **Cricket (`cricket.html`):** IPL and WPL.
  - **Football (`football.html`):** ISL only (do not re-add I-League).
  - **Kabaddi (`kabaddi.html`):** Pro Kabaddi League (PKL) only.
  - **Hockey (`hockey.html`, `hockey-men.html`, `hockey-women.html`):** Separate Men's HIL and Women's HIL pages reflecting recent 2024–2026 exits (`Team Gonasika`, `UP Rudras`, `Odisha Warriors`, `Ranchi Royals`).
- **Session Favorites (No Login):**
  - Store user favorites in `sessionStorage` (`fanverse_my_teams_session_v1`), strictly **1 team per league** (`window.toggleOnePerLeagueTeam`).
  - Keep `★ My Teams` and `📍 My City` in the top-left bar opposite the Dark/Light switch and clock.
- **My City (`my-city.html`):** Show **only active teams by default** (`includeDefunct = false`) with an opt-in checkbox toggle to reveal historical/defunct teams. Support `?city=<mapKey>` URL deep links.
- **Cric Attax Collector Popup (`openGlobalTeamModal`):** Keep the holographic `.attax-card` layout displaying Nickname, Fanclub Name, Stadium Capacity, Surface, City, State, Honors, Era, Trophies, and Founded (`TEAM_FORT_META` + `getTeamFortressMeta`).
- **Hike-Style Horizon & Festival Stickers (`js/theme-engine.js`, `styles.css`):**
  - Keep monuments (`MONUMENT_POOL`) and cultural characters (`CULTURE_POOL`) inside `.horizon-stickers-row` with `preserveAspectRatio="xMidYMax meet"` so artwork never stretches vertically or horizontally.
  - Keep corner artwork in `.kolam-sticker-slot` positioned cleanly above the horizon band on desktop (`hidden` on `<= 640px`, where mobile shows `2` clean horizon items without edge clipping).
  - Preserve the `4` Festival Sticker Themes (`classic`, `diwali`, `sankranti`, `heritage`) and `6` time-of-day sky scenes (`dawn`, `sunrise`, `afternoon`, `sunset`, `night`, `midnight`).

## 3. IP-Safety & Non-Affiliation Compliance
- **Zero Official Logos:** Never embed `<img>` club/league logos or official IPL, WPL, ISL, PKL, HIL, BCCI, AIFF, Hockey India, or AKFI graphics.
- **Original Badges Only:** All club crests must come from `window.FANVERSE_CREATE_CREST` in `js/sport-pages.js` (deterministic SVG geometric silhouettes + club-color gradients + text abbreviations).
- **Disclaimers:** Preserve `#drawerIpNotice`, `#siteDisclaimerFooter` across `index.html` and subpages, the `my-teams.html` PNG canvas disclaimer footer, and `README.md`.

## 4. Key Exports & Storage Keys
- `js/theme-engine.js`: `initThemeEngine`, `getSessionMyTeams`, `saveSessionMyTeams`, `toggleOnePerLeagueTeam`, `updateMyTeamsNavBadge`, `FANVERSE_HERITAGE_ASSETS` (`localStorage`: `fanverse_theme`; `sessionStorage`: `fanverse_preview_hour_v1`, `fanverse_festival_mode_v1`, `fanverse_my_teams_session_v1`).
- `js/india-map.js`: `CITY_META` (`27` cities), `renderIndiaMapView`, `renderCitySelectorIndiaMap`.
- `js/sport-pages.js`: `FANVERSE_SPORT_DATA`, `FANVERSE_CREATE_CREST`, `FANVERSE_GET_FORTRESS_META`, `FANVERSE_OPEN_TEAM_MODAL`, `renderSportSubpage`, global Search (`/` or `Ctrl+K`, `?teams=` sharing on `my-teams.html`).
- **Adding Teams/Cities:** Always verify any new `team.mapKey` exists in `CITY_GEO` in `js/india-map.js` and add matching `TEAM_FORT_META` fortress/fanclub data in `js/sport-pages.js`.
