# Carbon evaluation · Stable v11

Use [foundations](foundations.md), [components](components.md) and [patterns](patterns.md). Inspect official implementation version and component-specific tabs, then actual surface.

| Rule | Automated or inspectable evidence | Visual and behavioral test |
| --- | --- | --- |
| C-TYPE | Compare productive/expressive role styles to @carbon/type, loaded IBM Plex/fallback. | Dense text and task hierarchy; mixed scripts and long labels. |
| C-COLOR | Compare active layer, text, field, status and primary button states against @carbon/themes + approved brand overrides; check contrast. | Distinguishable layers, consistent semantic states and focus in applicable themes. |
| C-LAYOUT | Verify official breakpoints/grid, spacing tokens, no global horizontal clipping or offscreen action. | Shell and content axes, density and responsive reflow; contained overflow is accessible. |
| C-MOTION | Verify supported component state and package easing, reduced motion. | Efficient transitions and relevant feedback. |
| C-ACCESS | Check semantic names, keyboard/focus, contrast, tab order, labels and announced errors. | Keyboard-only path and screen-reader testing where required. |
| C-COMPONENTS | Inspect official dependency and chosen variants; exercise selected sorting, filter, selection, submit, disabled, loading and failure paths. | Compare guideline/state examples and task completion. |
| C-PATTERNS / C-EXPERIENCES | Validate action semantics, empty/error states and experience stage; inspect AI disclosure when relevant. | Check real scenario and recovery rather than isolated component screenshot. |
| C-DATA / C-IMAGERY | Check chart palette/order, data scale, labels, alternate text/data, icon size and names. | Clear comparisons, no misleading visual encodings or unnecessary graphics. |

[Validation cases](../../../tests/provider-validation/README.md) test actual Carbon React table/action controls, token values, interactions and a small injected fault. They do not establish universal Carbon compliance.
