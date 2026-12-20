# Provider validation · 3.0.0

Executed 2026-12-20 with Chrome 159, Node 26, Playwright 1.66.1, Carbon React 1.123.0. Synthetic company **Meridian Works** uses identical brand input [external example profile](../../templates/brand-profile.example.json) through the provider CLI, not project-specific content in the professional knowledge modules. Original illustrative material/metrics do not assert real customers, features or outcomes.

## Actual outputs

| Test | Default provider | Brand adapted / responsive |
| --- | --- | --- |
| A. Technology company site, Geist | [1280px screenshot](renders/geist-default.png) | [1280px](renders/geist-brand.png), [390px](renders/geist-brand-mobile.png) |
| B. Enterprise work orders, Carbon | [1280px screenshot](renders/carbon-default.png) | [1280px](renders/carbon-brand.png), [390px with record creation test](renders/carbon-brand-mobile.png) |
| C. A4 pilot promotional sheet, IBM Design Language | [PDF](renders/idl-default.pdf), [page render](renders/idl-default.png) | [PDF](renders/idl-brand.pdf), [page render](renders/idl-brand.png) |
| D. Same explicit profile | [Profile JSON](../../templates/brand-profile.example.json) | All three branded outputs above; recorded provider-scoped action/field and font mapping |

[Executed rule checks with actual values, expected values and outcomes](renders/checks.json). Final run: **45/45 passed**. Chrome DevTools confirmed actual loaded Geist, IBM Plex and Noto Sans SC web-font glyphs across the applicable fixtures.

## Reproduce and inspect
```bash
cd tests/provider-validation
npm ci --legacy-peer-deps
npm run validate
# Optional if system poppler is available:
pdftoppm -r 120 -singlefile -png renders/idl-brand.pdf renders/idl-brand
pdftoppm -r 120 -singlefile -png renders/idl-default.pdf renders/idl-default
```
Set CHROME_PATH to a locally installed Chrome executable if needed; otherwise macOS system Chrome or Playwright-installed Chromium is used. Set ANDS_RENDER_DIR to direct renders to a separate output location. The validation script builds actual official React components with esbuild, starts a loopback-only server, loads licensed web fonts from dependencies (Carbon's CDN requests are routed to local Plex files where available), renders both default and brand variations, exercises interaction and fault detection, and exits with failure if any check fails. The default test outputs are included for inspection. [Font licenses and dependency notices](THIRD_PARTY_NOTICES.md).

## Design verification report

| Surface | Observed evidence and visual decision | Limitations |
| --- | --- | --- |
| A / G-TYPE, G-COLOR, G-LAYOUT, G-INTERACTION | Desktop heading 48/56/600/-2.88px and 32/40 at narrow size. Original grid and neutral surface support the message before example telemetry. Brand green applied to action, not success indicator; default type Geist switched to Plex with real optical text comparison. The long hero reasonably wraps across three lines at mobile, and button focus ring and 44px hit target remain discoverable. Checked ordinary primary contrast 17.93:1 default and 8.14:1 brand; injected light button background and 20px target were detected. | Static one-page site; no dark theme, form workflow, animation, real product media or external navigation tested. CJK specimen is brief. |
| B / C-COMPONENTS, C-LAYOUT, C-COLOR, C-ACCESS | Actual Header, Grid, DataTable, Button, Tag and Modal from official Carbon React. Table sort, filter, modal cancellation and creation tested; 5 rows became 6. Theme variables apply green action and darker hover while blue/green/gray status tags retain their own meaning. First mobile review revealed search was too narrow and table clipping was unclear. Revised toolbar into two rows, added scroll instruction and verified contained horizontal scrolling with no page overflow. Initial automated theme checks raced CSS transitions; waiting for stable values stabilized evidence. Injected theme contrast defect detected. | White theme only, simulated local operation, no database, permission transitions, complex chart or exhaustive screen-reader/keyboard audit. |
| C / I-GRID, I-TYPE, I-COLOR, I-COMPOSITION | A4 210×297mm, 16mm live margins, 4 equal 41.5mm columns with 4mm gutters, handheld 2mm base. 42/50pt title keeps publisher-style leading; brand uses external green field while baseline uses IBM blue. Asymmetric title/diagram/large period hierarchy leads to two aligned scope checks. The first graphic lacked printed stage labels; added Capture/Review/Resolve and adjusted vertical field. Both PDFs verified exactly one page (594.96×841.92pt), text bounds inside page, 594 extracted chars including Chinese. White on brand green 8.14:1; unequal injected columns detected. | Digital print proof only; no output profile/physical stock, bleed, printer proof or tagged PDF conformance. Diagram is a simple original explanatory graphic, not actual operational evidence. |
| D / ROUTING | CLI resolves exact manifest and topic paths for all three independently; profile ID meridian-example common. Hero and web button, official Carbon theme button and A4 field carry same brand green, and each preserves its own layout/type/component model. Open Noto Sans SC variable font (5.3.2, OFL) is loaded for actual mixed-script glyphs, confirmed through Chrome DevTools; compare optical texture before changing longer role styles. Provider default and brand output reviewed side by side at overview and full render sizes. | No real FindFire configuration was used. Results concern one synthetic brand, two UI sizes and one PDF format. |

This validates provider dispatch, selected visual rules, external brand integration, actual package use and representative fault detection. Component-by-component conformance, full application behavior, all themes, accessibility AT coverage, commercial reader outcomes and print production remain unverified. See each provider's source inventory and coverage status for knowledge limitations. Historical test assets in [scenarios](../scenarios.md) remain available.
