#!/usr/bin/env python3
"""Read-only link/redirect check for one provider's source inventory.

Examples:
  python3 scripts/check_sources.py --provider geist
  python3 scripts/check_sources.py --provider carbon --chapter foundations
A status change is an investigation cue, not authorization to change rules.
"""
import argparse
import concurrent.futures
import csv
import json
import sys
import urllib.error
import urllib.request

sys.dont_write_bytecode = True
from resolve_provider import resolve


def probe(row):
    request = urllib.request.Request(row["url"], method="HEAD", headers={"User-Agent": "ai-native-design-system source maintenance"})
    try:
        with urllib.request.urlopen(request, timeout=20) as r:
            status, final = str(r.status), r.url
    except urllib.error.HTTPError as error:
        status, final = str(error.code), error.url
    except (urllib.error.URLError, TimeoutError) as error:
        status, final = str(error), ""
    previous_final = row["resolved_url"].rstrip("/")
    previous_status = row["status"].split()[0]
    return {
        "url": row["url"],
        "recorded_status": row["status"],
        "observed_status": status,
        "recorded_url": row["resolved_url"],
        "observed_url": final,
        "review_needed": status != previous_status or (bool(previous_final) and final.rstrip("/") != previous_final),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--provider", required=True)
    parser.add_argument("--chapter", help="Filter the provider's native chapter paths")
    args = parser.parse_args()
    with open(resolve(args.provider)["sources"], encoding="utf-8", newline="") as file:
        rows = [row for row in csv.DictReader(file) if not args.chapter or args.chapter in row["chapter"]]
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        checks = list(pool.map(probe, rows))
    print(json.dumps({"provider": args.provider, "checked": len(checks), "needs_review": [c for c in checks if c["review_needed"]]}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
