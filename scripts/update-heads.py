#!/usr/bin/env python3
"""Patch unique titles, descriptions, and social tags in raw HTML heads."""
from pathlib import Path
import html
import re

ROOT = Path(__file__).resolve().parents[1]

PAGES = {
    "index.html": (
        "AI Consulting & Web Design, Fort Lauderdale | Royal Eagle",
        "Put AI to work in your South Florida business: automations, custom plugins, ChatGPT, Claude and Grok setup, email marketing and websites. Lauderhill, FL.",
        "https://royaleagleweb.com/",
    ),
    "web-design.html": (
        "Web Design Fort Lauderdale | Royal Eagle",
        "Website not bringing in calls? We design WordPress and custom sites that make it easy to call or book, from our Lauderhill office in South Florida.",
        "https://royaleagleweb.com/web-design",
    ),
    "wordpress.html": (
        "WordPress Web Design Fort Lauderdale | Royal Eagle",
        "WordPress site hard to update, or nobody keeping it maintained? We build WordPress and Elementor sites you can edit, plus care after launch. Lauderhill.",
        "https://royaleagleweb.com/wordpress",
    ),
    "contractor-websites.html": (
        "Contractor Website Design Florida | Royal Eagle",
        "Contractor website that does not bring in calls? We build sites for construction, plumbing and windows businesses in South Florida. Lauderhill office.",
        "https://royaleagleweb.com/contractor-websites",
    ),
    "services.html": (
        "AI, Marketing & Web Design Services | Royal Eagle",
        "AI services, fractional CMO/CTO consulting, email marketing, web design, WordPress and contractor websites from Royal Eagle Web in Lauderhill, FL.",
        "https://royaleagleweb.com/services",
    ),
    "about.html": (
        "About Royal Eagle Web | AI & Web Design in Lauderhill",
        "Royal Eagle Web is Roy Bachar's Lauderhill practice for AI setup, automations, email marketing and websites. Founded 2014. Serving South Florida.",
        "https://royaleagleweb.com/about",
    ),
    "team.html": (
        "Roy Bachar | Royal Eagle Web in Lauderhill",
        "Roy Bachar founded Royal Eagle Web in 2014. Hands-on websites, WordPress, marketing, and AI from the Lauderhill office.",
        "https://royaleagleweb.com/team",
    ),
    "work.html": (
        "Selected Work | Royal Eagle Web",
        "Live client websites from Royal Eagle Web, including Doctor Yachts, Florida Impact Windows, Construction 95, and Yellow Plumbing.",
        "https://royaleagleweb.com/work",
    ),
    "testimonials.html": (
        "Google Reviews | Rated 5.0 | Royal Eagle Web Design",
        "Short excerpts from the Royal Eagle Google Business profile. Rated 5.0 on Google. We do not invent testimonials.",
        "https://royaleagleweb.com/testimonials",
    ),
    "pricing.html": (
        "Pricing | Web Design and WordPress Care | Royal Eagle",
        "Custom quotes on design and development. WordPress care plans. 30-day money-back guarantee. Call 754-233-4037.",
        "https://royaleagleweb.com/pricing",
    ),
    "faq.html": (
        "FAQ | Web Design, WordPress, and AI | Royal Eagle",
        "Straight answers about websites for any business, WordPress, pricing, and AI from Royal Eagle Web in Lauderhill.",
        "https://royaleagleweb.com/faq",
    ),
    "contact.html": (
        "Contact Royal Eagle Web | Lauderhill, FL",
        "Tell us what is slowing your business down. Call or text 754-233-4037 or send a brief. 4440 Inverrary Blvd, Lauderhill, FL. Reply within one business day.",
        "https://royaleagleweb.com/contact",
    ),
    "locations.html": (
        "Web Design & AI Automation in Lauderhill, FL | Royal Eagle",
        "Web design and AI automation from our office at 4440 Inverrary Blvd, Lauderhill, serving nearby Plantation and Sunrise and the rest of South Florida.",
        "https://royaleagleweb.com/locations",
    ),
    "sitemap.html": (
        "Sitemap | Royal Eagle Web Design",
        "Every indexable page on royaleagleweb.com, including web design, WordPress, AI services, locations, and selected work.",
        "https://royaleagleweb.com/sitemap",
    ),
    "consulting.html": (
        "Fractional CMO & Fractional CTO, South Florida | Royal Eagle",
        "Need marketing or tech leadership without a full-time hire? Fractional CMO and CTO support from Roy Bachar, plus practical AI advice. Lauderhill, FL.",
        "https://royaleagleweb.com/consulting",
    ),
    "email-marketing.html": (
        "Email Marketing Services, South Florida | Royal Eagle",
        "No follow-up after a lead comes in? We plan email campaigns, build your list and set up simple sequences. No purchased lists. Lauderhill, South Florida.",
        "https://royaleagleweb.com/email-marketing",
    ),
    "ai-services.html": (
        "AI Services for Small Business, South Florida | Royal Eagle",
        "AI assistant not connected to your inbox or calendar? We set up, fix, improve or move ChatGPT, Claude, Gemini, Grok or Copilot for South Florida.",
        "https://royaleagleweb.com/ai-services",
    ),
    "ai-consulting-fort-lauderdale.html": (
        "AI Consulting Fort Lauderdale | Royal Eagle",
        "AI assistant in your Fort Lauderdale business never connected to email or calendar? We set it up, fix it or extend it, in person or online from Lauderhill.",
        "https://royaleagleweb.com/ai-consulting-fort-lauderdale",
    ),
    "ai-consulting-miami.html": (
        "AI Consulting Miami | Royal Eagle",
        "AI consulting for Miami businesses, served from our Lauderhill office. No Miami address. In person or online. Free consultation. Rated 5.0 on Google.",
        "https://royaleagleweb.com/ai-consulting-miami",
    ),
    "ai-consulting-boca-raton.html": (
        "AI Consulting Boca Raton | Royal Eagle",
        "AI consulting for Boca Raton, served from our Lauderhill office. No Boca address. In person or online. Free consultation. Est. 2014.",
        "https://royaleagleweb.com/ai-consulting-boca-raton",
    ),
    "ai-automation-lauderhill.html": (
        "AI Automation Lauderhill | Royal Eagle",
        "AI automation at our Lauderhill office, 4440 Inverrary Blvd. Connectors, workflows, and follow-up. In person or online. Free consultation. Est. 2014.",
        "https://royaleagleweb.com/ai-automation-lauderhill",
    ),
}


def set_tag(html_text, pattern, replacement):
    if re.search(pattern, html_text, re.I):
        return re.sub(pattern, replacement, html_text, count=1, flags=re.I)
    return html_text


def patch(path, title, desc, canonical):
    text = path.read_text(encoding="utf-8")
    t = html.escape(title, quote=True)
    d = html.escape(desc, quote=True)
    text = set_tag(text, r"<title>.*?</title>", f"<title>{html.escape(title)}</title>")
    text = set_tag(text, r'<meta name="description" content="[^"]*"\s*/?>', f'<meta name="description" content="{d}"/>')
    if 'name="description"' not in text:
        text = text.replace("</title>", f'</title>\n<meta name="description" content="{d}"/>', 1)
    text = set_tag(text, r'<link rel="canonical" href="[^"]*"\s*/?>', f'<link rel="canonical" href="{canonical}"/>')
    if 'rel="canonical"' not in text:
        text = text.replace("</title>", f'</title>\n<link rel="canonical" href="{canonical}"/>', 1)
    text = set_tag(text, r'<meta property="og:title" content="[^"]*"\s*/?>', f'<meta property="og:title" content="{t}"/>')
    text = set_tag(text, r'<meta property="og:description" content="[^"]*"\s*/?>', f'<meta property="og:description" content="{d}"/>')
    text = set_tag(text, r'<meta property="og:url" content="[^"]*"\s*/?>', f'<meta property="og:url" content="{canonical}"/>')
    text = set_tag(text, r'<meta name="twitter:title" content="[^"]*"\s*/?>', f'<meta name="twitter:title" content="{t}"/>')
    text = set_tag(text, r'<meta name="twitter:description" content="[^"]*"\s*/?>', f'<meta name="twitter:description" content="{d}"/>')
    if "apple-touch-icon" not in text:
        text = text.replace(
            '<link rel="icon" type="image/svg+xml" href="/favicon.svg"/>',
            '<link rel="icon" type="image/svg+xml" href="/favicon.svg"/>\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"/>',
            1,
        )
    if 'property="og:image"' not in text:
        text = text.replace(
            "</title>",
            '</title>\n<meta property="og:image" content="https://royaleagleweb.com/og-image.png"/>',
            1,
        )
    path.write_text(text, encoding="utf-8")
    print("patched", path.name)


def main():
    for name, (title, desc, canonical) in PAGES.items():
        patch(ROOT / name, title, desc, canonical)


if __name__ == "__main__":
    main()
