# Excellence protocol — 100/100 target

This initial release targets distinctive, performant design without a heavyweight graphics engine. The current design concept is a scientific atmospheric sculpture with layered optics and condition-specific geometry. The alternative flat interface is the semantic text and numerical readings, which remain usable without the artwork.

## Mandatory evidence
Verify actual provider access, search, permission denial, location accuracy handling, all weather types, Celsius/Fahrenheit, 24/48 hour forecast, local time, saved city deletion, offline and stale data, missing values, responsive widths 320/390/768/1440, keyboard focus, screen-reader output, reduced motion, contrast, and actual Pages revision. Record screenshots and measured results.

Unit tests and syntax/build checks do not establish live-provider reliability or visual quality. Do not award a numerical design score without evidence for all twenty checkpoints. No sensor or official alerts are claimed as implemented. Do not use a decorative visualization as radar.

## Release gates
No fabricated data; no secrets; location permission; visible data provenance and stale state; functional tests; privacy review; accessibility and performance verification; provider terms; verified deployment. No commercial launch using the noncommercial API.

## V0.2 checks
Test startup with a network result in the wrong city, selection of the Manikchhari town reference point, persistence of the explicit selection, unavailable network lookup, malformed coordinates, no GPS permission call, and source labeling. Actual WebGL shader rendering, visual inspection and live data require a browser test; syntax checks do not prove shader compilation. No claim of accuracy at the user's exact position.

Location-cache hardening: explicitly switching back to network area clears the previous selected-town cache. Air-quality freshness is shown separately. Shader smoothstep intervals are ordered for portability. Browser-level verification is still required.

V0.3: validate current-field ranges, monotonic forecast times, weather-code detail, data age, display precision and grid offset. Volumetric shader uses bounded ray integration, directional lighting and shadows; actual GPU output and performance require browser evidence. Higher display precision does not establish forecast accuracy. No direct sensor or independent station comparison is claimed.

V0.3 browser harness validates wrong IP override, local town persistence, coordinates, decimal unit conversion, forecast length, four actual GPU-rendered scenes and 320px width. Evidence screenshots use deterministic test data. Optional live provider probe requests the public town point, not a user's private location; it verifies schema/freshness, not meteorological accuracy against a physical thermometer.

V0.4: curated broad-region matches and country/district aliases, live global geocoding, explicit point labels, local recent history, local time separated from data-valid time, keyboard result navigation, nearest grid for explicit coordinates, thermal palettes, and finer cloud shading. Unit/browser checks verify behavior; illustrative fixtures do not measure weather accuracy or establish subjective 100/100 design quality.

Chromium regression extends actual interaction checks to the Siberia shortcut, named Yakutsk selection and request coordinates, region attribution, local clock, recent places, Alaska search, Escape dismissal and coordinate search. The weather response is intercepted with deterministic fixtures; the separate provider probe tests genuine API availability.

V0.5 independent screenshot review of V0.4 artifact 17295826043: actual rendered rain, snow, storm and sunny scenes present; desktop title wraps excessively; mobile current temperature below the first viewport due to search and provenance. Corrections shorten heading, collapse metadata, reduce mobile search/intro height and add first-screen temperature assertion. NOAA METAR comparison uses observed station coordinates, optional elevation, latest valid report within 2 hours and model sample within 30 minutes; report all missing values and signed/absolute differences. No numerical design score or global forecast accuracy guarantee is claimed.
