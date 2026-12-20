# 3.0 architecture audit and migration

Baseline: 2.6.0, reviewed 2026-12-20. The repository includes Markdown guidance, one private local shared-system registry (excluded from Git), Python structure checks, static HTML/CSS fixtures, original/sourced visual proof images and historical release evidence. No runtime dependencies or application component library existed; the parent matrix tracks this repository as a submodule and synchronizes copies to skill installations. The agents installation is a symlink to the source. Shared brand systems and consuming repositories have independent owners.

## Decisions before changes

| Existing asset | Decision and reason |
| --- | --- |
| SKILL.md, core/system-selection.md | Rework intake to select one professional provider and independently discover the brand/project rules. Continue local-only project maintenance with an approved legacy system. |
| core/asset-governance.md, evolution/workflow.md, knowledge/register.md, templates/knowledge-change.md | Keep ownership, permission, adoption and validation lessons. Add provider-specific change and source boundaries. |
| core/design-process.md, core/showcase.md, core/visual-qa.md | Keep brief, hierarchy, composition, visual review and proofs. Apply provider-specific rules before generic methods. |
| disciplines/editorial.md, marketing.md, presentation.md, brand.md, ui-ux.md | Preserve methods for copy, evidence, medium, mixed-script proof and actual task completion. Explicitly defer style parameters to provider/brand. |
| disciplines/ui-system.md, ui-apply.md and DESIGN.md example | Preserve creation/application, legacy migration and showcase workflows. Scope historical 4px, 44px, style and radius choices to the owning system or appropriate local task. These are not universal provider tokens. |
| references/commercial-fundamentals.md, design-research.md, anti-patterns.md | Preserve validated information-design methods and source notes. Trial values and public reference styles are advisory within their original contexts. |
| shared-design-systems.example.json and local configuration | Preserve backwards compatibility and privacy. Optional Brand Profile is an additional explicit input. |
| commercial templates, tests/scenarios.md, all existing visual examples | Preserve all historical artifacts and their original status. Add provider fixtures and checks without rewriting historical evidence. |
| LICENSE, CHANGELOG.md, readme media | Keep original first-party rights and history. External material retains its own terms. |

## Implementation phases

1. Index actual official navigation and sitemaps; inspect public pages, open repositories/packages and terms. Track individual pages, status, rights and knowledge route.
2. Introduce provider registry, manifests, topic routes, explicit brand profile, selection and conflict semantics. Preserve prior routes and add guardrails to legacy style recipes.
3. Synthesize provider knowledge and case indexes. Record applicable token sources, independent implementation, audit criteria and gaps.
4. Implement representative synthetic web, enterprise UI and A4 promotional material; perform checks at real sizes, inject faults and verify independent brand application.
5. Run old/new checks, document the actual results/limits, release in the submodule and update the parent pointer using its established workflow.

The original asset tree is retained so external links and historical comparisons remain usable.

## Release verification and known scope

The official public-site inventory consists of 507 discovered route/resource rows (Geist 93, IDL 66, Carbon 348), including six IDL unavailable linked paths and redirect aliases. Repository and package trees are separately documented. Local synthesis covers the major areas and task decisions; exact component dimensions, accessibility specifications, individual examples, exhaustive colors and image/production contexts are partly indexed for current official retrieval. Review statuses avoid implying complete offline reproduction. Carbon news/article archive and unreleased v12 implementation are outside stable coverage.

The three representative artifacts plus one shared brand profile were built, rendered and checked. The final 45/45 checks and visual review are linked in [validation](../tests/provider-validation/README.md). This uses synthetic data and a synthetic identity. Real company brand application, full provider feature/state coverage and physical production remain pending actual tasks.
