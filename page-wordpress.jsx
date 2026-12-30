// WordPress — honest build + care page. No invented plugins, stacks, or metrics.

const WP_FAQS = [
  {
    q: "Do you still build WordPress sites?",
    a: "Yes. WordPress and Elementor are a regular part of our work — new sites and existing ones that need a grown-up looking after.",
  },
  {
    q: "Can our team update the site after launch?",
    a: "That is a design goal. We set the site up so you can change pages and posts without breaking the layout. If you would rather we handle edits, that is what maintenance is for.",
  },
  {
    q: "Do you maintain WordPress after launch?",
    a: "Yes. Updates, backups, and small content edits. A WordPress site is not finished the day it goes live. Call 754-233-4037 if you want us on the hook for that.",
  },
  {
    q: "Are you in Fort Lauderdale?",
    a: "We are at 4440 Inverrary Blvd in Lauderhill — Fort Lauderdale area. Same time zone, a real address, a phone a person answers.",
  },
];

function WordpressPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "WordPress Web Design Fort Lauderdale | Royal Eagle",
      description: "WordPress site hard to update, or nobody keeping it maintained? We build WordPress and Elementor sites you can edit, plus care after launch. Lauderhill.",
      canonical: "wordpress",
      keywords: "wordpress web design fort lauderdale, wordpress developer fort lauderdale, elementor, wordpress maintenance",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "services" },
        { name: "WordPress" },
      ],
      service: {
        name: "WordPress web design",
        description: "WordPress and Elementor builds and maintenance from a Fort Lauderdale–area practice.",
      },
      faq: WP_FAQS,
    });
  }, []);

  return (
    <PageShell active="wordpress">
      <PageHero
        kicker="WordPress"
        title='A WordPress site you can<br/><span class="gradient-text">actually update.</span>'
        sub={<>We build and maintain WordPress and Elementor sites for any business. You should be able to change a page without breaking the layout. We are at 4440 Inverrary Blvd in Lauderhill. 754-233-4037.</>}
        tools={["wordpress", "googleads"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation&topic=web" className="btn btn-gold">Schedule a Consultation</a></div>}
      />

      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="wordpress" topic="Web Design" /> : null}

      <section className="section">
        {typeof FlowTrack === "function" ? (
          <FlowTrack
            label="WordPress work"
            steps={[
              { t: "Build", d: "A WordPress or Elementor site the people who live in it can edit.", tools: ["wordpress"] },
              { t: "Hand over", d: "You get the logins. We walk through the pages you will actually change.", tools: ["wordpress"] },
              { t: "Keep it", d: "Updates, backups, and small edits after launch, if you want us on the hook.", tools: ["wordpress", "gmail"] },
            ]}
          />
        ) : null}
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>What we actually do</div>
          <h2 className="section-title">Build it. Then keep it.</h2>
        </div>
        <div className="kw-copy">
          <p>Royal Eagle is a Fort Lauderdale–area practice. <strong>WordPress is a real part of the work</strong> — new sites, Elementor builds, and the unglamorous care that keeps a site online after launch.</p>
          <p>We do not publish a plugin catalog or a list of invented case metrics. If you need a WordPress site — or an existing one that needs looking after — call us.</p>
        </div>
        <ul className="kw-list">
          <li><strong>New WordPress sites</strong> Including Elementor when it fits the editors who will live in the site.</li>
          <li><strong>Rebuilds</strong> When a theme has gotten away from you and the admin is no longer safe to touch.</li>
          <li><strong>Hosting and email</strong> When you want one place on the hook for the domain, the inbox, and the site.</li>
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Maintenance</div>
          <h2 className="section-title">Care after launch.</h2>
        </div>
        <div className="kw-copy">
          <p>A WordPress site is not done at launch. Core, themes, and plugins need updates. Backups need to exist. Someone has to notice when a form stops sending.</p>
          <p>We offer that as ongoing care — a monthly conversation with us, not a productized factory. Small content edits are part of it. Larger work gets scoped.</p>
          <p><a href="/wordpress">WordPress care</a> · <a href="/work">Selected work</a> · <a href="/web-design">Web design</a></p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Work</div>
          <h2 className="section-title">Sites we shipped.</h2>
        </div>
        <p className="kw-proof-note">We do not claim a CMS for a client unless we have verified it here. See the live sites on the work page — then decide if we are a fit.</p>
        {typeof WorkPreview === "function" ? <WorkPreview /> : null}
        <p><a href="/work" className="btn btn-gold">Selected work</a></p>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Questions</div>
          <h2 className="section-title">Straight answers.</h2>
        </div>
        <div className="faq-list">
          {WP_FAQS.map((f, i) => (
            <div key={i} className="faq faq-open">
              <div className="faq-q"><span>{f.q}</span></div>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA/>
    </PageShell>
  );
}

mountPage(<WordpressPage/>);
