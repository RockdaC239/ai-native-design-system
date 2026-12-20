"""Structural and behavior regressions for provider routing and Brand Profile."""
import csv
import json
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(ROOT / "scripts"))
from resolve_provider import registry, resolve, inside, read_json

entries, aliases = registry()
assert len(entries) >= 3
brand_profile = ROOT / "templates/brand-profile.example.json"
brand = read_json(brand_profile)
known = {entry["id"] for entry in entries}
assert set(brand["overrides"]) <= known
for entry in entries:
    manifestfile = inside(ROOT / "providers", entry["manifest"])
    manifest = read_json(manifestfile)
    topics = manifest["topics"].keys()
    result = resolve(entry["name"], topics, brand=brand_profile)
    assert result["provider"] == entry["id"]
    assert result["gaps"] == []
    assert set(result["topics"]) == set(topics)
    assert all(Path(path).is_relative_to(manifestfile.parent) for path in result["topics"].values())
    assert all(x["provider"] in known and x["provider"] != entry["id"] for x in result["inheritance"])
    assert resolve(entry["aliases"][0])["provider"] == entry["id"]
    assert resolve(entry["id"], ["nonexistent-topic"])["gaps"] == ["nonexistent-topic"]
    with Path(result["sources"]).open() as f:
        rows = list(csv.DictReader(f))
    assert rows and len({row["url"] for row in rows}) == len(rows)
    for row in rows:
        assert row["url"].startswith("https://") and row["rights"] and row["reviewed"]
        assert row["integration"] and row["implementation"]
        if row["local_knowledge"]:
            assert inside(manifestfile.parent, row["local_knowledge"])
    assert all(role["resolved_value"] for role in result["brand"]["effective_overrides"])
    assert json.loads((manifestfile.parent / "tokens.json").read_text())
    print(f"{entry['id']}: {len(topics)} topic routes, {len(rows)} official source rows; brand resolved")

assert resolve(task=["enterprise-ui"])["candidates"][0]["id"] == "carbon"
assert resolve(task=["technology"])["candidates"][0]["id"] == "geist"
assert resolve(task=["print"])["candidates"][0]["id"] == "ibm-design-language"
assert resolve(task=["web-app"])["status"] == "recommendation"
assert resolve(task=["unrelated"])["candidates"] == []
matches = resolve("carbon", search="data table")["source_matches"]
assert matches and all("carbondesignsystem.com" in row["url"] for row in matches)
assert resolve("geist", search="nonexistent-unlikely-topic")["source_matches"] == []
for bad in ("no-such-provider", "../providers/registry.json"):
    try:
        resolve(bad)
        raise AssertionError(f"Accepted unknown provider: {bad}")
    except ValueError:
        pass
with tempfile.TemporaryDirectory() as tmp:
    bad = Path(tmp) / "profile.json"
    data = read_json(brand_profile)
    data["overrides"]["geist"].append({"rule": "G-INTERACTION", "role": "button.hit-target", "value": "colors.primary", "reason": "invalid"})
    bad.write_text(json.dumps(data))
    try:
        resolve("geist", brand=bad)
        raise AssertionError("Accepted unknown or protected override role")
    except ValueError:
        pass
print("OK: explicit selection, independent topics, recommendations, unknown provider/topic, brand mapping and prohibited overrides")
