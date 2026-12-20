# Apply an Existing Product Design System

Use this application workflow when [system selection](../core/system-selection.md) identifies an applicable project or shared design system for product UI. Check writes against [asset governance](../core/asset-governance.md).

In this mode, the selected system and approved brand adaptations govern design. If a professional provider is selected, follow its own component guidance and implementation path. Do **not** invent a new visual direction, palette, spacing rhythm, component style, or interaction language unless the user explicitly asks to evolve the design system.

Before changing UI, do this:

1. Read the selected system's design entry and applicable rules. Use the project's actual paths and file naming.
2. Read relevant tokens or themes as referenced by the system. Common locations include `design/tokens/tokens.ts`, `design/tokens/tokens.css` and `design/tokens/tokens.json`.
3. Inspect existing design-system components if present, such as `src/components/design-system/*`.
4. Inspect the target screen/component and nearby UI that already follows the system.
5. Identify which design-system rules apply: color roles, type scale, spacing, radius, shadow, density, motion, touch targets, and platform constraints.

When implementing UI:

- Prefer existing tokens, component variants, and local UI patterns over new one-off styles.
- Use explicit hex/rgba values when the project requires older WebView or embedded runtime compatibility.
- Keep component behavior aligned with the product surface, such as touch-first tablet, mobile, dashboard, or courseware.
- Preserve existing design-system source files unless the user explicitly asks to update them.
- If a needed pattern is missing from the design system, either keep it as a local product-specific exception or ask whether to extend the design system.
- Record local improvements with the project. When the user wants to promote a lesson to a shared system, use the [evolution workflow](../evolution/workflow.md).

Verification in this mode:

- For a tiny edit, run the smallest useful check. For screen-level edits, use the project’s normal checks when available.
- For small or partial edits, use browser QA when requested or when the project requires it. For a complete visual deliverable, render and inspect the affected surfaces at the target sizes.
- For substantial composition changes, compare the current and revised screens with the same task and data. Use the [visual critique](../core/visual-qa.md#critique-the-design-independently) to check emphasis and scan order within approved rules.
- Confirm the final UI follows the existing `DESIGN.md` and token intent, not just that it compiles.

## Choose the depth

- **Tiny edit** (copy, spacing, existing color or state): inspect the target, nearest pattern and relevant token or rule. Keep the edit local.
- **Screen-level edit**: read the applicable design intent and relevant tokens, route and nearby UI. Prioritize information architecture, layout, component hierarchy, states, color, then motion. Preserve data flow, routes and accessibility semantics. Check focus, pressed, disabled, loading and error states as applicable.
- **System evolution**: follow [creation and refinement](ui-system.md) when changing the intended direction, tokens, DESIGN.md, showcase or reusable patterns. Keep legacy migrations incremental and confirm promotion of local exceptions.

Report what changed and the checks actually run. For touch-first or embedded products, preserve the local interaction model, avoid hover-only interaction and keep core targets at least 44px.
