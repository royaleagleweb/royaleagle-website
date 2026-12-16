// ============================================================
// SEO META + STRUCTURED DATA
// Per-page <title>, <meta description>, canonical, OpenGraph,
// Twitter card, JSON-LD schema (LocalBusiness + page-type).
// Runs after the page mounts; updates the document head live.
// ============================================================

const SITE = {
  name: "Royal Eagle Web Design & Marketing",
  shortName: "Royal Eagle",
  domain: "https://royaleagleweb.com",
  phone: "+1-754-233-4037",
  phoneDisplay: "(754) 233-4037",
  email: "roy@royaleagleweb.com",
  address: {
    street: "4440 Inverrary Blvd",
    city: "Lauderhill",
    state: "FL",
    zip: "33319",
    country: "US",
  },
  geo: { lat: 26.156, lng: -80.218 },
  founder: "Roy Bachar",
  founded: "2014",
  socials: ["https://share.google/1081gc2LSDc6FXpcZ"],
  knowsAbout: [
    "AI consulting",
    "AI automation",
    "AI assistant setup",
    "ChatGPT setup",
    "Claude setup",
    "Gemini setup",
    "Grok setup",
    "fractional CMO",
    "fractional CTO",
    "email marketing",
    "web design",
  ],
  defaultOgImage: "https://royaleagleweb.com/og-image.png",
  // Service-area cities (top markets)
  serviceArea: [
    "Fort Lauderdale", "Lauderhill", "Plantation", "Sunrise", "Hollywood",
    "Pembroke Pines", "Pompano Beach", "Coral Springs", "Davie", "Weston",
    "Miami", "Miami Beach", "Coral Gables", "Aventura", "Doral",
    "Boca Raton", "Delray Beach", "Boynton Beach", "West Palm Beach", "Jupiter"
  ],
};

// Workers Assets html_handling serves extensionless paths at 200 and 307s *.html.
// Declared canonical / og:url / JSON-LD page URLs must match the 200 URL.
function toCanonicalUrl(canonical) {
  let raw = canonical || "";
  if (raw.startsWith("http")) {
    return raw.replace(/\.html(?=\?|$|#)/, "").replace(/\/index$/, "/");
  }
  let path = raw.replace(/^\.?\//, "");
  if (!path || path === "index.html" || path === "index") path = "";
  path = path.replace(/\.html(?=\?|$|#)/, "");
  return path ? `${SITE.domain}/${path}` : `${SITE.domain}/`;
}

function setOrReplaceMeta(attr, key, content) {
  if (!content) return;
  let m = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!m) {
    m = document.createElement("meta");
    m.setAttribute(attr, key);
    document.head.appendChild(m);
  }
  m.setAttribute("content", content);
}

function setLinkRel(rel, href, attrs = {}) {
  let l = document.head.querySelector(`link[rel="${rel}"]`);
  if (!l) {
    l = document.createElement("link");
    l.setAttribute("rel", rel);
    document.head.appendChild(l);
  }
  l.setAttribute("href", href);
  Object.entries(attrs).forEach(([k, v]) => l.setAttribute(k, v));
}

function setJsonLd(id, data) {
  let s = document.head.querySelector(`script[type="application/ld+json"][data-id="${id}"]`);
  if (!s) {
    s = document.createElement("script");
    s.type = "application/ld+json";
    s.dataset.id = id;
    document.head.appendChild(s);
  }
  s.textContent = JSON.stringify(data);
}

// LocalBusiness — site-wide schema present on every page
const LOCAL_BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": SITE.domain + "/#business",
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE.domain,
  logo: SITE.domain + "/logo.png",
  image: SITE.defaultOgImage,
  description: "Hands-on web design, web development, marketing, and AI services for South Florida businesses. Fort Lauderdale–area practice in Lauderhill, founded 2014.",
  telephone: SITE.phone,
  email: SITE.email,
  foundingDate: SITE.founded,
  founder: { "@type": "Person", "@id": SITE.domain + "/#founder", name: SITE.founder, jobTitle: "Founder" },
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.zip,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  knowsAbout: SITE.knowsAbout,
  areaServed: SITE.serviceArea.map(c => ({ "@type": "City", name: c })).concat([
    { "@type": "AdministrativeArea", name: "Broward County" },
    { "@type": "AdministrativeArea", name: "Miami-Dade County" },
    { "@type": "AdministrativeArea", name: "Palm Beach County" },
  ]),
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  }],
  sameAs: SITE.socials,
};

// Stamp <head> with all global SEO tags + LocalBusiness schema
function applyBaseSeo() {
  // Theme + viewport (will be no-op if already set in HTML)
  setOrReplaceMeta("name", "theme-color", "#0B0C0F");
  setOrReplaceMeta("name", "color-scheme", "dark");
  setOrReplaceMeta("name", "format-detection", "telephone=no");
  setOrReplaceMeta("name", "author", SITE.name);
  setOrReplaceMeta("name", "publisher", SITE.name);
  const robotsMeta = document.head.querySelector('meta[name="robots"]');
  const alreadyNoindex = robotsMeta && /noindex/i.test(robotsMeta.getAttribute("content") || "");
  if (!alreadyNoindex) {
    setOrReplaceMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    setOrReplaceMeta("name", "googlebot", "index, follow, max-image-preview:large, max-snippet:-1");
  }
  // Geo + locality (older but still parsed)
  setOrReplaceMeta("name", "geo.region", "US-FL");
  setOrReplaceMeta("name", "geo.placename", "Lauderhill, Fort Lauderdale, Florida");
  setOrReplaceMeta("name", "geo.position", `${SITE.geo.lat};${SITE.geo.lng}`);
  setOrReplaceMeta("name", "ICBM", `${SITE.geo.lat}, ${SITE.geo.lng}`);
  // Site-wide LocalBusiness
  setJsonLd("local-business", LOCAL_BUSINESS_LD);

  // Apple touch
  // favicon + manifest are wired in static <head>
}

// Apply per-page SEO. Pass:
//   { title, description, image, canonical, type, jsonLd: { [id]: data, … } }
function applyPageSeo(opts) {
  const {
    title,
    description,
    image,
    canonical,
    type = "website",
    keywords,
    breadcrumbs,
    article,
    service,
    faq,
    noindex = false,
    extraLd = {},
  } = opts || {};

  // Build absolute canonical. Workers Assets 307s *.html → extensionless 200 URLs.
  const canonicalUrl = toCanonicalUrl(canonical || (location.pathname + location.search));

  // Document title — strip duplicated brand
  const finalTitle = title
    ? (title.includes(SITE.shortName) ? title : `${title} | ${SITE.shortName}`)
    : `${SITE.name} | Web Design & Marketing in Fort Lauderdale, Florida`;
  document.title = finalTitle;

  // Description
  const finalDesc = description ||
    "Royal Eagle is a hands-on web design, web development, and digital marketing practice in the Fort Lauderdale area. Serving Broward, Miami-Dade, and Palm Beach since 2014. Rated 5.0 on Google.";
  setOrReplaceMeta("name", "description", finalDesc);
  if (keywords) setOrReplaceMeta("name", "keywords", keywords);
  if (noindex) {
    setOrReplaceMeta("name", "robots", "noindex,follow");
    setOrReplaceMeta("name", "googlebot", "noindex,follow");
  }

  // Canonical
  setLinkRel("canonical", canonicalUrl);

  // OpenGraph
  setOrReplaceMeta("property", "og:title", finalTitle);
  setOrReplaceMeta("property", "og:description", finalDesc);
  setOrReplaceMeta("property", "og:url", canonicalUrl);
  setOrReplaceMeta("property", "og:type", type);
  setOrReplaceMeta("property", "og:site_name", SITE.name);
  setOrReplaceMeta("property", "og:locale", "en_US");
  setOrReplaceMeta("property", "og:image", image || SITE.defaultOgImage);
  setOrReplaceMeta("property", "og:image:width", "1200");
  setOrReplaceMeta("property", "og:image:height", "630");

  // Twitter card
  setOrReplaceMeta("name", "twitter:card", "summary_large_image");
  setOrReplaceMeta("name", "twitter:title", finalTitle);
  setOrReplaceMeta("name", "twitter:description", finalDesc);
  setOrReplaceMeta("name", "twitter:image", image || SITE.defaultOgImage);

  // Breadcrumbs schema
  if (breadcrumbs && breadcrumbs.length) {
    setJsonLd("breadcrumbs", {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => {
        const entry = { "@type": "ListItem", position: i + 1, name: b.name };
        const href = b.url || b.item;
        // Every crumb except a URL-less current page needs item. The last crumb may omit it.
        if (href && i < breadcrumbs.length - 1) entry.item = toCanonicalUrl(href);
        else if (href && breadcrumbs.length === 1) entry.item = toCanonicalUrl(href);
        return entry;
      }),
    });
  }

  // Article schema (blog)
  if (article) {
    setJsonLd("article", {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title || finalTitle,
      description: article.description || finalDesc,
      image: article.image || image || SITE.defaultOgImage,
      datePublished: article.datePublished,
      dateModified: article.dateModified || article.datePublished,
      author: { "@type": "Person", name: article.author || SITE.founder },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: `${SITE.domain}/logo.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
      keywords: article.keywords,
    });
  }

  // Service schema
  if (service) {
    setJsonLd("service", {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: service.name,
      name: service.name,
      description: service.description || finalDesc,
      provider: { "@id": `${SITE.domain}/#business` },
      areaServed: (service.areaServed || SITE.serviceArea).map(c => ({ "@type": "City", name: c })),
      url: canonicalUrl,
      ...(service.offers ? { offers: service.offers } : {}),
    });
  }

  // FAQ schema
  if (faq && faq.length) {
    setJsonLd("faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(f => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  // Any custom LD pairs
  for (const [id, data] of Object.entries(extraLd)) setJsonLd(id, data);
}

// Run base SEO immediately
applyBaseSeo();

Object.assign(window, { SITE, applyBaseSeo, applyPageSeo, LOCAL_BUSINESS_LD, toCanonicalUrl });
