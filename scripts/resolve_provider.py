#!/usr/bin/env python3
"""Resolve a named provider and topic paths, or recommend by task tags.

Uses only the standard library. Selection is read-only. JSON makes the
effective inputs available to other agents and programmatic consumers.
"""
import argparse
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def inside(directory, relative):
    target = (directory / relative).resolve()
    if not target.is_relative_to(directory.resolve()) or not target.is_file():
        raise ValueError(f"Missing or out-of-scope file: {relative}")
    return target


def registry():
    entries = read_json(ROOT / "providers/registry.json")["providers"]
    aliases = {}
    for entry in entries:
        for alias in {entry["id"], entry["name"], *entry["aliases"]}:
            key = alias.casefold()
            if key in aliases and aliases[key] != entry:
                raise ValueError(f"Ambiguous provider alias: {alias}")
            aliases[key] = entry
    return entries, aliases


def brand_input(path, provider, manifest):
    data = read_json(path)
    if data["schema_version"] != 1 or not data["id"] or not data["name"]:
        raise ValueError("Invalid Brand Profile identity or version")
    for field in ("identity", "colors", "typography", "assets", "imagery", "constraints", "overrides"):
        if field not in data:
            raise ValueError(f"Brand Profile missing {field}")
    allowed = manifest["brand_override_roles"]
    applied = []
    used_roles = set()
    for override in data["overrides"].get(provider, []):
        role = override["role"]
        if role in used_roles or allowed.get(role) != override["rule"] or not override["reason"].strip():
            raise ValueError(f"Invalid or duplicate brand override: {role}")
        used_roles.add(role)
        value = data
        for part in override["value"].split("."):
            value = value[part]
        applied.append({**override, "resolved_value": value})
    return {"path": str(path.resolve()), "profile": data, "effective_overrides": applied}


def search_sources(path, query):
    """Search bibliographic metadata from the already selected provider."""
    terms = query.casefold().split()
    with Path(path).open(encoding="utf-8", newline="") as source:
        rows = csv.DictReader(source)
        matches = []
        for row in rows:
            searchable = " ".join(row[field] for field in ("url", "title", "chapter", "official_sections")).casefold()
            if all(term in searchable for term in terms):
                matches.append(row)
    return matches


def resolve(name=None, topics=(), task=(), brand=None, search=None):
    entries, aliases = registry()
    if not name:
        if search:
            raise ValueError("Source search requires an explicit provider")
        tags = {label.casefold() for label in task}
        matches = sorted(
            ((len(tags.intersection(entry["recommended_for"])), entry["id"]) for entry in entries),
            reverse=True,
        )
        return {"status": "recommendation", "candidates": [
            {"id": provider, "score": score} for score, provider in matches if score
        ], "message": "Choose one provider before applying professional rules."}
    entry = aliases.get(name.casefold())
    if not entry:
        raise ValueError(f"Unknown provider: {name}")
    manifest_path = inside(ROOT / "providers", entry["manifest"])
    manifest = read_json(manifest_path)
    if manifest["id"] != entry["id"]:
        raise ValueError("Provider ID does not match its manifest")
    directory = manifest_path.parent
    paths = {key: str(inside(directory, manifest[key])) for key in ("index", "sources", "implementation", "evaluation", "rights")}
    loaded = {}
    gaps = []
    for topic in dict.fromkeys(topics):
        if topic in manifest["topics"]:
            loaded[topic] = str(inside(directory, manifest["topics"][topic]))
        else:
            gaps.append(topic)
    result = {
        "status": "selected", "provider": entry["id"], "name": entry["name"],
        "version": manifest["version"], "manifest": str(manifest_path),
        "index": paths["index"], "topics": loaded, "gaps": gaps,
        "sources": paths["sources"], "implementation": paths["implementation"],
        "evaluation": paths["evaluation"], "rights": paths["rights"],
        "inheritance": manifest["inheritance"],
    }
    if search:
        result["source_matches"] = search_sources(paths["sources"], search)
    if brand:
        result["brand"] = brand_input(Path(brand), entry["id"], manifest)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--provider")
    parser.add_argument("--topic", action="append", default=[])
    parser.add_argument("--task", action="append", default=[])
    parser.add_argument("--brand", type=Path)
    parser.add_argument("--search", help="Search selected provider source titles, chapters and section headings")
    args = parser.parse_args()
    try:
        print(json.dumps(resolve(args.provider, args.topic, args.task, args.brand, args.search), indent=2, ensure_ascii=False))
    except (ValueError, OSError, KeyError, TypeError) as error:
        parser.exit(2, f"{error}\n")


if __name__ == "__main__":
    main()
