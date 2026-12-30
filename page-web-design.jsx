// Web design — Fort Lauderdale commercial landing. Honest we-voice. No invented metrics.

const DESIGN_FAQS = [
  {
    q: "Do you design websites in Fort Lauderdale?",
    a: "Yes. We are at 4440 Inverrary Blvd in Lauderhill — Fort Lauderdale area — since 2014. Call or text 754-233-4037.",
  },
  {
    q: "Do you build websites for any business?",
    a: "Yes. We build websites for any business, not one niche. Contractors, funding companies, home services, and professional offices are all in the work we already shipped.",
  },
  {
    q: "WordPress or a custom site?",
    a: "WordPress when it fits the people who will edit it. Custom when it does not. We will tell you which on the first call.",
  },
  {
    q: "What does a website cost?",
    a: "Custom quote. Sites are not the same job. We do not publish a fake starting price. The first conversation is free. Call 754-233-4037.",
  },
  {
    q: "Who does the work?",
    a: "Roy Bachar is the person you talk to. The work is hands-on, from the first call through launch.",
  },
  {
    q: "What areas do you serve?",
    a: "Fort Lauderdale and South Florida — Broward, Miami-Dade, and Palm Beach. Remote is fine when the project fits.",
  },
];

function WebDesignPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Web Design Fort Lauderdale | Royal Eagle",
      description: "Website not bringing in calls? We design WordPress and custom sites that make it easy to call or book, from our Lauderhill office in South Florida.",
      canonical: "web-design",
      keywords: "web design fort lauderdale, web designer fort lauderdale, website design fort lauderdale, south florida web design",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "services" },
        { name: "Web design" },
      ],
      service: {
        name: "Web design",
        description: "Web design in Fort Lauderdale for any business. WordPress, custom sites, and redesigns since 2014.",
      },
      faq: DESIGN_FAQS,
    });
  }, []);

  return (
    <PageShell active="web-design">
      <PageHero
        kicker="Web design"
        title='Your website should be<br/><span class="gradient-text">bringing in calls.</span>'
        sub={<>Website not bringing in calls? We design WordPress and custom sites that make it easy to call or book, for any business, from our Lauderhill office in South Florida. Royal Eagle Web, since 2014. <a href="tel:+17542334037" className="nowrap">754-233-4037</a>.</>}
        tools={["wordpress", "googleads"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation&topic=web" className="btn btn-gold">Schedule a Consultation</a></div>}
      />

      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="web-design" topic="Web Design" /> : null}

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>The short answer</div>
          <h2 className="section-title">We build websites for any business.</h2>
        </div>
        <div className="kw-copy">
          <p>Royal Eagle Web Design &amp; Marketing builds websites that explain the work, show a real way to get in touch, and stay usable on a phone. The office is at <strong>4440 Inverrary Blvd in Lauderhill</strong>. Founded in 2014. Rated 5.0 on Google.</p>
          <p>Roy Bachar is the person you talk to. The work is hands-on, from the first call through launch. You own the site, the domain, and the accounts.</p>
        </div>
        <ul className="kw-list">
          <li><strong>New websites</strong> For a business that needs a site that matches the work it actually does. See <a href="/web-design">web design</a>.</li>
          <li><strong>WordPress</strong> When the people who will live in the site need to edit pages. See <a href="/wordpress">WordPress</a>.</li>
          <li><strong>Redesigns</strong> When the current site is slow, dated, or hard to update. We rebuild it so customers can finish the job on a phone.</li>
          <li><strong>Care after launch</strong> Updates, backups, and small edits. A monthly conversation with us, if you want it. See <a href="/wordpress">WordPress care</a>.</li>
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Work we already ship</div>
          <h2 className="section-title">Live sites. Not a roster we invented.</h2>
        </div>
        <div className="kw-copy">
          <p>The portfolio on this site is the proof: contractors, plumbing, impact windows, funding companies, and a marine service business. Visit them. Then decide if we are a fit. We build websites for any business, including trades. See <a href="/contractor-websites">contractor websites</a> and <a href="/work">selected work</a>.</p>
          <p><a href="/wordpress">WordPress</a> · <a href="/contractor-websites">Contractor websites</a> · <a href="/work">Selected work</a> · <a href="/services">All services</a> · <a href="/locations">Lauderhill office</a></p>
        </div>
        {typeof WorkPreview === "function" ? <WorkPreview /> : null}
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>South Florida</div>
          <h2 className="section-title">Fort Lauderdale first. Nearby after that.</h2>
        </div>
        <div className="kw-copy">
          <p>Most of the work is in Broward, Miami-Dade, and Palm Beach. The office is about eight minutes from the Sawgrass, twenty from downtown Fort Lauderdale. Remote is fine when the project fits.</p>
          <p>If you need a site, call <a href="tel:+17542334037">754-233-4037</a> or write <a href="mailto:roy@royaleagleweb.com">roy@royaleagleweb.com</a>.</p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Questions</div>
          <h2 className="section-title">Straight answers.</h2>
        </div>
        <div className="faq-list">
          {DESIGN_FAQS.map((f, i) => (
            <div key={i} className="faq faq-open">
              <div className="faq-q"><span>{f.q}</span></div>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA title="Need a website that brings in calls?" sub="Tell us what the business does and what the current site is failing to do. The first conversation is free."/>
    </PageShell>
  );
}

mountPage(<WebDesignPage/>);
