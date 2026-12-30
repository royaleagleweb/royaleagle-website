// FAQ page

function FAQItem({ q, a, open, onClick }) {
  return (
    <div className={`faq ${open ? "faq-open" : ""}`} onClick={onClick}>
      <div className="faq-q">
        <span>{q}</span>
        <span className="faq-toggle">{open ? '−' : '+'}</span>
      </div>
      {open && <p className="faq-a">{a}</p>}
    </div>
  );
}

function FAQPage() {
  const groups = [...new Set(FAQS.map(f => f.group))];
  React.useEffect(() => {
    applyPageSeo({
      title: "FAQ | Common Questions | Royal Eagle",
      description: "Common questions about web design, WordPress, marketing, and working with Royal Eagle in Fort Lauderdale.",
      canonical: "faq",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "FAQ" }],
      faq: FAQS
    });
  }, []);
  return (
    <PageShell active="faq">
      <PageHero
        kicker="FAQ"
        title='Questions owners ask<br/><span class="gradient-text">before they hire us.</span>'
        sub="If you need a website, a WordPress rebuild, or help with AI and marketing, these are the questions we hear most. Straight answers. No invented prices."
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <section className="section faq-section">
        {groups.map(g => (
          <div key={g} className="faq-group">
            <h2 className="section-title">{g}</h2>
            <div className="faq-list">
              {FAQS.filter(f => f.group === g).map((f) => (
                <div key={f.q} className="faq faq-open">
                  <div className="faq-q"><span>{f.q}</span></div>
                  <p className="faq-a">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
      <CTA title="Still have a question?" sub="Schedule a consultation. We reply within one business day. The first conversation is free."/>
    </PageShell>
  );
}

mountPage(<FAQPage/>);
