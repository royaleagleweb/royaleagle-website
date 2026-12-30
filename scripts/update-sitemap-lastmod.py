#!/usr/bin/env python3
"""Set each sitemap.xml lastmod from git history.

Adapted from the unmerged PR #26 script for the cleaned sitemap: no yacht
URL, no /service?s= URLs, no llms.txt, and case/legal shells live in
case-<slug>.html and legal-<slug>.html.

    python3 scripts/update-sitemap-lastmod.py
"""
from __future__ import annotations

import datetime as dt
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITEMAP = ROOT / "sitemap.xml"
HOST = "https://royaleagleweb.com"

STATIC_FILES = {
    "/": ["index.html", "page-home.jsx"],
    "/services": ["services.html", "page-services.jsx"],
    "/web-design": ["web-design.html", "page-web-design.jsx"],
    "/wordpress": ["wordpress.html", "page-wordpress.jsx"],
    "/contractor-websites": ["contractor-websites.html", "page-contractor-websites.jsx"],
    "/consulting": ["consulting.html", "page-consulting.jsx"],
    "/ai-services": ["ai-services.html", "page-ai-services.jsx"],
    "/ai-consulting-fort-lauderdale": ["ai-consulting-fort-lauderdale.html", "lib-ai-areas.jsx"],
    "/ai-automation-lauderhill": ["ai-automation-lauderhill.html", "lib-ai-areas.jsx"],
    "/email-marketing": ["email-marketing.html", "page-email-marketing.jsx"],
    "/about": ["about.html", "page-about.jsx"],
    "/team": ["team.html", "page-team.jsx"],
    "/work": ["work.html", "page-work.jsx"],
    "/testimonials": ["testimonials.html", "page-testimonials.jsx"],
    "/pricing": ["pricing.html", "page-pricing.jsx"],
    "/faq": ["faq.html", "page-faq.jsx", "site-data.jsx"],
    "/locations": ["locations.html", "page-locations.jsx"],
    "/contact": ["contact.html", "page-contact.jsx"],
    "/sitemap": ["sitemap.html", "page-sitemap.jsx", "site-data.jsx"],
}


def git(*args: str) -> str:
    return subprocess.check_output(["git", "--no-pager", *args], cwd=ROOT, text=True)


def latest_day(paths: list[str]) -> str:
    days = []
    for path in paths:
        if not (ROOT / path).exists():
            continue
        out = git("log", "-1", "--format=%cs", "--", path).strip()
        if out:
            days.append(out)
        # Uncommitted edits count as today.
        dirty = git("status", "--porcelain", "--", path).strip()
        if dirty:
            days.append(dt.date.today().isoformat())
    if not days:
        return dt.date.today().isoformat()
    return max(days)


def files_for(loc: str) -> list[str]:
    tail = loc[len(HOST):] or "/"
    if tail in STATIC_FILES:
        return STATIC_FILES[tail]
    match = re.fullmatch(r"/(case|legal)\?s=([a-z0-9-]+)", tail)
    if not match:
        raise SystemExit(f"no source mapping for {loc}")
    kind, slug = match.group(1), match.group(2)
    page = "page-case-detail.jsx" if kind == "case" else "page-legal.jsx"
    return [f"{kind}-{slug}.html", page, "site-data.jsx"]


def main() -> None:
    xml = SITEMAP.read_text(encoding="utf-8")
    locs = re.findall(r"<loc>([^<]+)</loc>", xml)
    for loc in locs:
        day = latest_day(files_for(loc))
        xml, n = re.subn(
            r"(<loc>" + re.escape(loc) + r"</loc><lastmod>)\d{4}-\d{2}-\d{2}(</lastmod>)",
            rf"\g<1>{day}\g<2>",
            xml,
            count=1,
        )
        if n != 1:
            raise SystemExit(f"failed to write lastmod for {loc}")
        print(f"{loc[len(HOST):] or '/'}\t{day}")
    SITEMAP.write_text(xml, encoding="utf-8")


if __name__ == "__main__":
    main()
