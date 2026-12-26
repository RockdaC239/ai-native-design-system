"""Inline the runtime scripts in an authored, otherwise self-contained deck."""
import argparse
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "presentation"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
html = args.source.read_text()

pattern = re.compile(r"""<script\s+src=["'](?:[^"'<>]*/)?(deck-stage|presenter)\.js["']\s*>\s*</script>""")
scripts = pattern.findall(html)
if scripts not in (["deck-stage"], ["deck-stage", "presenter"]):
    parser.error("Use plain script tags for deck-stage.js and optional presenter.js, in order")


def inline(match):
    source = (ROOT / "runtime" / (match[1] + ".js")).read_text()
    notice = ""
    if match[1] == "presenter":
        license_text = (ROOT / "runtime/AGPL-3.0.txt").read_text()
        notice = '<script id="ppt-license" type="text/plain">' + license_text + "</script>\n"
    return notice + "<script>\n" + source + "\n</script>"


with args.output.open("x", encoding="utf8") as out:
    out.write(pattern.sub(inline, html))
