# Geist evaluation

Source and rule context: [foundations](foundations.md), [components](components.md). Pass/fail/needs-review/n.a. are per rule and per surface. Measure actual computed values or rendered geometry, state the applicable role and compare. Brand overrides are a logged adaptation; still test all affected role and contrast conditions.

| Rule | Automated / inspectable evidence | Visual or behavioral test |
| --- | --- | --- |
| G-TYPE | Compare heading/copy/button actual size, weight, leading/tracking to the chosen role in tokens.json; verify loaded fonts. | Long heading and body at wide/narrow sizes, label/copy differentiation, mixed scripts, numeric alignment. |
| G-COLOR | Check actual foreground/background ratio (ordinary 4.5:1 and applicable large/graphics 3:1), theme and state token mapping. | Dominant neutral hierarchy, single divider edges, shadows, accessible status and focus in light/dark. |
| G-LAYOUT | Compare component role radii, measured guides/cell spans, overflow, responsive coverage. | Guide aligns text and media, surface elevation appropriate, no decorative nesting. |
| G-INTERACTION | Test visible focus, keyboard reachable actions, target hit area mobile 44px, input minimum 16px mobile, no zoom prohibition, accessible names, reduced-motion conditions. | Label stays when busy, destructive confirmation/recovery, focus management and predictable state. |
| G-IMAGERY | Check image load, media dimensions/alternatives, license and provider scope. | Visual describes actual subject/technical concept, clear evidence, no proprietary brand mimicry. |
| G-COMPONENTS | Inspect selected component's variants, state roles, aria semantics and interaction tests. | Compare relevant official case for intended use and documented gaps. |

The [fixture and fault checks](../../../tests/provider-validation/README.md) exercise representative typography, contrast, mobile targets and overflow. Record untested states explicitly.
