# Professional provider selection and brand adaptation

Read [registry](../providers/registry.json) first. One professional provider supplies design rules per deliverable or explicitly independent surface. Each manifest describes topics, sources, implementation, evaluation, coverage and explicit inheritance. A provider may have gaps.

## Choose and load

1. Honor an explicit provider ID or alias. Use only that manifest and the relevant topics in its INDEX. Independent selection for multiple deliverables is allowed. An unknown provider is an unresolved choice.
2. When the user names no provider, recommend by medium and task using registry descriptions. For an existing project with an approved design spec, the local edit may continue under that spec alone. For open new work, recommend one matching provider, and use the requested or confirmed choice. Do not implicitly combine systems or infer a provider from a brand name. A recommendation may be recorded as an assumption when the brief delegates selection.
3. Discover project and shared rules independently via [system selection](system-selection.md). A named external brand may expose a Brand Profile, approved guide or both. If available, load the profile and only the necessary brand assets. Keep the independent brand system read-only. Explicitly record the roles of selected sources and any unavailable mandatory input.
4. For each decision, consult relevant provider topic, source inventory and official page when detail is indexed rather than synthesized. If a section is missing, record a gap and use a documented project-specific solution only where needed. Consult another provider only with a separately justified scope and explicit choice. Carbon's relationship to IBM Design Language grants only the inheritance declared in its own manifest.
5. Use [professional evaluation](../docs/provider-maintenance.md#evaluate) plus the selected provider's audit and actual visual QA. Log the active provider revision, profile ID/path or version, topics consulted, applied overrides, gaps, render conditions, findings and fixes.

CLI resolution is optional for human-readable tasks. It makes the same local choices inspectable:

```bash
python3 scripts/resolve_provider.py --task enterprise-ui --task data
python3 scripts/resolve_provider.py --provider geist --topic typography --topic layout --topic color --brand /path/to/brand-profile.json
python3 scripts/resolve_provider.py --provider carbon --search "data table"
```

## Apply an external brand

The [Brand Profile example](../templates/brand-profile.example.json) defines identity, language, wordmark, palette, per-script font stacks, assets, art direction, constraints and explicit provider-scoped overrides. Assets should carry path or URL, permissions and intended use. Keep real profiles in their owning repository, or use the existing private local registry to discover an approved guide. An existing guide can be mapped to the same fields during the task.

Precedence and decision log:

- Mandatory accessibility, legal/rights and delivery constraints remain required. Existing project functionality and platform constraints remain binding.
- Explicit user direction and approved brand identity apply to their scope. Any departure from a provider rule must name the provider, rule, role, approved value and rationale. The manifest lists common override mappings. Other decisions can be documented as local exceptions with source and impact.
- Provider roles, scales, composition, component behavior and interaction patterns govern remaining applicable design decisions. Project-local patterns may resolve uncovered implementation details. Identify the scope of conflicting existing project rules and resolve material conflicts before applying inconsistent changes.
- Prior commercial and UI workflows provide methods to execute and inspect these decisions. Legacy sample values and recipes are optional experiments only in gaps; label any adopted choice locally.

Map color to the actual semantic roles. Test foreground/background including hover, active, focus, muted, dark mode and status; retain independent labels/shape for status. A brand primary might fit a field better than a button. Avoid mapping it indiscriminately to success, error and links. Use provider theme mechanisms where available.

For fonts, compare x-height, cap height, width, weight, line height, tracking, numerals and mixed Han/Latin specimens at final size. Test actual long titles, labels, tables, wrap and punctuation; adjust individual roles when optical metrics demand it. Inspect loaded fonts and fallback. Record adjustments and permission to distribute or embed. Brand assets and original art direction apply only within authorized rights.

Produce a rule-level audit of both effective provider and brand choices. An approved visual change may pass as a documented adaptation while accessibility failures remain failures.
