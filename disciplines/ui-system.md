# Create or Refine a Product Design System

Use this workflow for a product UI system or the UI portion of a Hybrid system. Follow [asset governance](../core/asset-governance.md) and the [Showcase workflow](../core/showcase.md) for ownership, staging, synchronization, delivery and review. This module covers UI specification, tokens, component examples and product-surface checks.

## Context Modes

- **Concept Mode.** Use with visual references, screenshots, a moodboard or an idea before there is a code project. Analyze surface, audience, mood, density and interaction. Produce direction notes, token or DESIGN.md drafts and showcase prototypes as requested. Skip project intake and leave the framework and component target open.
- **Project Mode.** Use when the user wants to create, refine or apply a system in a codebase. Inspect only what the task needs. Prefer the project's existing framework, styling, UI and icon libraries, and directory conventions. Confirm additions of third-party UI, fonts, icons, motion or styling dependencies.

Use the creation/refinement workflow below for the system itself. For changes to UI governed by an established system, use [Apply an existing design system](ui-apply.md).

## Hard Gate

Before creating or changing production design system files in Create / Refine Design System Mode, confirm the product surface and visual direction.

Use the existing approved direction when the requested changes maintain it.

### 1. Product Surface

Ask where the product primarily runs, unless the user has already made it clear.

Examples:

- Website / marketing site
- SaaS dashboard / admin console
- Mobile app
- Tablet app
- Desktop app
- Mini program
- TV / kiosk
- Game / interactive courseware

Do not separately ask for primary interaction mode. Infer it from the product surface and project constraints:

- Mobile, tablet, kiosk, and courseware imply touch-first.
- Website and dashboard imply mouse/keyboard with responsive touch support.
- TV implies remote-control or focus-navigation constraints.
- Existing project docs and runtime constraints override generic assumptions.

### 2. Visual Direction

Use the references and direction already supplied by the user. If the direction is unclear, ask for visual references or a short description of the desired mood, audience and personality. Summarize one to three directions and confirm one before writing production system files. Supplying both the surface and its intended visual reference can establish the direction.

## Workflow

### 1. Audit The Current UI

In Concept Mode, skip this step.

In Project Mode, read only enough of the project to safely complete the request.

For design-system creation, refinement, or screen-level UI work:

- Read `package.json` to identify framework, build scripts, UI libraries, icon libraries, styling tools, and useful verification commands.
- Locate routing and page structure, such as `src/pages`, `src/features`, `src/routes`, `src/App.tsx`, `app/`, `pages/`, `src/views`, or `pages/`.
- Locate styling sources, such as global CSS, Tailwind config, CSS modules, theme files, or existing token files.
- Locate reusable UI, such as `src/components`, `src/components/ui`, `src/components/design-system`, or framework-specific component folders.
- Inspect representative pages, especially entry/home flows and screens the user already likes.
- Inventory existing colors, typography, spacing, radius, shadows, density, and motion patterns.
- Check platform constraints such as mobile, tablet, WebView, accessibility, or touch-first requirements.

For tiny UI edits, use [the apply workflow](ui-apply.md).

### 2. Gather Visual Direction

Use the confirmed product surface to interpret the references. A design system can have different presentation forms; do not force every system into a website-like showcase.

If references exist:

- Read local HTML, screenshots, design files, or reference folders when available.
- Extract spacing, type hierarchy, radius, shadow, information density, motion style, layout traits, and color roles.
- Distinguish what to borrow from what to avoid. Do not copy a reference literally.

If references do not exist:

- Ask concise questions about tone, audience, and examples in words.
- Convert the user's description into 1-3 named visual directions.

Confirm the selected direction before implementation if it is still unconfirmed.

### 3. Handle existing design debt

Migrate legacy screens incrementally. Apply the system to new or edited surfaces and prefer scoped adaptation when old styles conflict. Confirm promotion of reusable local decisions before recording them in project standards.

### 4. Define The Architecture

For a standalone UI system, use this default structure unless the project already has a better convention:

```text
design/
├── DESIGN.md
├── showcase/
│   └── index.html
└── tokens/
    ├── tokens.ts
    ├── tokens.json
    └── tokens.css
```

Place project-specific decisions in the project, not in this skill. If the project needs reference files, put them under the project such as `design/references/` or `design/decisions/`.

For the UI portion of a Hybrid system, follow the parent system's specification, token and preview layout. Reuse its canonical values and add only UI-specific rules and token extensions. Place UI proofs in the Hybrid Showcase's UI area or link to them from that area.

### 5. Write Tokens

Create semantic token groups, not just raw palettes:

- `color`: background, surface, text, border, action, status, reward/playful, focus.
- `space`: 4px-based scale with product-specific rhythm.
- `typography`: font family, display/title/section/body/caption levels.
- `radius`: small controls through large panels.
- `shadow`: separate action, HUD, card, panel, modal, and inner shadows.
- `density`: roomy, balanced, compact.
- `motion`: durations, easing, press/float transforms.

When applying a professional provider, take its actual scales and role vocabulary first; the groups and examples above are for independent system construction. Tokens should use explicit hex/rgba values for important visuals, especially when Android WebView or embedded runtimes matter.

### 6. Write DESIGN.md

Make `DESIGN.md` readable by future AI agents.

Cover:

- Visual theme and atmosphere.
- Color intent and color proportions.
- Typography rules.
- Spacing system.
- Radius system.
- Shadow rhythm.
- Information density.
- Motion style.
- Layout patterns.
- AI generation rules.

Use natural design language plus exact values where they matter. Explain why each choice exists.

Use the [DESIGN.md example](../references/DESIGN-md-example.md) as the structural reference. It is modeled after the strong part of a token/design-intent handoff: visual theme, color roles, typography rules, component styling, layout principles, depth, Do/Don't, responsive behavior, agent prompt guide, and iteration audit guide.

### 7. Represent Base Components In Showcase

Create or refine a small visual proof set first:

- Button
- Input
- Card

Represent these as HTML/CSS examples in the standalone showcase unless the user explicitly asks for an engineering component library. For touch-first products, keep core controls at least 44px tall and include pressed/active feedback.

Do not create `design-system/components.md` by default. Put essential component intent in `DESIGN.md`, and make the concrete visual form visible in `design/showcase/index.html`.

If the user asks to build a component library, create framework-native reusable components that match the design system, such as React/Vue/Svelte components in the project's existing component location.

### 8. Build a UI Showcase

Start with a **Component Foundation Showcase**. In a standalone UI system, use `design/showcase/index.html` or the established project path. Choose its canvas from the product surface without a separate format decision. Use a tablet app canvas for a tablet product, a touch-first mobile canvas for a phone product, a desktop or dashboard canvas for desktop workflows, or an interactive stage for a game or courseware. A website can use a web canvas.

Use another form when requested, or update the established design-system route when the scope calls for it. If the existing form feels wrong to the user, recommend alternatives based on the product surface and confirm the form before rebuilding:

- **Component Foundation Showcase**: default; compact canvas that displays components, states, density, and token usage.
- **Product Surface Showcase**: a realistic app/screen sample for the product's primary device, such as tablet classroom, dashboard, mobile flow, or courseware stage.
- **Official Website Showcase**: marketing/webpage-style presentation with nav, hero, sections, proof blocks, and CTA; use only for web or brand-site needs.
- **Real Framework Component Showcase**: implemented in the project's frontend framework and importable component layer. Use when a component library or integrated component examples are requested.
- **Design Guidelines Portal**: documentation-heavy portal like a design system website; use when the user wants browsable rules and long-form guidance.
- **Token Spec Preview**: token-first page showing palette, type, spacing, radius, shadows, motion, Do/Don't, and AI prompt examples.

Link the project's effective token CSS, commonly `design/tokens/tokens.css`, for a standalone browser preview. Select examples that demonstrate the system's intended use:

- Keep text minimal: short headings, labels, swatches, and component samples.
- Avoid excessive nested containers.
- Let the product canvas guide the reading order. For a component gallery, a short header, representative surface, component groups and token samples can provide a clear progression.
- Do not show long token values unless the user asks.
- Do not use decorative gradients, blobs, or large illustrations unless the selected direction calls for them.
- Demonstrate applicable variants and states (default, secondary, reward/success, danger, focus, pressed, disabled, loading, input helper/error), with feedback and motion. Include density, type, space, radius, shadow, layout, and correct and incorrect use where they clarify a decision. Use representative screens for responsive behavior and composite components.

#### Showcase Nesting & Layout Rules

To avoid visual noise (such as "Double-Carding" or nested shadow/border noise) in the showcase, enforce the following host container rules for components to ensure compatibility across different color themes:

1. **Atomic / Floating Controls**:
   - *Definition*: Components without an integrated shadow, border, or base panel (e.g., buttons, badges, basic text inputs).
   - *Showcase Rule*: Must be wrapped in a design-system-defined container/card background (e.g., Card/Panel component or system card background token) to provide contrast. Hardcoding specific color values (like white) is strictly prohibited; abstract semantic colors or host components must be used to ensure adaptability across different color themes (e.g., dark mode, theme variants).
2. **Self-Contained / Panel Components**:
   - *Definition*: Components that already include their own background, border-radius, and shadow (e.g., Bento chat input areas, voice input popups, composite content panels).
   - *Showcase Rule*: Follow the "No Double-Shelling" principle; nesting inside other card containers with borders/shadows is strictly prohibited. These must be placed directly on the showcase default App Background Token. Only non-background, non-shadow, non-border layout containers (e.g., width-constrained or centered containers) are permitted for layout assistance.

### 9. Synchronize UI assets

Follow the common synchronization workflow. For approved changes in reusable component behavior, update the framework component and its examples together when both are in scope. Keep existing consumers on the incremental migration path.

### 10. Verify the UI system

Run the project’s available non-visual checks before declaring completion.

Typical checks:

```bash
npm run lint
npm run build
```

Also validate token JSON when present:

```bash
python3 -m json.tool design/tokens/tokens.json
```

Do a code-level visual risk review:

- obvious overflow risks
- hover-only interactions
- missing active/focus/disabled/loading states
- unsupported CSS for the target platform
- token drift
- newly introduced one-off styles
- layout choices likely to clip text or controls
- showcase nesting alignment (atomic controls sit on system-themed container backgrounds; self-contained components avoid double-carding without hardcoded colors)

Use the common rendered review and inspect UI samples on the relevant devices and viewport sizes. Check composition, clipping, typography, color, media and responsive reflow. Exercise applicable keyboard, touch or focus navigation, check feedback and reduced motion where relevant, and measure core touch controls. Compare represented values and component states with the current implementation and specification. For local UI edits, follow the lightweight verification in [the apply workflow](ui-apply.md).

## Output Summary

In the final response, mention:

- Files created or changed.
- The selected visual direction.
- The core token decisions.
- Verification commands and results.
- Any warnings that pre-existed or remain.
