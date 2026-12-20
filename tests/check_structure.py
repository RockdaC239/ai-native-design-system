"""Check the skill entry, Markdown references and public registry with Python 3."""

import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
entry = (ROOT / "SKILL.md").read_text(encoding="utf-8")
metadata = entry.split("---", 2)[1] if entry.startswith("---\n") else ""
errors = []

if len(entry.splitlines()) > 100:
    errors.append("SKILL.md: keep the entry under 100 lines")

if not re.search(r"^name: ai-native-design-system$", metadata, re.MULTILINE):
    errors.append("SKILL.md: missing stable skill name")
description = re.search(r"^description: (.+)$", metadata, re.MULTILINE)
if not description or not 1 <= len(description[1]) <= 1024:
    errors.append("SKILL.md: description missing or outside the metadata limit")

routes = [
    "core/asset-governance.md",
    "core/system-selection.md",
    "core/provider-selection.md",
    "core/showcase.md",
    "disciplines/ui-apply.md",
    "disciplines/ui-system.md",
    "disciplines/ui-ux.md",
    "disciplines/editorial.md",
    "disciplines/marketing.md",
    "disciplines/brand.md",
    "disciplines/presentation.md",
    "evolution/workflow.md",
]
for route in routes:
    if f"]({route})" not in entry:
        errors.append(f"SKILL.md: missing route to {route}")

governance_routes = (
    "core/system-selection.md",
    "core/design-process.md",
    "core/showcase.md",
    "disciplines/ui-system.md",
    "disciplines/ui-apply.md",
    "evolution/workflow.md",
)
for route in governance_routes:
    document = ROOT / route
    if not document.is_file():
        errors.append(f"{route}: missing workflow")
        continue
    governance_link = "../core/asset-governance.md"
    if document.parent == ROOT / "core":
        governance_link = "asset-governance.md"
    if f"]({governance_link})" not in document.read_text(encoding="utf-8"):
        errors.append(f"{route}: missing asset governance handoff")

showcase_routes = {
    "core/design-process.md": "showcase.md",
    "core/system-selection.md": "showcase.md",
    "disciplines/ui-system.md": "../core/showcase.md",
    "disciplines/brand.md": "../core/showcase.md",
    "evolution/workflow.md": "../core/showcase.md",
}
for route, target in showcase_routes.items():
    document = ROOT / route
    if not document.is_file() or f"]({target})" not in document.read_text(encoding="utf-8"):
        errors.append(f"{route}: missing Showcase workflow handoff")

example = ROOT / "shared-design-systems.example.json"
private_registry = "shared-design-systems.local.json"
try:
    shared_systems = json.loads(example.read_text(encoding="utf-8"))
    if not isinstance(shared_systems, list) or not shared_systems:
        raise ValueError("expected a nonempty array of shared systems")
    ids = set()
    for system in shared_systems:
        for key in ("id", "name", "description", "repository", "status"):
            if not isinstance(system[key], str) or not system[key].strip():
                raise ValueError(f"expected a nonempty string for {key}")
        for key in ("brands", "businesses", "scenarios"):
            if not isinstance(system[key], list) or not system[key] or not all(
                isinstance(value, str) and value.strip() for value in system[key]
            ):
                raise ValueError(f"expected nonempty strings in {key}")
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]*", system["id"]) or system["id"] in ids:
            raise ValueError("expected unique lowercase IDs")
        ids.add(system["id"])
        repository = system["repository"]
        if not Path(repository).is_absolute() and not repository.startswith("~/"):
            raise ValueError("expected an absolute or home-relative repository")
        if system["status"] not in {"ready", "pending"}:
            raise ValueError("expected status ready or pending")
        if system["entry"] is None and system["status"] == "pending":
            continue
        entry_path = Path(system["entry"])
        if not entry_path.parts or entry_path.is_absolute() or ".." in entry_path.parts:
            raise ValueError("expected a repository-relative entry")
except (KeyError, OSError, TypeError, ValueError) as error:
    errors.append(f"{example.name}: {error}")

if (ROOT / ".git").exists():
    for args, message in (
        (["check-ignore", "--no-index", "-q", "--", private_registry], "must be ignored"),
        (["ls-files", "--error-unmatch", "--", private_registry], "must remain untracked"),
    ):
        result = subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True)
        expected = 0 if args[0] == "check-ignore" else 1
        if result.returncode != expected:
            errors.append(f"{private_registry}: {message}")

link_pattern = re.compile(r"\[[^\]\n]+\]\(([^)\s]+)\)")
documents = sorted(p for p in ROOT.rglob("*.md") if "node_modules" not in p.parts and ".build" not in p.parts)
number_of_links = 0
for document in documents:
    for link in link_pattern.findall(document.read_text(encoding="utf-8")):
        target = urlsplit(link)
        if target.scheme or target.netloc or not target.path:
            continue
        number_of_links += 1
        resolved = (document.parent / unquote(target.path)).resolve()
        if not resolved.is_relative_to(ROOT) or not resolved.exists():
            errors.append(f"{document.relative_to(ROOT)}: unresolved local link {link}")

if errors:
    sys.exit("\n".join(errors))
print(
    f"OK: skill metadata, registry example and privacy, {len(routes)} routes, "
    f"{len(governance_routes)} governance handoffs, "
    f"{len(showcase_routes)} Showcase handoffs, and {number_of_links} local links "
    f"across {len(documents)} Markdown files. SKILL.md: {len(entry.splitlines())} lines."
)
