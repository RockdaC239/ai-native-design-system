# Design Asset Governance

Business projects use and validate shared design systems. Reusable lessons can move upstream through review. Business assets stay with their owners.

| Owner | Owns |
| --- | --- |
| General design skill | Design methods, workflows, general knowledge, recurring anti-patterns, quality criteria, asset governance, provider knowledge, source metadata and integration adapters. |
| Shared design system | A brand or organization's design thinking, aesthetic preferences, visual language, specifications, brand assets, transferable research, reusable patterns and templates, standalone samples, approved knowledge and engineering assets. |
| Business project | Business copy and data, screenshots, design sources and deliverables, project-specific research and decisions, customer material, internal records and local exceptions. Its project-level design system can include its own product components and design assets. Normal rights and confidentiality requirements apply. |

Classify by ownership and use. An independent system serving a single product today can still be shared. A component set serving multiple surfaces within one product can still be project-level. Use the [declared scope and selection process](system-selection.md) to tell them apart.

## Set the work mode at intake

Choose a mode for each requested action. A task can contain several authorized actions with different destinations. Concept Mode and Project Mode describe design context and can be used within these modes.

| Mode | Trigger and write scope |
| --- | --- |
| Consumption Mode | Default for applying or auditing a system, making a deliverable, or recording project feedback. Shared sources are read-only. Write designs, exports, and project-specific feedback to the owning project or its authorized delivery location. |
| Construction Mode | The user explicitly asks to create or maintain a named system. Edit that system within the requested scope. Keep business test inputs, previews and outputs in the owning project or authorized scratch space. For shared proofs, use independently authored representative content and cleared reusable assets. |
| Evolution Mode | The user asks to turn practice or research into reusable guidance. Use the [existing evolution workflow](../evolution/workflow.md). Keep project-derived candidates in the source project or another authorized staging location until adoption. Publishing to the destination requires the checks below and owner approval of the proposed content and scope. |

## Check scope before loading sources and before writing

1. Identify the deliverable owner, selected systems, target repository and requested write scope. Check each destination separately before creating, editing, copying, syncing or generating files. Resolve relative paths and symlinks and check where tools place previews, fixtures and exports. Filesystem access, the working directory, a registry match and permission to use a system grant no additional write scope.
2. Apply the ownership table to all inputs and outputs. Keep concrete business screenshots, data, copy, sources, deliverables, studies, decisions and private records out of shared systems, including drafts, tests, examples, and archives. Redaction alone leaves a project artifact in its original scope. Write local feedback where it arose. When the destination or authority is unclear, keep the material in its authorized location and resolve only the affected write.
3. Keep shared entries, documentation, examples, assets, builds and tests usable with business repositories absent. An optional citation can identify evidence by owner, path or URL and revision, subject to access and rights. Keep enough abstracted context in the system to use the rule without the evidence. Reject required imports, embeds, filesystem paths and copied business files.

## Review project-derived candidates before adoption

Use the [knowledge change record](../templates/knowledge-change.md) to capture the decision. A candidate moves to active guidance only when all six checks are satisfied.

1. **Independence.** The lesson remains useful without the originating project or its assets.
2. **Reuse.** Name other situations where the lesson can guide work and a counterexample where it should not apply.
3. **Abstraction.** Express a method, pattern, or design decision with standalone examples. Keep the original artifact in its project.
4. **Ownership.** Put general diagram readability methods in the skill, brand-specific diagram language in the shared system, and an actual product architecture diagram in its project.
5. **Validation.** Record suitable practice or reference evidence, observable criteria, outcome and limits. Keep evidence references optional.
6. **Authorization.** Record explicit approval from the destination owner for the proposed guidance and its scope. A request to explore or capture a candidate leaves adoption pending.
