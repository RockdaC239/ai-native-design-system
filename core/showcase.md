# Design Showcase

Use this workflow to plan, build, maintain or audit the visual proof of a design system. Start with [asset governance](asset-governance.md) and establish the system owner, intended audience, work mode and authorized destinations. A complete new system includes a Showcase suited to its scope. A local edit or ordinary system application needs only the relevant comparison or existing example. For scoped system maintenance, inspect and update only affected proofs within the authorized scope.

## Connect the system assets

| Layer | Responsibility |
| --- | --- |
| Design specification | Records design thinking, intent, rules, applicability and exceptions in the system's approved entry and supporting guidance. |
| Design tokens | Supply canonical values for quantifiable decisions when useful to the system. Follow the system's existing formats and value sources. |
| Design Showcase | Makes decisions visible in representative compositions or experiences. Gives owners a place to evaluate the system and gives practitioners examples they can trace back to the rules. |

Follow the owning system's asset layout. Link examples to the rule, token or asset version they demonstrate using nearby annotations or references suited to the medium. Use stable rule identifiers in portable exports when embedded links would depend on a local path. Consume effective tokens and shared assets directly when practical. If the preview needs a portable copy of values, derive it from the canonical values and verify it when those values change. Show typography, photography, composition and other qualitative decisions through rendered examples and concise rationale.

## Choose the evidence and the form

Identify what a reviewer needs to judge and what a practitioner needs to find. Surface the visual direction in the opening and group samples by the decisions they demonstrate. Lead with whole compositions or representative experiences where context matters. Keep detailed rules and exceptions findable from their samples. Choose scope and navigation from the review task. Apply the system's own typography, pacing, composition and interaction language to the Showcase itself.

| System scope | Showcase and discipline |
| --- | --- |
| UI | Demonstrate tokens in use, components, interactive states, density and complete surfaces on the product's canvas. Follow [UI Showcase](../disciplines/ui-system.md#8-build-a-ui-showcase). |
| Brand | Demonstrate identity and art direction through composed samples and applications, with rules in context. Follow [Brand Showcase](../disciplines/brand.md#build-a-brand-showcase). |
| Hybrid | Combine the shared foundations with distinct proofs for each medium. Follow the workflow below and load the relevant disciplines for those media. |

These starting points cover common scopes. For another system, choose a form that proves its visual rules in its intended medium and take the corresponding discipline's review criteria.

### Hybrid Showcase

Open with the shared design thinking and visual foundations. Identify what each medium inherits and what it adapts. Give each medium its own rules, representative applications and a viewing format suited to its work. Use editorial compositions for brand, interactive surfaces for UI, full pages or spreads for publications, chart examples for information visualization, and projected sequences for presentations as applicable. Load only the relevant discipline modules from the [task routes](../SKILL.md#route-the-task). Pair examples that express the same approved rule in different media so the reviewer can judge coherence and understand adaptations. Select examples for the reusable decisions they demonstrate.

## Match the stage and keep the proof current

| Stage | Work |
| --- | --- |
| Exploration | Compare directions on the same content where possible. Use moodboards, references, visual experiments and positive or negative examples. Label candidates, confirmed decisions and retired directions distinctly. Keep exploratory hypotheses out of active guidance and preserve the approval status of the spec, tokens and system binding. |
| Construction | Once direction is approved, record authorized decisions in the owning specification and applicable tokens. Add representative samples that link to those decisions. Render while building to check whether each rule produces the intended effect. |
| Mature and evolving | Display effective rules and values. Replace outdated samples and label retained historical material with its status. On a spec, token or shared-asset change, trace affected examples, bring differences into the approved maintenance scope, then render and review the changed proofs. |

When feedback concerns presentation alone, fix the affected example under Showcase maintenance scope. When feedback proposes changing a system rule, record it with the owner and obtain approval for that rule and its write destinations. Use the [evolution workflow](../evolution/workflow.md) for reusable lessons from practice. Route approved rationale to the specification, quantifiable values to canonical tokens, and visible effects to the affected proof. If a related asset is outside write scope, report its required synchronization and keep any provisional proof visibly labeled.

## Deliver a maintainable preview

Prefer the lightest form that meets the review need. Try a file-openable standalone HTML page for a small browser preview. Use a static site, guidance portal, existing framework route, real component library, paginated document, slide sequence or another medium-native form when it serves the brief. Reuse existing tooling. Add infrastructure only for an actual delivery need. Document the entry, preview steps, dependencies and any way derived assets are refreshed. Deployment is a separate deliverable.

Store the Showcase and its review assets with the owning system or in an authorized review location. Use independently authored content, synthetic data and cleared reusable assets for shared samples. Keep business screenshots, copy, sources and deliverables with the project. Optional citations may point to business evidence. Required assets, including transitive references, must resolve without a consuming repository. Test the actual entry and key examples from an isolated copy with business repositories absent. In Consumption Mode, shared Showcase files are read-only. The general skill can hold reusable examples and regression fixtures.

## Review the rendered proof

Use [visual QA](visual-qa.md) and the applicable discipline. Open the actual preview or export in the intended medium. Check its first impression, hierarchy, navigation, visual rhythm and fidelity to the system. Verify example status, rule links, actual token values, asset rights and dependencies. Fix material issues and re-render the affected proof.

- **UI.** Exercise component shapes, variants, states, feedback, usability, layout and device adaptation, including concrete values and the [UI-specific checks](../disciplines/ui-system.md#10-verify-the-ui-system).
- **Brand.** Judge identity and art direction in the whole composition and across applications, using the [brand-specific checks](../disciplines/brand.md#build-a-brand-showcase).
- **Hybrid.** Inspect each medium in its own delivery conditions. Review shared cues across paired samples, verify what is inherited or adapted, and check that the presentation of each medium suits its audience and use.

Report the artifact revision, preview conditions, samples and states inspected, changes after review and any limits. Mark any proof that could not be rendered or assessed as provisional.

## Shared browsing entry

The [Design Gallery](../showcase/index.html) brings together existing provider proofs, independent brand Showcase links and optional slide resources. Follow the [refresh instructions](../presentation/README.md#gallery). Keep owner assets in place. A preview is evidence of an experiment or example, and does not approve a pending system.
