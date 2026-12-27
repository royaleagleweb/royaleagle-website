// ABOUT page — company first, founder once. Real Google reviews only.

function AboutStory() {
  return (
    <section className="re-studio">
      <div className="re-studio-grid">
        <div>
          <p className="re-studio-kicker">Royal Eagle Web</p>
          <h2 className="re-studio-title">AI, automations, and the tools a business already uses.</h2>
          <div className="re-studio-copy">
            <p>Royal Eagle Web helps South Florida owners put AI to work, connect ChatGPT, Claude, and Grok to Gmail, Google Calendar, WordPress, and the other tools already in the business, and keep marketing, email, and the website moving.</p>
            <p>The practice sits at 4440 Inverrary Blvd in Lauderhill, about eight minutes from the Sawgrass. We set up automations, fix what stalled, and stay reachable after the work is in place.</p>
            <p>When a project needs extra hands, we bring in senior specialists — without inventing a leadership grid or a headcount. That is the whole company story.</p>
          </div>
          <div className="re-studio-founder">
            <div className="founder-mark"><EagleMark/></div>
            <div className="re-studio-founder-meta">
              Founded by Roy Bachar<br/>
              Fort Lauderdale, Florida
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
    { n: "Office", l: "Fort Lauderdale" },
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
  return (
    <PageShell active="about">
      <PageHero
        kicker="We"
        title='AI, marketing, and websites<br/><span class="gradient-text">for South Florida.</span>'
        sub="Royal Eagle Web. AI consulting and automations, email, WordPress, and custom sites. 4440 Inverrary Blvd, Lauderhill. Est. 2014."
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

ReactDOM.createRoot(document.getElementById('root')).render(<AboutPage/>);
