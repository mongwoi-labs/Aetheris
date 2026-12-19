# Aetheris
**Feel the atmosphere. Understand the world.**

An original, privacy-conscious, browser-first weather workspace. The Atmospheric Core is a procedural dimensional illustration driven by actual weather codes, not radar or satellite imagery.

## Start
Requires Node 22+ for tests. No runtime dependencies, accounts or API keys for the noncommercial Open-Meteo endpoint.

    npm test
    npm run check
    python3 -m http.server 8080

Open http://localhost:8080. HTTPS is required for browser geolocation except on localhost. Select a city or use approximate network detection. No GPS permission is requested; see the V0.2 section for automatic approximate network lookup.

## Data and limitations
Weather and geocoding: [Open-Meteo](https://open-meteo.com/). Air quality: CAMS via Open-Meteo. Data is modeled, not an on-device measurement. Local weather can differ. Exact indoor readings need a calibrated sensor; no sensor connection is implemented. Official warning feeds are not integrated; consult your national meteorological authority. Weather data can be delayed or unavailable. This is not an emergency service.

The free hosted provider is for noncommercial use under its terms and limits; review licensing before commercial deployment. No advertising or telemetry. Selected coordinates (rounded to 3 decimal places) are transmitted to providers. Saved cities, unit/theme preferences and a single last-known forecast are stored in the browser. Clear them in Locations. No server-side database.

## Architecture
- index.html: semantic static shell
- src/style.css: responsive visual system, CSS depth and motion
- src/art.js: original condition-driven SVG sculpture
- src/weather.js: provider adapters, validation, units and time formatting
- src/app.js: presentation, location search, caching, accessibility and controls
- sw.js: offline shell (not a live forecast)
- tests: deterministic tests of weather logic
- .github/workflows/pages.yml: verification, static artifact, Pages deployment

No paid services or backend required for this noncommercial release. JavaScript modules are deliberately dependency-free to keep the bundle small and maintainable; heavier 3D engines are not justified for the initial visual scene.

## Pages
In Settings → Pages select GitHub Actions. The workflow tests and uploads the static site, then deploys on main. Published URL is expected to be https://mongwoi-labs.github.io/Aetheris/ only after a successful deployment. Roll back by reverting a release commit and rerunning the workflow. All paths are relative.

## Quality
See docs/QUALITY.md. The 100/100 excellence target is a goal, not a self-certified score. Real device, accessibility, provider, visual and live release checks remain required before claiming production readiness.

## V0.2 — Orbital Observatory
The first visit uses an approximate GeoJS IP-area lookup without GPS prompts. It may report a carrier hub or VPN exit; it is never proof of a user's physical location. Auto lookup is optional, and a selected town is restored before any automatic lookup. Public Manikchhari town coordinates (GeoNames ID 1462681, CC BY 4.0) supplement global geocoding; they are not a private address. Coordinates can also be entered manually. Open-Meteo selects a land grid cell and uses model elevation downscaling; the UI exposes grid coordinates and valid local time separately from the selected place. Provider data is still modeled, not a thermometer measurement. 
The original procedural SVG remains a fallback for the new native WebGL ray-traced atmospheric scene. Graphics are optional, limited to a small canvas, paused when hidden and static under reduced motion.

## V0.3 — Volumetric Atmosphere
Current readings display one decimal place when supplied; this is display precision, not measurement accuracy. Model valid time, data age, requested point, grid point and geographic offset are separate. Out-of-range current fields are unavailable instead of silently clamped. Weather codes retain intensity distinctions. The WebGL renderer integrates a procedural cloud-density volume with directional light and self-shadowing; it reacts to modeled cloud cover, precipitation, wind, temperature and daylight. It is illustrative, not a photograph or radar. Browser fallback and reduced motion are retained. See Open-Meteo documentation for model resolution and update intervals.

## V0.4 — Global Atmospheric Search
Search worldwide settlements and administrative reference points through Open-Meteo/GeoNames. A small curated regional index includes Siberia, Alaska, Sahara and selected country/district examples, each explicitly mapped to named representative locations, not a region-wide temperature. Any valid latitude/longitude can be entered; coordinates use nearest grid selection instead of forcing land. Search is user-triggered, not background autocomplete. Eight recent locations and favorites are stored locally. The local clock, forecast valid time, source, requested point and grid point remain separate. Region reference points are attributed to GeoNames (CC BY 4.0); the broader hosted geocoder remains subject to its terms. The weather artwork is procedural, inspired by realistic cloud/solar/lunar references, not externally copied stock imagery.

## V0.5 — Atmospheric Verification
The release workflow compares up to eight recent airport METAR observations from NOAA Aviation Weather Center with the nearest Open-Meteo model timestamp (within 30 minutes) at the reported station point and elevation where available. A public verification page and JSON report are generated for each release; they are snapshots, not live observations or long-term forecast skill. Missing observations and API errors remain unavailable. The previous six screenshot artifacts were independently inspected: shorten location heading, prioritize temperature on mobile, collapse technical diagnostics. New tests check mobile temperature visibility and capture an additional mobile hero screenshot.
