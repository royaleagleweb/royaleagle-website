// Yacht websites — Doctor Yachts only. Not a yacht-marketing agency.

const YACHT_FAQS = [
  {
    q: "Do you design yacht websites in Fort Lauderdale?",
    a: "We built the live site for Doctor Yachts. We are a Fort Lauderdale–area practice — not a yacht-marketing agency and not a YachtWorld shop.",
  },
  {
    q: "Do you integrate YachtWorld or brokerage feeds?",
    a: "No. We do not list feed integrations we do not have. If you need a practice to design and build a site — and stay on it — that is the work.",
  },
  {
    q: "Is Royal Eagle a marine advertising firm?",
    a: "No. We are Royal Eagle Web that built one live yacht site. Marine businesses who want a practice, not a yacht-ad firm, can call 754-233-4037.",
  },
];

function YachtWebsitesPage() {
  const proof = CASE_STUDIES.filter(c => c.slug === "doctor-yachts");

  React.useEffect(() => {
    applyPageSeo({
      title: "Yacht Website Design Fort Lauderdale | Royal Eagle",
      description: "Yacht website design in Fort Lauderdale from Royal Eagle Web, which built Doctor Yachts (doctoryachts.com). Not a yacht-marketing agency. Rated 5.0 on Google. 754-233-4037.",
      canonical: "yacht-websites",
      keywords: "yacht website design fort lauderdale, yacht website, marine website fort lauderdale",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "services" },
        { name: "Yacht websites" },
      ],
      service: {
        name: "Yacht website design",
        description: "Royal Eagle Web that built a live yacht site. Not a yacht-marketing agency.",
      },
      faq: YACHT_FAQS,
    });
  }, []);

  return (
    <PageShell active="yacht-websites">
      <PageHero
        kicker="Marine"
        title='Yacht website design<br/><span class="gradient-text">in Fort Lauderdale.</span>'
        sub={<>We built the live site for Doctor Yachts. We are Royal Eagle Web — not a yacht-advertising firm. 754-233-4037. <span className="re-hub-trail"><a href="/services">Services</a> · <a href="/wordpress">WordPress</a> · <a href="/contractor-websites">Contractor websites</a> · <a href="/case?s=doctor-yachts">Doctor Yachts</a> · <a href="/work">Selected work</a></span></>}
        tools={["wordpress"]}
      />

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>The honest pitch</div>
          <h2 className="section-title">One live yacht site. A practice.</h2>
        </div>
        <div className="kw-copy">
          <p>Royal Eagle is a Fort Lauderdale–area practice. We designed and built <strong>Doctor Yachts</strong> — live at doctoryachts.com. That is the marine proof we will put on this page.</p>
          <p>We do not claim to be a yacht-marketing agency. We do not list YachtWorld feeds, inventory integrations, or a marine roster we do not have. If you run a marine business and want a practice that will stay on the site — not a yacht-ad firm — call us.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Proof</div>
          <h2 className="section-title">Doctor Yachts.</h2>
        </div>
        <p className="kw-proof-note">Mobile boat mechanic serving Fort Lauderdale and South Florida waterways. Visit the live site.</p>
        <div className="re-work-grid">
          {proof.map((cs, i) => <WorkCard key={cs.slug} cs={cs} index={i}/>)}
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Questions</div>
          <h2 className="section-title">Straight answers.</h2>
        </div>
        <div className="faq-list">
          {YACHT_FAQS.map((f, i) => (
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

mountPage(<YachtWebsitesPage/>);
