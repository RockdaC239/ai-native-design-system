# Create or Refine a Product Design System

Tokens lock concrete values. `DESIGN.md` expresses intent, constraints and generation guidance. Showcase makes the rules visible in components and states. The project retains ownership of all three.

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

Do not ask which showcase shape to create by default. The default showcase is a **component foundation showcase**: a polished visual canvas that demonstrates components, states, density, and token usage. Adapt its canvas to the product surface:

- Website: web component foundation canvas.
- SaaS/admin: dashboard component foundation canvas.
- Mobile app: mobile app component foundation canvas.
- Tablet app: tablet app component foundation canvas.
- Game/courseware: interactive stage component foundation canvas.

Other showcase formats are supported only when the user explicitly asks, such as official website showcase, real framework component implementation showcase, or design-guidelines/documentation portal.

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

Use this default structure unless the project already has a better convention:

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

### 5. Write Tokens

Create semantic token groups, not just raw palettes:

- `color`: background, surface, text, border, action, status, reward/playful, focus.
- `space`: 4px-based scale with product-specific rhythm.
- `typography`: font family, display/title/section/body/caption levels.
- `radius`: small controls through large panels.
- `shadow`: separate action, HUD, card, panel, modal, and inner shadows.
- `density`: roomy, balanced, compact.
- `motion`: durations, easing, press/float transforms.

Tokens should use explicit hex/rgba values for important visuals, especially when Android WebView or embedded runtimes matter.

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

### 8. Build A Showcase

The showcase should be a polished visual proof, not a long document.

Default to a standalone HTML showcase:

```text
design/showcase/index.html
```

Use a framework route or component showcase only when the user explicitly asks to integrate the showcase into the current frontend, or when the project already has an established design-system route that should be updated.

Default showcase type:

- Build a component foundation showcase by default.
- Match the canvas to the product surface, such as tablet app, mobile app, dashboard, web, or game/courseware.
- For tablet products, do not create a marketing website layout; use a tablet app canvas with component/state groupings.
- For website products, a website-style showcase can be appropriate.
- For documentation-heavy systems, create a guidelines/documentation portal only when requested.
- For existing frontend projects, create real framework component implementation only when the user asks for a component library or integrated component showcase.

If the user says the showcase shape feels wrong or they do not like the current showcase form, pause implementation and offer alternative presentation formats with short explanations:

- **Component Foundation Showcase**: default; compact canvas that displays components, states, density, and token usage.
- **Product Surface Showcase**: a realistic app/screen sample for the product's primary device, such as tablet classroom, dashboard, mobile flow, or courseware stage.
- **Official Website Showcase**: marketing/webpage-style presentation with nav, hero, sections, proof blocks, and CTA; use only for web or brand-site needs.
- **Real Framework Component Showcase**: implemented in the project's frontend framework and importable component layer; use when building a component library.
- **Design Guidelines Portal**: documentation-heavy portal like a design system website; use when the user wants browsable rules and long-form guidance.
- **Token Spec Preview**: token-first page showing palette, type, spacing, radius, shadows, motion, Do/Don't, and AI prompt examples.

Recommend the best alternative based on product surface, but let the user choose before rebuilding the showcase.

For the standalone HTML showcase:

- It should work by opening the file directly when possible.
- Prefer linking or embedding `design/tokens/tokens.css` so the showcase reflects real token values.
- Keep CSS and markup self-contained enough that it can be reviewed before any frontend app exists.
- Treat it as the bridge between `DESIGN.md` and future implementation.

Rules:

- Keep text minimal: short headings, labels, swatches, and component samples.
- Avoid excessive nested containers.
- Prefer one clear page rhythm: header, hero/sample area, component grid, token samples.
- Do not show long token values unless the user asks.
- Do not use decorative gradients, blobs, or large illustrations unless the selected direction calls for them.
- Demonstrate states: default, secondary, reward/success, danger, disabled, loading, input helper/error, cards, density, type, radius, shadow.

#### Showcase Nesting & Layout Rules

To avoid visual noise (such as "Double-Carding" or nested shadow/border noise) in the showcase, enforce the following host container rules for components to ensure compatibility across different color themes:

1. **Atomic / Floating Controls**:
   - *Definition*: Components without an integrated shadow, border, or base panel (e.g., buttons, badges, basic text inputs).
   - *Showcase Rule*: Must be wrapped in a design-system-defined container/card background (e.g., Card/Panel component or system card background token) to provide contrast. Hardcoding specific color values (like white) is strictly prohibited; abstract semantic colors or host components must be used to ensure adaptability across different color themes (e.g., dark mode, theme variants).
2. **Self-Contained / Panel Components**:
   - *Definition*: Components that already include their own background, border-radius, and shadow (e.g., Bento chat input areas, voice input popups, composite content panels).
   - *Showcase Rule*: Follow the "No Double-Shelling" principle; nesting inside other card containers with borders/shadows is strictly prohibited. These must be placed directly on the showcase default App Background Token. Only non-background, non-shadow, non-border layout containers (e.g., width-constrained or centered containers) are permitted for layout assistance.

### 9. Iterate With Taste Feedback & Sync Trigger

When the user critiques the showcase and you finish the visual/code optimization, you **MUST proactively ask the user** whether they want to synchronize and upgrade these adjustments back to the design system's source of truth:

- Concrete values go to tokens.
- Aesthetic rationale and generation rules go to `DESIGN.md`.
- Visual proof goes to the showcase.
- Component-library behavior goes to reusable frontend components only when a component library exists or the user asks to create one.

Never silently synchronize design source-of-truth files without explicit user confirmation, but always proactively suggest the sync checklist at the end of your execution turn to ensure two-way alignment.

Keep project-specific preferences in the project files, not in this skill.

### 10. Verify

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

Visually inspect a new or substantially rebuilt showcase and full screen designs on the target surface by default. For local edits, follow the lightweight verification in [the apply workflow](ui-apply.md).

- Open the rendered design and check the relevant viewport/device, layout and clipping, typography and colors, media, and representative interaction states.
- Confirm that the showcase consumes the correct token values and visually demonstrates the rules in the project's design intent.
- Report the scope of visual QA and any validation that could not run.

## Output Summary

In the final response, mention:

- Files created or changed.
- The selected visual direction.
- The core token decisions.
- Verification commands and results.
- Any warnings that pre-existed or remain.
