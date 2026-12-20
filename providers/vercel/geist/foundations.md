# Geist foundations and web design

Scope: Vercel's public web design specification; implementation-independent synthesis. Source IDs point to official pages. See [source inventory](sources.csv). Case references lead to public examples, not reusable Vercel assets.

## G-TYPE · Typography
[Typography](https://vercel.com/geist/typography) and [font](https://vercel.com/font).

- Set page/section titles with heading styles 72, 64, 56, 48, 40, 32, 24, 20, 16 or 14 px. Use role-specific line height, weight and tracking from [tokens](tokens.json), not browser heading defaults. Reduce the role at narrower widths when needed; do not shrink arbitrary text to squeeze a layout.
- Button text styles 16/14/12 correspond to large/default/tiny embedded buttons. Labels support compact one-line information; copy styles have more generous leading for multiple lines. Label 14 is the usual menu style, label 13 secondary/number fields, label 12 dense tertiary content. For longer marketing copy, 20–24; modal copy 16; general copy 14.
- Use Geist Sans for interface and Mono for code and aligned technical data; verify variable weight and tabular numbers. Serif and Pixel are available family options, each requiring a deliberate role. Use original style-specific strong/subtle modifiers, with dark/secondary color for the heading subtle variant. The font site identifies language coverage; CJK fallbacks are a local choice.
- Case: compare label 14 versus copy 14 in official typography specimens; identical size, different reading role. Review line height, number alignment and real mixed-language copy.

## G-COLOR · Color and themes
[Colors](https://vercel.com/geist/colors).

- Two page backgrounds. Background 1 is usual, Background 2 is a restrained secondary surface. Each hue scale (gray, gray-alpha, blue, red, amber, green, teal, purple, pink and backgrounds as shown) encodes roles: 1–3 component surface states, 4–6 border states, 7–8 strongly colored surfaces, 9–10 secondary/primary foregrounds. Choose values within a hue by intended state. Preserve text/support distinction and state cues in both themes.
- Default to opaque gray for boundaries, fills, icons and type. Use gray-alpha where underlying color should participate, e.g. translucent shadows or overlays. Overlapping alpha borders create unintended intersections; construct a single shared edge.
- Cases: gray vs alpha border intersections and transparent vs opaque shadows on the color page; verify the divider has one edge and shadow has no opaque halo. Compare component background hover/active and foreground values in both themes.
- Verify rendered contrast, including P3 and sRGB fallback. Brand mappings must preserve the semantic assignments, particularly for error and warning.

## G-LAYOUT · Grid and materials
[Grid](https://vercel.com/geist/grid), [Materials](https://vercel.com/geist/materials), [Web Interface Guidelines](https://vercel.com/design/guidelines).

- For marketing layouts where the cell scaffolding communicates structure, use a two-axis grid with explicit row/column counts at mobile, tablet and desktop, optionally hiding individual guides. Use opaque cells to cover underlying guides. A simple responsive collection can use a regular CSS grid. Keep decorative guides out of accessibility tree and tab order following reading order.
- Distinguish resting surfaces (base/small 6px, medium/large 12px) from tooltip 6px, menu/modal 12px and fullscreen 16px floating roles. Elevation increases with layer, align z-order and use the minimum lift that communicates depth. Tooltips alone use a pointed stem. Verify focus visibility and separation in both themes.
- Case: responsive grid, hidden guides and overlapping-cell examples illustrate where alignment stays predictable. Materials page compares flat and floating roles. Use source component samples for any exact dimensions not listed here.
- The public grid examples do not establish a universal print spacing scale or required global marketing page width. Record page-specific margins/columns and spacing as implementation choices where the official guidance leaves them open.

## G-INTERACTION · Web interface details
[Web Interface Guidelines](https://vercel.com/design/guidelines) (living companion guidance, not a component package).

| Branch | Operational review |
| --- | --- |
| Interactions | Keyboard and visible unobscured focus everywhere; transfer/restore focus for dialogs; expand small desktop hits to at least 24px and mobile to 44px; mobile input 16px and zoom allowed; preserve input and paste; busy buttons retain labels; prevent flicker; recover failed optimistic changes; confirm destructive tasks or support undo; URL state for share/navigation. |
| Animation | Respect reduced motion; favor transform/opacity, intentional origin and interruptible transitions; motion clarifies causality. |
| Layout | Check safe areas, actual device widths, optically align icons/text, avoid unnecessary scroll and overflow, test responsive states. |
| Content | Semantic landmarks, headings and controls, status announced politely, meaningful alternatives, realistic long/empty/error content, resilient text wrapping. |
| Forms | Labels, autocomplete and appropriate input type; show and associate errors; maintain usable draft, submission and network states. |
| Performance | Reserve dimensions to prevent shift; lazy-load below fold, prioritize visible imagery and fonts; minimize rerenders and costly layout work. |
| Design and copy | Intentional borders, gradients, contrast and interactions; clear action labels naming result, numerical consistency and locale-aware format; follow current source for detailed copy casing and punctuation. |

## G-IMAGERY · Graphics and extended assets
[Brands](https://vercel.com/geist/brands), [Terminal](https://vercel.com/geist/terminal), [Browser](https://vercel.com/geist/browser), [Phone](https://vercel.com/geist/phone).

- Browser and phone frame examples contextualize real web/mobile output. Keep screenshots truthful, meaningful, legible and accessible; label synthetic captures. Use the original brand artwork only with applicable rights.
- Official brand navigation covers Vercel, Next.js, Turbo, v0, eve and AI SDK. Respect each brand's mark guidance and spacing for authorized use. Other brands supply their own marks.
- Terminal palette has two separate themes, neutral hierarchy and contrast-checked ANSI colors; use Mono and read the downloadable format-specific values/terms. Terminal colors are scoped to terminal surfaces.
- General photography, illustration systems, editorial/print and full quantitative chart semantics are not comprehensively specified by Geist's public site. Record original art direction and chart/print decisions as project or brand adaptations.
