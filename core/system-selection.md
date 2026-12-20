# Discover and Select Design Systems

Use this to discover approved project and shared brand systems. For a professional provider, use [provider selection and brand adaptation](provider-selection.md) independently. Start with [asset governance](asset-governance.md) to identify the owning project and mode. Establish the deliverable, owning project, brand, business and medium from the request and available context. A project that supplies subject matter or screenshots may differ from the owner of the deliverable.

- **Project Design System.** Lives in a product or project repository and evolves with it. Discover it in that repository.
- **Shared Design System.** Lives in an independent repository with its own lifecycle. Its declared scope can cover multiple products' UI, commercial materials, or other media.

## Discover candidates

- **Project.** Locate the target repository or subproject from the user's path, active workspace or known project context. Use the current directory when it belongs to the target. Check project instructions, docs and filenames for `DESIGN.md` / `design.md`, tokens, themes, Showcase, component documentation and other design guidelines. Respect existing names and structure. In a monorepo, start with the target app and follow any documented inheritance. Inspect filenames and references first. Open only the relevant guidance and files. Projects need no registry entry.
- **Shared.** For an explicit shared system by name or ID, or when the brief or project context indicates shared scope, read `shared-design-systems.local.json` beside `SKILL.md`. Treat an absent file as an empty registry. Use the metadata to shortlist candidates before probing their paths. Read only enough of shortlisted ready entries to verify their scope and resolve material conflicts. Load supporting rules or assets only for the chosen sources and only as needed. A complete project-specific match needs no shared lookup unless the brief gives shared rules a role.

## Select per deliverable

1. Honor an explicitly named system or path for its requested scope. If it cannot be used, explain why and resolve the choice with the user before substituting another source.
2. For project-specific design, use applicable rules from the target project's system. For a shared brief, choose the registered system whose brand, business and scenario fit the actual asset and medium. A UI system in the current directory has no automatic claim over a brochure about that product. Prefer a specific scoped match over a broader match. Require context that supports the match beyond a shared product name or generic medium.
3. Assign responsibilities when sources complement each other. For example, a shared identity can govern a publication's logo and layout while a project system governs any new product UI depicted in it. Respect source or scope precedence already documented for that deliverable. If viable candidates compete for the same decision and the difference would materially change the work, show the competing scopes and ask the user to choose before applying either. Use independent sources for separable decisions.
4. Before formal design starts, briefly tell the user which systems apply and to what. Include any relevant match that is unavailable and state which parts need a decision or will use visual exploration. Continue on clear matches without an approval round. When no usable system applies, use the existing [design process](design-process.md) to explore direction at the appropriate depth. For a local UI edit, start from the target and its nearby patterns. When the request is to build a system, use the [Showcase workflow](showcase.md) and the applicable discipline. If the task depends on a missing mandatory standard, clarify the affected scope before treating any provisional direction as approved.

## Read and validate the local registry

Copy [the public example](../shared-design-systems.example.json) to `shared-design-systems.local.json` next to `SKILL.md`. Keep the populated file private. The registry is a JSON array of shared systems.

| Field | Meaning |
| --- | --- |
| `id` | Unique lowercase identifier using letters, digits and hyphens. |
| `name`, `description` | Display name and purpose. |
| `repository` | Absolute local repository path or a path starting with `~/`, expanded against the user's home directory. |
| `entry` | Repository-relative path to the approved design spec. Use `null` for a pending system with no approved entry yet. |
| `brands`, `businesses`, `scenarios` | Lists of applicable brands, business names or aliases, and design uses with their medium where useful. |
| `status` | `ready` for approved guidance or `pending` during construction or review. |

After shortlisting a shared candidate, check its repository directory. A missing or inaccessible directory means the binding is unavailable. Report the path problem and ask for a correction if resolving it matters to the deliverable. A `pending` binding can match and be reported, but never supplies rules, even if there are draft files in the repository. A `ready` binding requires a readable entry file inside its repository after path resolution. A missing, unreadable or out-of-repository entry makes it unavailable. Check the entry's declared applicability before using it.

When the registry is unreadable or malformed, identify the problem if shared selection is relevant. Treat an invalid record or duplicate ID as unavailable, while continuing with unambiguous valid records if the file parses. During an authorized registry update, set `entry` and `status` once the source owner approves the official entry. Keep the registry read-only during selection. Follow any version or update policy the source repository declares.

Treat selected systems and the registry as read-only during consumption. Selection establishes which rules apply. Before applying a ready shared entry, check that the materials needed for the task resolve without relying on any business repository. Report a business-file dependency as an unavailable part of the system and resolve its impact on the deliverable. Follow asset governance before writing through a binding or syncing source files.
