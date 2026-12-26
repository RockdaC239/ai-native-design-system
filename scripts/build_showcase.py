"""Compile file-openable Showcase data. Private bindings only enter ignored local.html."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "showcase"


def read(path):
    return json.loads((ROOT / path).read_text(encoding="utf8"))


def local_links():
    records = read("shared-design-systems.local.json")
    links = {}
    for row in records:
        if not isinstance(row, dict) or not isinstance(row.get("repository"), str):
            continue
        key = row.get("id")
        if not key or sum(isinstance(x, dict) and x.get("id") == key for x in records) != 1:
            continue
        repo = Path(row["repository"]).expanduser().resolve()
        page = (repo / "showcase/index.html").resolve()
        if page.is_relative_to(repo) and page.is_file():
            links[key] = [page.as_uri(), row.get("status")]
    return links


def compile_catalog():
    data = read("presentation/selection-index.json")
    rows = data["templates"]
    for row in rows:
        source, license_name, status, url = data["sources"][row["group"]]
        row.update(origin=source, license=license_name, status=status,
                   href=url + row.get("source", row["id"] if row["group"] == "Bold" else ""))
        for field in ("preview_md", "design_md", "deck", "images"):
            if field not in row:
                continue
            paths = row[field] if field == "images" else [row[field]]
            for path in paths:
                if not (ROOT / "presentation" / path).is_file():
                    raise ValueError(path)
        if row.get("deck") and "presenter.js" in (ROOT / "presentation" / row["deck"]).read_text():
            row["license"] += " · 演示程序 AGPL-3.0"
        if "colors" in row:
            row["deck"] = "study.html?id=" + row["id"]
        if not (row.get("deck") or row.get("images")):
            raise ValueError(row["id"])
    for p in reversed(read("providers/registry.json")["providers"]):
        slug = {"ibm-design-language": "idl"}.get(p["id"], p["id"])
        images = sorted((ROOT / "tests/provider-validation/renders").glob(slug + "-*.png"),
                        key=lambda f: ("default" not in f.name, "mobile" in f.name))
        if not images:
            raise ValueError(slug)
        rows.insert(0, dict(id=p["id"], name=p["name"], group="Provider",
                            origin=p["manifest"].split("/")[0], license="见来源清单",
                            status="本地验证", use=" · ".join(p["recommended_for"][:3]),
                            style="Default / Brand", href="../providers/" + p["manifest"],
                            images=["../" + str(i.relative_to(ROOT)) for i in images]))
    if len({r["id"] for r in rows}) != len(rows):
        raise ValueError("Duplicate ID")
    return "const catalog = " + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--local", action="store_true")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    js = OUT / "catalog.js"
    result = compile_catalog()
    if args.check:
        if result != js.read_text():
            raise SystemExit("Refresh showcase/catalog.js")
    else:
        js.write_text(result)
    if args.local:
        links = json.dumps(local_links()).replace("<", r"\u003c")
        html = (OUT / "index.html").read_text()
        (OUT / "local.html").write_text(html.replace("/*bindings*/", "window.brands=" + links))
