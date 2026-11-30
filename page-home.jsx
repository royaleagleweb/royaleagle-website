function Hero() {
  const featured = CASE_STUDIES[0];
  return (
    <section className="re-hero">
      <div className="re-hero-inner">
        <div>
          <p className="re-hero-kicker">Est. 2014 · Fort Lauderdale</p>
          <h1 className="re-hero-title">
            Websites that work.
            <span className="gold">Built for South Florida.</span>
          </h1>
          <p className="re-hero-sub">A web studio with twelve years in the work. WordPress, custom sites, marketing.</p>
          <div className="re-hero-ctas">
            <a href="/contact" className="btn btn-gold">Book a conversation</a>
            <a href="/work" className="btn btn-ghost">Selected work</a>
          </div>
          <a href="tel:+17542334037" className="re-hero-phone">754-233-4037</a>
        </div>
        <div className="re-device">
          <a href={featured.url} target="_blank" rel="noopener" className="re-device-frame" aria-label={`Visit ${featured.brand}`}>
            <div className="re-chrome" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <img src={featured.shot} alt={`${featured.brand} live website`}/>
          </a>
        </div>
      </div>
    </section>
  );
}

function SelectWork() {
  return (
    <section className="re-select" id="work">
      <div className="re-select-head">
        <div className="re-select-k">Selected work</div>
        <a href="/work" className="re-select-all">View the portfolio →</a>
      </div>
      <div className="re-work-grid">
        {CASE_STUDIES.map((cs, i) => <WorkCard key={cs.slug} cs={cs} index={i}/>)}
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="re-studio" id="studio">
      <div className="re-studio-grid">
        <div>
          <p className="re-studio-kicker">The studio</p>
          <h2 className="re-studio-title">A Fort Lauderdale practice, since 2014.</h2>
          <div className="re-studio-copy">
            <p>Royal Eagle is a senior-level studio for thoughtful WordPress and custom websites. We work with South Florida businesses that want a site that holds up — and a studio that stays in the work.</p>
            <p>The practice is based at 4440 Inverrary Blvd in Lauderhill, about eight minutes from the Sawgrass. Websites, WordPress, custom builds, marketing, and a little AI when it actually helps.</p>
            <p>When a project needs extra hands, we bring in senior specialists — and we say so. No invented leadership grid. No headcount costume.</p>
          </div>
          <div className="re-studio-founder">
            <div className="founder-mark"><EagleMark/></div>
            <div className="re-studio-founder-meta">
              Founded by Roy Bachar<br/>
              Fort Lauderdale, Florida
            </div>
          </div>
          <div className="re-studio-ctas">
            <a href="/contact" className="btn btn-gold">Book a conversation</a>
            <a href="tel:+17542334037" className="btn btn-ghost">754-233-4037</a>
          </div>
        </div>
        <div className="re-reviews">
          {GOOGLE_REVIEWS.map((q, i) => (
            <figure key={i} className="testi-card">
              <div className="trust-stars">★★★★★</div>
              <blockquote>"{q.q}"</blockquote>
              <figcaption>
                <div>
                  <div className="testi-a">{q.a}</div>
                  <div className="re-review-mark"><span className="re-review-check" aria-hidden="true">✓</span> Verified Google Review</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credibility() {
  return (
    <section className="re-cred" aria-label="Studio facts and selected work">
      <ul className="re-cred-facts">
        <li><strong>Est. 2014</strong><span>Fort Lauderdale</span></li>
        <li><strong>Rated 5.0</strong><span>on Google</span></li>
        <li><strong>Lauderhill</strong><span>4440 Inverrary Blvd</span></li>
      </ul>
      <div className="re-cred-work">
        <p>Live sites from the studio</p>
        <ul>
          {CASE_STUDIES.map(cs => (
            <li key={cs.slug}><a href={cs.url} target="_blank" rel="noopener">{cs.brand}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pillars() {
  const pillars = [
    { href: "/web-design", n: "01", t: "Web Design & Development", d: "WordPress and custom sites from the Lauderhill studio, since 2014. Designed, built, then looked after." },
    { href: "/consulting", n: "02", t: "Fractional CMO / CTO Consulting", d: "Part-time marketing and technical leadership. Strategy, search, ads oversight, the stack, vendors, and a roadmap." },
    { href: "/consulting#ai-consulting", n: "03", t: "AI Consulting & Automations", d: "Practical AI for a small business. Workflow automation, assistants, lead follow-up, and connecting the tools you already use." },
  ];
  return (
    <section className="re-band" id="consulting" aria-labelledby="pillars-title">
      <div className="re-band-head">
        <div>
          <p className="re-band-k">Services</p>
          <h2 id="pillars-title" className="re-band-title">Three ways to hire the studio.</h2>
          <p className="re-band-lede">Consulting is Roy Bachar — Director of Marketing and Web at a business lending company, and the person who has run this practice since 2014. <a href="/consulting">Read the consulting page</a>.</p>
        </div>
        <a href="/services" className="re-band-more">All services</a>
      </div>
      <div className="re-pillars">
        {pillars.map(p => (
          <a key={p.t} href={p.href} className="re-pillar">
            <span className="re-pillar-n">{p.n}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <span className="re-pillar-go">View</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "A conversation", d: "Call 754-233-4037 or use the contact page. The first conversation is free." },
    { n: "02", t: "A clear scope", d: "We say whether it is a fit, and what the work actually is. The quote is custom. We do not publish a price." },
    { n: "03", t: "The work", d: "Design and build, or the marketing, technical, or AI seat. Roy stays in it. When a project needs extra hands, we say so." },
    { n: "04", t: "After it ships", d: "We stay reachable. The site, the vendors, and the next decision still have a person on the line." },
  ];
  return (
    <section className="re-band re-process" aria-labelledby="process-title">
      <p className="re-band-k">How we work</p>
      <h2 id="process-title" className="re-band-title">Four steps. No theater.</h2>
      <ol className="re-steps">
        {steps.map(s => (
          <li key={s.n}>
            <span>{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SEOBlock() {
  return (
    <section className="seo-block" aria-label="Service areas and details">
      <div className="seo-block-inner">
        <div>
          <h2>Web Design in Fort Lauderdale, FL</h2>
          <p>
            Royal Eagle is a <strong>web design and web development studio</strong> based at 4440 Inverrary Blvd in Lauderhill, FL. Since 2014 the studio has built <strong>custom websites, WordPress sites, and marketing</strong> for South Florida businesses. Rated 5.0 on Google.
          </p>
          <p>
            Every engagement is hands-on. It is a small practice on purpose.
          </p>
        </div>
        <div>
          <h2>What we actually ship</h2>
          <p>Based in Lauderhill. Working across Broward, Miami-Dade, and Palm Beach — without a city-page mill.</p>
          <ul>
            <li><a href="/consulting">Fractional CMO, CTO, and AI consulting</a></li>
            <li><a href="/wordpress">WordPress web design</a></li>
            <li><a href="/contractor-websites">Contractor websites</a></li>
            <li><a href="/yacht-websites">Yacht websites</a></li>
            <li><a href="/work">Selected work</a></li>
            <li><a href="/contact">Book a conversation →</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Web Design in Fort Lauderdale, FL | Royal Eagle",
      description: "Websites that work. Built for South Florida. A Fort Lauderdale studio, since 2014. WordPress, custom sites, marketing. Rated 5.0 on Google. 754-233-4037.",
      canonical: "/",
      keywords: "web design fort lauderdale, wordpress fort lauderdale, royal eagle",
      breadcrumbs: [{ name: "Home" }]
    });
  }, []);
  return (
    <PageShell active="home">
      <Hero/>
      <Credibility/>
      <Pillars/>
      <Process/>
      <SelectWork/>
      <Studio/>
      <SEOBlock/>
      <CTA/>
    </PageShell>
  );
}

mountPage(<HomePage/>);
