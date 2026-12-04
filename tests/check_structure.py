"""Check the entry point and local Markdown references with Python 3."""

import re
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

link_pattern = re.compile(r"\[[^\]\n]+\]\(([^)\s]+)\)")
documents = sorted(ROOT.rglob("*.md"))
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
    f"OK: skill metadata, {len(routes)} routes, and {number_of_links} local links "
    f"across {len(documents)} Markdown files. SKILL.md: {len(entry.splitlines())} lines."
)
