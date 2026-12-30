#!/usr/bin/env python3
"""Write unique HTML shells for service, case, and legal detail URLs."""
from pathlib import Path
import html
import json
import re

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = (ROOT / "about.html").read_text(encoding="utf-8")
# Keep only the document shell; prerender fills #root.
HEAD_END = TEMPLATE.index("</head>")
LOCAL_LD = re.search(
    r'<script type="application/ld\+json" data-id="local-business">.*?</script>',
    TEMPLATE,
    re.S,
).group(0)

SCRIPTS = {
    "service": "page-service-detail.jsx",
    "case": "page-case-detail.jsx",
    "legal": "page-legal.jsx",
}

SERVICES = [
    ("website-builds", "Website Builds", "Websites for any business, designed and built, then looked after after launch.", True),
    ("wordpress-elementor", "WordPress & Elementor", "WordPress and Elementor sites you can actually update.", True),
    ("custom-themes", "Custom Themes", "A theme built for your pages, not a premium theme with the logo swapped.", True),
    ("ecommerce", "Ecommerce", "Shopify or WooCommerce when you need a store that is practical to run.", True),
    ("domains-hosting", "Domains & Hosting", "Domain, hosting, and SSL, with a person at our Lauderhill office you can call.", True),
    ("email-services", "Email Services", "Business email set up so it lands in the inbox.", True),
    ("maintenance", "Maintenance", "Updates, backups, and small edits after launch.", True),
    ("marketing", "Marketing", "Marketing from the same people who built the site.", True),
    ("ppc", "PPC — Google & Meta", "Google and Meta ads with spend billed to you, not marked up.", True),
    ("design", "Design", "Site design, identity, and the graphics the work needs.", True),
    ("ai-websites", "AI Websites", "AI on a site only when it helps.", False),
    ("automation", "Automation", "Simple connections when they save real time.", False),
    ("data", "Data", "Analytics that match the site.", False),
    ("ai-strategy", "AI Strategy", "A conversation about whether AI helps.", False),
    ("ai-tools-setup", "AI Tools Setup", "Help getting Claude or ChatGPT working for the people who will use it.", False),
    ("ai-automation", "AI Automation", "Small AI assists, not an agent platform.", False),
    ("ai-content", "AI Content", "AI-assisted writing with a human still in it.", False),
]

CASES = [
    ("doctor-yachts", "Doctor Yachts", "Marine", "Mobile boat mechanic serving Fort Lauderdale and South Florida waterways."),
    ("florida-impact-windows", "Florida Impact Windows & Doors", "Home", "Impact windows and doors for Florida homes. Hollywood, FL."),
    ("construction-95", "Construction 95", "Construction", "Construction 95 LLC. South Florida construction."),
    ("yellow-plumbing", "Yellow Plumbing", "Home services", "Connecticut plumbing based in New Haven."),
    ("capital-business-funding", "Capital Business Funding", "Finance", "Business-funding site for small and mid-size companies."),
    ("green-coast-capital", "Green Coast Capital", "Finance", "Business funding site, live at greencoastcapital.co."),
]

LEGAL = [
    ("privacy", "Privacy Policy — Royal Eagle Web Design", "Privacy Policy for Royal Eagle Web Design & Marketing: what we collect, how we use it, cookies, and your rights."),
    ("terms", "Terms of Service — Royal Eagle Web Design", "Terms of Service for Royal Eagle Web Design & Marketing: engagement scope, payment, ownership, and governing law."),
    ("accessibility", "Accessibility Statement — Royal Eagle Web Design", "Accessibility Statement for Royal Eagle Web Design: WCAG 2.2 Level AA status, our process, and how to send feedback."),
]


def esc(s):
    return html.escape(s, quote=True)


def shell(kind, filename, title, description, canonical, robots, page_js):
    robots_val = robots
    canon = f"https://royaleagleweb.com/{canonical}"
    crumbs = {
        "service": [("Home", "/"), ("Services", "/services"), (title.split(" | ")[0], None)],
        "case": [("Home", "/"), ("Work", "/work"), (title.split(" — ")[0], None)],
        "legal": [("Home", "/"), (title.split(" — ")[0], None)],
    }[kind]
    items = []
    for i, (name, href) in enumerate(crumbs, 1):
        entry = {"@type": "ListItem", "position": i, "name": name}
        if href:
            entry["item"] = "https://royaleagleweb.com" + href
        items.append(entry)
    crumb_ld = json.dumps({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": items}, separators=(",", ":"))
    body = f"""<!doctype html>
<html lang="en" data-pal="kinetic">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>html,body{{background:#050711;color:#f8fafc;margin:0;color-scheme:dark}}</style>
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}"/>
<meta name="robots" content="{robots_val}"/>
<meta name="googlebot" content="{robots_val}"/>
<meta name="theme-color" content="#050711"/>
<meta name="format-detection" content="telephone=no"/>
<meta name="geo.region" content="US-FL"/>
<meta name="geo.placename" content="Fort Lauderdale, Lauderhill, Florida"/>
<meta name="geo.position" content="26.156;-80.218"/>
<meta name="ICBM" content="26.156, -80.218"/>
<meta name="google-site-verification" content="OFOK-vmxe6QUtRJWNDusiBT3qFW7PTQROdrl0lJJsNE"/>
<link rel="canonical" href="{canon}"/>
<link rel="icon" type="image/svg+xml" href="/favicon.svg"/>
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>
<link rel="manifest" href="/site.webmanifest"/>
<meta name="msapplication-config" content="/browserconfig.xml"/>
<meta property="og:title" content="{esc(title)}"/>
<meta property="og:description" content="{esc(description)}"/>
<meta property="og:url" content="{canon}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="Royal Eagle Web Design & Marketing"/>
<meta property="og:locale" content="en_US"/>
<meta property="og:image" content="https://royaleagleweb.com/og-image.png"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="{esc(title)}"/>
<meta name="twitter:description" content="{esc(description)}"/>
<meta name="twitter:image" content="https://royaleagleweb.com/og-image.png"/>
<link rel="dns-prefetch" href="https://unpkg.com"/>
<link rel="preload" as="font" type="font/woff2" href="fonts/space-grotesk-latin.woff2" crossorigin/>
<link rel="preload" as="font" type="font/woff2" href="fonts/inter-latin-400.woff2" crossorigin/>
<link rel="stylesheet" href="styles.css"/>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JL8S53Q0MW"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-JL8S53Q0MW');</script>
{LOCAL_LD}
<script type="application/ld+json" data-id="breadcrumbs">{crumb_ld}</script>
</head>
<body>
<div id="root"></div>
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js" integrity="sha384-DGyLxAyjq0f9SPpVevD6IgztCFlnMF6oW/XQGmfe+IsZ8TqEiDrcHkMLKI6fiB/Z" crossorigin="anonymous"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js" integrity="sha384-gTGxhz21lVGYNMcdJOyq01Edg0jhn/c22nsx0kyqP0TxaV5WVdsSH1fSDUf5YJj1" crossorigin="anonymous"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js" integrity="sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y" crossorigin="anonymous"></script>
<script type="text/babel" src="site-data.jsx"></script>
<script type="text/babel" src="site-cities.jsx"></script>
<script type="text/babel" src="lib-marks.jsx"></script>
<script type="text/babel" src="lib-showcase.jsx"></script>
<script type="text/babel" src="shared.jsx"></script>
<script type="text/babel" src="lib-effects.jsx"></script>
<script type="text/babel" src="lib-seo.jsx"></script>
<script type="text/babel" src="lib-conversion.jsx"></script>
<script type="text/babel" src="lib-delicate.jsx"></script>
<script type="text/babel" src="{page_js}"></script>
</body>
</html>
"""
    (ROOT / filename).write_text(body, encoding="utf-8")
    print("wrote", filename)


def main():
    index_robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    noindex = "noindex,follow"
    for slug, name, hero, indexed in SERVICES:
        title = f"{name} in Fort Lauderdale, FL | Royal Eagle"
        desc = f"{hero} Royal Eagle Web in Lauderhill. Rated 5.0 on Google. 754-233-4037."
        shell("service", f"service-{slug}.html", title, desc, f"service?s={slug}", index_robots if indexed else noindex, SCRIPTS["service"])
    for slug, brand, tag, summary in CASES:
        title = f"{brand} — {tag} | Royal Eagle"
        desc = f"{brand}: {summary} A live client site from Royal Eagle Web. Rated 5.0 on Google."
        shell("case", f"case-{slug}.html", title, desc, f"case?s={slug}", index_robots, SCRIPTS["case"])
    for slug, title, desc in LEGAL:
        shell("legal", f"legal-{slug}.html", title, desc, f"legal?s={slug}", index_robots, SCRIPTS["legal"])


if __name__ == "__main__":
    main()
