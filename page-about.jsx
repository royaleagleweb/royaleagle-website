// ABOUT page — company first, founder once. Real Google reviews only.

function AboutStory() {
  return (
    <section className="re-studio">
      <div className="re-studio-grid">
        <div>
          <p className="re-studio-kicker">Royal Eagle Web</p>
          <h2 className="re-studio-title">Websites for any business, plus the tools that keep the work moving.</h2>
          <div className="re-studio-copy">
            <p>If customers cannot find you, or the day is eaten by follow-up, that is the problem we take on. Royal Eagle Web builds websites for any business, then helps with WordPress, email, marketing, and AI on the tools already in the company.</p>
            <p>The office is at 4440 Inverrary Blvd in Lauderhill, about eight minutes from the Sawgrass. We set up automations, fix what stalled, and stay reachable after the work is in place.</p>
            <p>The work is hands-on, from the first call through launch. Est. 2014. Rated 5.0 on Google.</p>
          </div>
          <div className="re-studio-founder">
            <div className="founder-mark"><EagleMark/></div>
            <div className="re-studio-founder-meta">
              Founded by Roy Bachar<br/>
              Lauderhill, Florida
            </div>
          </div>
          <div className="re-studio-ctas">
            <a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a>
            <a href="tel:+17542334037" className="btn btn-ghost">754-233-4037</a>
          </div>
        </div>
        <div className="re-reviews">
          {GOOGLE_REVIEWS.map((q, i) => (
            <figure key={i} className="testi-card">
              <div className="trust-stars">★★★★★</div>
              <blockquote>"{q.q}"</blockquote>
              <figcaption>
                <div className="re-review-mark"><span className="re-review-check" aria-hidden="true">✓</span> Verified Google Review</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocalPresence() {
  return (
    <section className="section re-local-card-wrap">
      <div className="re-local-card">
        <div>
          <p className="re-studio-kicker">How we work</p>
          <h2 className="section-title">A real South Florida office. A person on the phone.</h2>
          <p>We meet in person or online from Lauderhill. The first conversation is free. Rated 5.0 on Google. Est. 2014.</p>
        </div>
        <dl className="re-local-facts">
          <div>
            <dt>Office</dt>
            <dd><a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener">4440 Inverrary Blvd, Lauderhill, FL 33319</a></dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href="tel:+17542334037">Call or text 754-233-4037</a></dd>
          </div>
          <div>
            <dt>Since</dt>
            <dd>Est. 2014</dd>
          </div>
          <div>
            <dt>Google</dt>
            <dd>Rated 5.0 on Google</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function FactStrip() {
  const facts = [
    { n: "2014", l: "Founded" },
    { n: "Office", l: "Lauderhill" },
    { n: "Lauderhill", l: "4440 Inverrary Blvd" },
    { n: "5.0★", l: "Google rating" },
  ];
  return (
    <section className="section fact-strip">
      <div className="fs-grid">
        {facts.map((f, i) => (
          <div key={i} className="fs-cell">
            <div className="fs-n">{f.n}</div>
            <div className="fs-l">{f.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Values() {
  const vs = [
    { t: "Outcomes over outputs", d: "A handsome site that doesn't convert is a vanity project. We measure ourselves on what your business actually does after launch." },
    { t: "Plain-English partnership", d: "No jargon walls, no agency-speak. You'll always know what we're doing, why, and what it costs." },
    { t: "Build it to last", d: "We pick durable tools over shiny new ones. Your stack should outlive the trend cycle." },
    { t: "Local, on purpose", d: "Same time zone, a real address, and a phone number a person answers." },
  ];
  return (
    <section className="section">
      <div className="section-head">
        <div className="kicker"><span className="kicker-dot"></span>What we believe</div>
        <h2 className="section-title">Four principles<br/>we won't compromise on.</h2>
      </div>
      <div className="values-grid">
        {vs.map((v, i) => (
          <div key={i} className="value">
            <h3 className="value-t">{v.t}</h3>
            <p className="value-d">{v.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "About Royal Eagle Web | AI & Web Design in Lauderhill",
      description: "Royal Eagle Web is Roy Bachar's Lauderhill practice for AI setup, automations, email marketing and websites. Founded 2014. Serving South Florida.",
      canonical: "about",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "About" }],
    });
  }, []);
  return (
    <PageShell active="about">
      <PageHero
        kicker="About"
        title='AI, marketing, and websites<br/><span class="gradient-text">for South Florida.</span>'
        sub="Owners want a reachable person, not an agency handoff. Royal Eagle Web is Roy Bachar's practice in Lauderhill for AI setup, automations, email marketing and websites. Founded 2014. Serving South Florida."
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <FactStrip/>
      <AboutStory/>
      <LocalPresence/>
      <Values/>
      <CTA/>
    </PageShell>
  );
}

mountPage(<AboutPage/>);
