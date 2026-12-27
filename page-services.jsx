// SERVICES HUB page — categorized cards into all service detail pages

const KEYWORD_PAGES = [
  { href: "/ai-services", t: "AI services", d: "Set up, fix, improve, or move the assistant you already use. Done with you, or done for you. A free consultation to start." },
  { href: "/consulting", t: "Consulting", d: "Fractional CMO, fractional CTO, and practical AI consulting. Operator experience. A free consultation to start." },
  { href: "/email-marketing", t: "Email marketing", d: "Campaign strategy, list building, newsletters, and simple automated sequences. A free consultation to start." },
  { href: "/web-design", t: "Web design", d: "Web design in Fort Lauderdale. WordPress and custom sites from a Lauderhill office, since 2014." },
  { href: "/wordpress", t: "WordPress", d: "Build and maintain WordPress and Elementor sites. Royal Eagle Web, Lauderhill address." },
  { href: "/contractor-websites", t: "Contractor websites", d: "Construction, plumbing, and windows sites — Royal Eagle Web, not a national factory." },
  { href: "/yacht-websites", t: "Yacht websites", d: "We built the live Doctor Yachts site. A practice, not a yacht-advertising firm." },
];

function ServicesHub() {
  const cats = [...new Set(SERVICES.map(s => s.cat))];
  React.useEffect(() => {
    applyPageSeo({
      title: "Web Design & Digital Marketing Services in Fort Lauderdale",
      description: "WordPress, custom sites, contractor and yacht websites, hosting, and marketing from Royal Eagle Web. Rated 5.0 on Google. 754-233-4037.",
      canonical: "services",
      keywords: "web design services fort lauderdale, wordpress development fort lauderdale, contractor website design florida",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "Services" }],
    });
  }, []);
  return (
    <PageShell active="services">
      <PageHero
        kicker="Services"
        title='Web, WordPress,<br/><span class="gradient-text">marketing, upkeep.</span>'
        sub="AI, automations, email, WordPress, and websites for South Florida businesses. Start with the page that matches the work."
        tools={["chatgpt", "claude", "grok", "wordpress", "gmail"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="services" topic="Consultation" /> : null}
      <section className="section" id="keyword-pages">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Start here</div>
          <h2 className="section-title">Five pages worth reading.</h2>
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
      {cats.map(cat => {
        const items = SERVICES.filter(s => s.cat === cat);
        return (
          <section key={cat} className="section">
            <div className="section-head section-head-row">
              <div>
                <div className="kicker"><span className="kicker-dot"></span>{cat}</div>
                <h2 className="section-title">{cat}.</h2>
              </div>
              <p className="meth-aside">{items.length} services in this category. </p>
            </div>
            <div className="svc-hub-grid">
              {items.map(s => (
                <a key={s.slug} href={`/service?s=${s.slug}`} className="svc-hub-card">
                  {s.img ? <figure className="svc-hub-img"><img src={s.img} alt="A live client website" loading="lazy"/></figure> : null}
                  <div className="svc-hub-body">
                    <h3 className="svc-hub-t">{s.title}</h3>
                    <p className="svc-hub-d">{s.hero}</p>
                    <div className="svc-hub-foot">
                      <span className="svc-hub-price">Talk to us →</span>
                      <span className="svc-hub-arr">→</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        );
      })}
      <CTA/>
    </PageShell>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ServicesHub/>);
