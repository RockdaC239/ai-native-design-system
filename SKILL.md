---
name: ai-native-design-system
description: Use when designing or auditing product UI/UX, frontend visuals, brand identity, brochures, casebooks, catalogs, reports, marketing collateral or presentations including HTML PPT, interactive courseware, HTML slides and 演示课件. Build, apply or maintain UI, brand and cross-medium design systems, including DESIGN.md, tokens and visual showcases. Govern design assets across projects and integrate design knowledge or aesthetic feedback.
---

# AI Native Design System

Use one entry point to integrate, select and apply professional design providers, execute visual design, adapt independent brands and audit results. The provider supplies professional rules; brand identity and project needs supply scoped configuration. Existing methods support execution and quality review.

## Establish asset ownership and authority

At intake, read [Design Asset Governance](core/asset-governance.md) and identify the owner, write scope and mode for each action. Consumption Mode is the default and shared sources are read-only. Construction Mode requires a request to build or maintain the target system. Evolution Mode routes reusable candidates through validation and owner confirmation. Business assets and feedback belong to the owning project. Verify scope before any cross-repository write, including generated output.

## Select design sources

Before designing or applying a system, read [professional provider selection](core/provider-selection.md) and the [provider registry](providers/registry.json). Select one provider by explicit ID/alias or recommend by medium and task. For HTML slides, Freeform may proceed without a provider. A template or brand ID does not select a provider. Read its manifest and INDEX, then only the relevant topic files. Consult indexed official sources for uncovered detail. Never silently blend the providers. Use [design system discovery and selection](core/system-selection.md) independently for project and shared brand rules. State the source responsibilities, brand overrides and gaps. Existing local-system maintenance can continue through the project route. For a knowledge-only task, follow the evolution route directly.

## Route the task

Open only the matching files and the supporting references needed by that task. Resolve these paths relative to this skill.

| User intent | Load |
| --- | --- |
| Apply a selected design system to product UI, including a local UI change | [Apply an existing design system](disciplines/ui-apply.md). |
| Build, explore, audit or maintain a design system or its Showcase | [Showcase workflow](core/showcase.md) for stage, form, maintenance and QA. For UI systems load [Product system workflow](disciplines/ui-system.md). For brand systems load [Brand design](disciplines/brand.md). For Hybrid systems load the disciplines relevant to their media. Load the [design process](core/design-process.md) for a complete new direction. |
| Design a product interface, UX flow or frontend visual | [Product UI/UX](disciplines/ui-ux.md). Load the [design process](core/design-process.md) for a complete new design. Add the system route above when the task also builds or changes the system. |
| Paginated brochure, casebook, catalog, handbook or report | [Editorial design](disciplines/editorial.md) and the [design process](core/design-process.md) for complete work. Add [Marketing design](disciplines/marketing.md) for a commercial objective. |
| Campaign messaging, sales collateral or promotional graphics | [Marketing design](disciplines/marketing.md). Add the module for its medium and the [design process](core/design-process.md) for complete work. |
| Identity, brand expression or visual guidelines | [Brand design](disciplines/brand.md) and the [design process](core/design-process.md) for a full identity. Add the system route above when the brief builds or changes the brand system itself. Use existing brand rules directly for local changes. |
| HTML PPT, HTML Slides, interactive slide courseware or live browser deck | [Presentation design](disciplines/presentation.md#html-presentation) → [Runtime and authoring](presentation/README.md). Default to Freeform for unspecified layout. |
| Pitch, business proposal or presentation layout | [Presentation design](disciplines/presentation.md) and the [design process](core/design-process.md) for a complete deck. Add [Marketing design](disciplines/marketing.md) for a persuasive brief. Route a reading-first paginated proposal to Editorial. |
| Absorb an external design source, capture enduring feedback, or evolve skill rules | [Evolution workflow](evolution/workflow.md). Load the intended destination to check scope and conflicts. |

Use the following execution methods within the selected provider and brand decisions. Historical sample values and general style recipes are scoped examples; do not use them to override provider parameters. Combine modules by responsibility. Marketing governs claims and persuasion. The delivery discipline governs format, composition and visual QA. UI/UX governs behavior and responsiveness on a marketing site. Editorial governs pagination in a PDF. Existing brand rules govern identity. Surface conflicts that require changing the brief or project rules.

## Work at the right depth

- **Local change.** Inspect the affected material and relevant local rules. Preserve approved direction and surrounding behavior. Make the scoped change and run the smallest useful check. Use an existing example as needed. A local design edit needs no new Showcase.
- **Full visual design.** Identify audience, intent, medium and constraints. Gather source material, structure content, edit the copy, analyze professional references as needed, choose an art direction, establish rules, compose, produce, render, review and revise. Choose tools that suit the medium and handoff.
- **Design system.** Keep design intent and rules in the specification, quantifiable values in applicable tokens, and visual proof in the Showcase. Include a Showcase when building a complete system. Match the proof to the system's scope and maturity, and synchronize only the affected assets within the authorized scope.
- **Knowledge change.** Keep project feedback local and use the evolution workflow to validate and obtain destination-owner approval for project-derived guidance.

## Completion

For a complete visual design, [inspect the render and critique its aesthetic quality](core/visual-qa.md) in the intended medium. Resolve material weaknesses in visual idea, focus, rhythm or brand recognition before final delivery. For a complete commercial publication, use the [commercial brief](templates/commercial-brief.md) to connect claims, proof, page order and review. For publications, review all rendered final pages and an ordered thumbnail overview, plus device or print checks applicable to the agreed delivery. When assets, devices or rendering are unavailable, state what remains unchecked and label provisional output accordingly.

For selected-provider work, run its evaluation rules against computed values, states and the rendered work. Record rule ID, source, actual evidence, findings, corrections, brand adaptation and uncovered items. Report deliverables, relevant decisions, verification performed and remaining issues. See [provider maintenance](docs/provider-maintenance.md) for adding and refreshing providers.
