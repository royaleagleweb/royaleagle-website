/**
 * Permanent redirects, unique case/legal HTML, and real 404s for unknown ?s=.
 * Static assets handle everything else.
 */
const SERVICE_REDIRECTS = {
  "website-builds": "/web-design",
  "custom-themes": "/web-design",
  design: "/web-design",
  ecommerce: "/web-design",
  "wordpress-elementor": "/wordpress",
  maintenance: "/wordpress",
  "email-services": "/email-marketing",
  marketing: "/consulting",
  ppc: "/consulting",
  "domains-hosting": "/services",
  "ai-websites": "/ai-services",
  automation: "/ai-services",
  data: "/ai-services",
  "ai-strategy": "/ai-services",
  "ai-tools-setup": "/ai-services",
  "ai-automation": "/ai-services",
  "ai-content": "/ai-services",
};

const CASE_SLUGS = new Set([
  "doctor-yachts",
  "florida-impact-windows",
  "construction-95",
  "yellow-plumbing",
  "capital-business-funding",
  "green-coast-capital",
]);

const LEGAL_SLUGS = new Set(["privacy", "terms", "accessibility"]);

const YACHT_PATHS = new Set([
  "/yacht-websites",
  "/yacht-websites.html",
  "/yacht-website",
  "/marine-websites",
  "/yacht-web-design",
]);

function httpsUrl(url) {
  const next = new URL(url.toString());
  next.protocol = "https:";
  return next;
}

function redirectTo(url, status = 301) {
  return Response.redirect(url.toString(), status);
}

async function notFound(env, request) {
  const url = new URL(request.url);
  url.pathname = "/404.html";
  url.search = "";
  const res = await env.ASSETS.fetch(new Request(url.toString(), { method: "GET" }));
  const headers = new Headers(res.headers);
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("x-robots-tag", "noindex, follow");
  return new Response(res.body, { status: 404, headers });
}

async function serveHtml(env, request, file) {
  const url = new URL(request.url);
  url.pathname = "/" + file.replace(/^\//, "").replace(/\.html$/, "");
  url.search = "";
  const res = await env.ASSETS.fetch(
    new Request(url.toString(), { method: "GET", headers: request.headers, redirect: "follow" })
  );
  const headers = new Headers(res.headers);
  headers.set("content-type", "text/html; charset=utf-8");
  return new Response(res.body, { status: 200, headers });
}

function asPermanent(response) {
  if (response.status !== 307 && response.status !== 308) return response;
  const location = response.headers.get("Location");
  if (!location) return response;
  return Response.redirect(location, 301);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const visitor = request.headers.get("cf-visitor") || "";
    const forwarded = request.headers.get("x-forwarded-proto") || "";
    const publicHost = url.hostname === "royaleagleweb.com" || url.hostname === "www.royaleagleweb.com";
    if (publicHost && (url.protocol === "http:" || forwarded === "http" || visitor.includes('"scheme":"http"'))) {
      const next = httpsUrl(url);
      next.hostname = "royaleagleweb.com";
      return redirectTo(next);
    }

    let path = url.pathname;
    if (path === "/index.html") return redirectTo(httpsUrl(new URL("/", url)));
    if (path.length > 1 && path.endsWith("/")) {
      const next = new URL(url.toString());
      next.pathname = path.slice(0, -1);
      return redirectTo(next);
    }
    if (path.endsWith(".html") && path !== "/404.html") {
      const next = new URL(url.toString());
      next.pathname = path.slice(0, -5) || "/";
      return redirectTo(next);
    }

    const slug = url.searchParams.get("s");

    if (YACHT_PATHS.has(path)) return redirectTo(new URL("/web-design", url));

    if (path === "/ai-consulting-miami" || path === "/ai-consulting-boca-raton") {
      return redirectTo(new URL("/ai-services", url));
    }

    if (path === "/service") {
      if (!slug) return notFound(env, request);
      const dest = SERVICE_REDIRECTS[slug];
      if (dest) return redirectTo(new URL(dest, url));
      return notFound(env, request);
    }

    if (path === "/case") {
      if (!slug || !CASE_SLUGS.has(slug)) return notFound(env, request);
      return serveHtml(env, request, `case-${slug}.html`);
    }
    if (path.startsWith("/case-")) {
      const fileSlug = path.slice("/case-".length);
      if (CASE_SLUGS.has(fileSlug)) {
        const next = new URL(url.toString());
        next.pathname = "/case";
        next.search = "?s=" + fileSlug;
        return redirectTo(next);
      }
    }

    if (path === "/legal") {
      if (!slug) {
        const next = new URL(url.toString());
        next.search = "?s=privacy";
        return redirectTo(next);
      }
      if (!LEGAL_SLUGS.has(slug)) return notFound(env, request);
      return serveHtml(env, request, `legal-${slug}.html`);
    }
    if (path.startsWith("/legal-")) {
      const fileSlug = path.slice("/legal-".length);
      if (LEGAL_SLUGS.has(fileSlug)) {
        const next = new URL(url.toString());
        next.pathname = "/legal";
        next.search = "?s=" + fileSlug;
        return redirectTo(next);
      }
    }

    return asPermanent(await env.ASSETS.fetch(request));
  },
};
