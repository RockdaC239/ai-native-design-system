# Knowledge Register

Open for source intake and maintenance. Load active guidance through the normal task routes.

## KD-001 · Compare similar briefs before fixing a direction

- **Status:** candidate in 2.0.0.
- **Source:** Anthropic, [frontend-design](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/frontend-design/SKILL.md), revision `6e83444f`, reviewed 2026-12-04. [Apache License 2.0](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/frontend-design/LICENSE.txt). Independent synthesis with no imported text, assets or code.
- **Method:** compare two superficially similar briefs with different reader decisions. If the same hierarchy seems equally justified, check whether the most prominent content answers each reader's first question. Apply the comparison to an open editorial or marketing direction. Preserve established brand constraints.
- **Fit:** an optional comparison step within art direction. Preserve the existing focus on real content and useful hierarchy. Frontend implementation and palette examples from the source are outside the trial.
- **Desktop trial:** given identical three-page constraints, compare a generic feature sequence with one tailored to each audience. The enterprise sample opens with an approval-information problem, shows an evaluation workflow and closes with pilot scope. The education sample opens with a learner activity, shows a specific student task and closes on fit and a next action. In a locked brand grid the hierarchy can still change through proof and copy.
- **Boundary:** the comparison gives a concrete basis for review across the two briefs. Reader comprehension or commercial effectiveness requires broader evidence. Promotion to the [design process](../core/design-process.md) awaits verification in the intended scope and owner authorization.

## KD-002 · Brief-specific visual emphasis and rendered critique

- **Status:** adopted in 2.2.0 as scoped guidance. The trial supported the technique and surfaced a closing-page trade-off. The sample cannot establish repeatability or commercial impact.
- **Source:** Leonxlnx, Taste Skill 2.5.1 at `952435f63acece7d2fcb4b4d3c1786c1c43603e0` and Classics at `5e08c9383dc4ad7fc0df70e1ac8cfa09ec356305`, both MIT, reviewed 2026-12-04. [Source analysis, licenses and applicability](../references/design-research.md#taste-skill-study).
- **Method:** let the reader's task and the available evidence set the focal object, use a stable design vocabulary with intentional shifts in emphasis, and compare actual renders with independent design critique. Example: give process numbers scale when they help a reader follow three steps. Counterexample: dashboard counts of equal importance can remain peers, while enlarging a secondary count would misdirect attention.
- **Destination:** [Design process](../core/design-process.md), [visual critique](../core/visual-qa.md#critique-the-design-independently) and their existing professional routes. Applicable to complete directions and composition-sensitive reviews within approved design systems. Web house recipes, forced motion, random style selection and upstream dependencies remain outside this guidance.
- **Trial:** independent old-version baseline, revised rendering and a visually flattened control on an identical brief, then an independent image-only review and revision. [Evidence and scope](../tests/scenarios.md#220-视觉表现对照).

## KD-003 · Dense editorial evidence and reading paths

- **Status:** adopted in 2.3.0 for information-dense editorial work. The evidence page changed after review favored a larger screenshot over a compact side-by-side layout.
- **Sources:** Müller-Brockmann, *Grid Systems in Graphic Design* (1981), Lupton, *Thinking with Type* (third edition, 2024), and Tufte, *Envisioning Information* (1990). Reviewed public publisher/author materials, W3C and ONS guidance. [Provenance and limits](../references/design-research.md#dense-editorial-design-study).
- **Method:** set stable type and alignment anchors and choose information forms by the reader's question. Example: use the margin of a service page for short implementation conditions. Counterexample: if a screenshot needs its full type area to be read, place annotations under it. Keep qualifiers with figures and use evidence appropriate to the asserted result.
- **Destination and trial:** [Editorial](../disciplines/editorial.md#choose-information-forms-by-reading-question) and [Marketing](../disciplines/marketing.md#shape-the-material). [Same-copy A4 comparison and critique](../tests/scenarios.md#230-信息密集型内页对照) cover mixed-script settings, evidence scale and precise lookup. Commercial impact and physical print remain unverified.
