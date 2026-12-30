function Pricing() {
  const plans = [
    { n: "Essentials", tier: "Foundation", d: "Foundation maintenance for static WordPress sites that need proactive care.", feats: ["WordPress backups", "Maintenance & updates", "Performance monitoring", "Firewall protection", "Brute-force login protection", "Malware scans & removal"], cta: "Talk to us" },
    { n: "Professional", tier: "Most popular", d: "Our most popular plan. For sites that need frequent updates with zero downtime.", feats: ["Everything in Essentials, plus:", "Edit existing pages", "Fix errors and bugs", "Plugin install & config", "User & password management", "WooCommerce support"], cta: "Talk to us", best: true },
    { n: "Enterprise", tier: "Priority everything", d: "The ultimate WordPress support plan for managers who need priority everything.", feats: ["Everything in Professional, plus:", "Publish new posts/pages", "Update page layouts", "WordPress LMS support", "Multisite network support", "Priority help desk"], cta: "Talk to us" },
  ];
  return (
    <section className="section">
      <div className="pricing-grid">
        {plans.map((p, i) => (
          <div key={i} className={`price-card ${p.best ? 'price-card-best' : ''}`}>
            {p.best && <div className="best-badge">Most popular</div>}
            <div className="price-name">{p.n}</div>
            <p className="price-d">{p.d}</p>
            <div className="price-row price-row-quote">
              <span className="price-tier">{p.tier}</span>
              <span className="price-quote">Custom quote</span>
            </div>
            <ul className="price-feats">
              {p.feats.map((f, j) => (
                <li key={j} className={f.includes('Everything') ? 'feat-head' : ''}>
                  {!f.includes('Everything') && <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href="/contact" className={`btn ${p.best ? 'btn-gold' : 'btn-ghost'}`} style={{ width: '100%', justifyContent: 'center' }}>{p.cta}</a>
          </div>
        ))}
      </div>
      <div className="price-note">
        <span>30-day money-back guarantee</span>
        <span className="dot-sep">·</span>
        <span>Cancel anytime</span>
        <span className="dot-sep">·</span>
        <span>Volume discounts at 5+ sites</span>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = React.useState(0);
  const qs = [
    { q: "Do you publish a monthly price?", a: "No. Care plans are custom-quoted. The first conversation is free. Call 754-233-4037." },
    { q: "Can multiple websites share one plan?", a: "Each site is its own job. If you have more than one site, say so on the call and we will quote the work." },
    { q: "What if a task is larger than a small edit?", a: "Larger work is scoped separately. Small content edits, plugin tweaks, and layout changes are the usual care work." },
    { q: "What are your hours and response times?", a: "Mon–Fri, 9am–6pm ET. We answer the phone. Most notes get a same-day or next-business-day reply." },
    { q: "How does onboarding work?", a: "You send the access we need. We confirm backups, updates, and how to reach us. Timing depends on the site." },
    { q: "Do you support WooCommerce?", a: "Yes, when the store is on WordPress. We will say on the call what care that site needs." },
  ];
  return (
    <section className="section">
      <div className="section-head"><div className="kicker"><span className="kicker-dot"></span>Common questions</div><h2 className="section-title">FAQ.</h2></div>
      <div className="faq-list">
        {qs.map((it, i) => (
          <div key={i} className={`faq ${open === i ? 'faq-open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
            <div className="faq-q">
              <span>{it.q}</span>
              <span className="faq-toggle">{open === i ? '−' : '+'}</span>
            </div>
            {open === i && <div className="faq-a">{it.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

function PricingPage() {
  return (
    <PageShell active="pricing">
      <PageHero
        kicker="Plans & pricing"
        title='If the site needs care after launch,<br/><span class="gradient-text">we can stay on it.</span>'
        sub="Updates, backups, and small edits. Every engagement is custom-quoted. We do not publish a monthly price. The first conversation is free."
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <Pricing/>
      <FAQ/>
      <CTA/>
    </PageShell>
  );
}

mountPage(<PricingPage/>);
