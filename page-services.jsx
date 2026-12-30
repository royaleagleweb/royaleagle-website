// SERVICES HUB page — categorized cards into all service detail pages

const KEYWORD_PAGES = [
  { href: "/web-design", t: "Web design", d: "Websites for any business in Fort Lauderdale. WordPress, custom sites, and redesigns from a Lauderhill office, since 2014." },
  { href: "/wordpress", t: "WordPress", d: "Build and maintain WordPress and Elementor sites. Royal Eagle Web, Lauderhill address." },
  { href: "/contractor-websites", t: "Contractor websites", d: "Construction, plumbing, and windows sites — Royal Eagle Web, not a national factory." },
  { href: "/ai-services", t: "AI services", d: "Set up, fix, improve, or move the assistant you already use. Done with you, or done for you. A free consultation to start." },
  { href: "/consulting", t: "Consulting", d: "Fractional CMO, fractional CTO, and practical AI consulting. Operator experience. A free consultation to start." },
  { href: "/email-marketing", t: "Email marketing", d: "Campaign strategy, list building, newsletters, and simple automated sequences. A free consultation to start." },
];

function ServicesHub() {
  const cats = [...new Set(SERVICES.map(s => s.cat))];
  React.useEffect(() => {
    applyPageSeo({
      title: "AI, Marketing & Web Design Services | Royal Eagle",
      description: "AI services, fractional CMO/CTO consulting, email marketing, web design, WordPress and contractor websites from Royal Eagle Web in Lauderhill, FL.",
      canonical: "services",
      keywords: "web design services fort lauderdale, wordpress development fort lauderdale, contractor website design florida",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "Services" }],
    });
  }, []);
  return (
    <PageShell active="services">
      <PageHero
        kicker="Services"
        title='AI, marketing, and websites<br/><span class="gradient-text">for South Florida businesses.</span>'
        sub="Start with the problem: the assistant is not connected, marketing has no owner, leads are not followed up, or the website is not bringing in calls. We build websites for any business."
        tools={["chatgpt", "claude", "grok", "wordpress", "gmail"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="services" topic="Consultation" /> : null}
      <section className="section" id="keyword-pages">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Start here</div>
          <h2 className="section-title">Pages worth reading.</h2>
        </div>
        <div className="svc-hub-grid">
          {KEYWORD_PAGES.map(p => (
            <a key={p.href} href={p.href} className="svc-hub-card">
              <div className="svc-hub-body">
                <h3 className="svc-hub-t">{p.t}</h3>
                <p className="svc-hub-d">{p.d}</p>
                <div className="svc-hub-foot">
                  <span className="svc-hub-price">Read the page →</span>
                  <span className="svc-hub-arr">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Also available</div>
          <h2 className="section-title">Hosting, maintenance, and ads.</h2>
        </div>
        <div className="kw-copy">
          <p>Domain, hosting, and business email sit with the website. Ongoing WordPress care is on the <a href="/wordpress">WordPress</a> page. Google and Meta ads, when paid is the right spend, sit with <a href="/consulting">consulting</a>.</p>
        </div>
      </section>
      <CTA/>
    </PageShell>
  );
}

mountPage(<ServicesHub/>);
