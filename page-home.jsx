function HeroFloats() {
  const site = CASE_STUDIES[0];
  return (
    <div className="re-floats">
      <div className="re-float re-float-a">
        <h3>Lead follow-up</h3>
        <ol>
          <li><span>1</span> A form comes in</li>
          <li><span>2</span> A next step goes out</li>
          <li><span>3</span> A person can take the call</li>
        </ol>
      </div>
      <div className="re-float re-float-b re-float-photo">
        <img src="images/people/meeting.webp" width="960" height="640" alt="People gathered around a table reviewing work on a tablet"/>
      </div>
      <a className="re-float re-float-c" href={site.url} target="_blank" rel="noopener">
        <img src={site.shot} alt={`${site.brand} live website`}/>
        <span>{site.brand}</span>
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="re-hero">
      <div className="re-hero-lines" aria-hidden="true">
        <svg viewBox="0 0 1200 420" preserveAspectRatio="none">
          <path className="re-line" d="M0 90 C 220 90, 300 170, 520 150 S 860 40, 1200 100"/>
          <path className="re-line re-line-2" d="M0 240 C 260 210, 400 300, 680 260 S 980 180, 1200 240"/>
        </svg>
      </div>
      <div className="re-hero-inner">
        <div>
          <p className="re-chips"><span>Est. 2014</span><span>Rated 5.0 on Google</span></p>
          <h1 className="re-hero-title">
            AI and business solutions that <span className="re-hit">grow</span> your company.
          </h1>
          <p className="re-hero-sub">AI automation, growth strategy, and fractional CMO/CTO leadership for South Florida businesses, plus the websites to back it up. Est. 2014.</p>
          <div className="re-hero-ctas">
            <a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a>
            <a href="/work" className="btn btn-ink">See Our Work</a>
          </div>
          <a href="tel:+17542334037" className="re-hero-phone">754-233-4037</a>
        </div>
        <HeroFloats/>
      </div>
    </section>
  );
}

function Marquee() {
  const names = ["Set up. Fix. Improve. Move.", "AI Consulting & Automations", "Fractional CMO/CTO", "Marketing & Growth Strategy", "Web Design & Development", "Email Marketing", "South Florida"];
  const line = (suffix) => names.map((n) => <span key={n + suffix}>{n}</span>);
  return (
    <div className="re-marquee" aria-hidden="true">
      <div className="re-marquee-track">{line("a")}{line("b")}</div>
    </div>
  );
}

function SelectWork() {
  return (
    <section className="re-select" id="work">
      <div className="re-select-head">
        <div className="re-select-k">Selected work</div>
        <a href="/work" className="re-select-all">View the portfolio →</a>
      </div>
      <div className="re-rail" tabIndex={0} aria-label="Selected work, scroll sideways">
        {CASE_STUDIES.map((cs, i) => <WorkCard key={cs.slug} cs={cs} index={i}/>)}
      </div>
      <p className="re-next"><a href="/work">See the full portfolio</a></p>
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
    </section>
  );
}

function LineIcon({ children }) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function DoCard({ p, n }) {
  return (
    <a href={p.href} className="re-do-col" data-reveal>
      <span className="re-do-n">{n}</span>
      <span className="re-do-ico" aria-hidden="true">{p.icon}</span>
      <h3>{p.t}</h3>
      <p>{p.d}</p>
      <span className="re-flow" aria-hidden="true"></span>
      <span className="re-do-more">Learn more</span>
    </a>
  );
}

function Pillars() {
  const pillars = [
    { href: "/ai-services", t: "AI Consulting & Automations", d: "Set up, fix, improve, or move the assistant you already use. ChatGPT, Claude, Gemini, Grok, or Copilot, on your accounts.", icon: <LineIcon><circle cx="8" cy="16" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="24" cy="16" r="2"/><circle cx="16" cy="24" r="2"/><path d="M10 16h4M16 10v4M20 16h-4M16 20v-4"/></LineIcon> },
    { href: "/consulting", t: "Fractional CMO/CTO", d: "Part-time marketing and technical leadership. Strategy, search, ads oversight, the stack, vendors, and a roadmap.", icon: <LineIcon><circle cx="12" cy="11" r="3"/><circle cx="21" cy="12" r="2.3"/><path d="M6 25c.9-3.4 3-5.2 6-5.2s5.1 1.8 6 5.2M18.5 25c.5-2.2 1.8-3.4 3.8-3.4 1.5 0 2.6.6 3.3 2"/></LineIcon> },
    { href: "/service?s=marketing", t: "Marketing & Growth Strategy", d: "Local SEO, search, and paid ads oversight when that is the right spend. The pages and the follow-up that match the offer.", icon: <LineIcon><circle cx="14" cy="14" r="6"/><path d="M18.5 18.5L25 25M14 11v3M14 17h.01"/></LineIcon> },
    { href: "/web-design", t: "Web Design & Development", d: "WordPress and custom sites from the Lauderhill studio, since 2014. Designed, built, then looked after.", icon: <LineIcon><rect x="5" y="6" width="22" height="15" rx="1"/><path d="M12 26h8M16 21v5M11 13l2.5 2.5L11 18M17 16h5"/></LineIcon> },
    { href: "/email-marketing", t: "Email Marketing", d: "Campaign strategy, list building, newsletters, and simple automated sequences. Setup so mail can land, and a report of opens and clicks.", icon: <LineIcon><rect x="5" y="8" width="22" height="16" rx="1"/><path d="M5 9l11 8 11-8"/></LineIcon> },
  ];
  return (
    <section className="re-band" id="consulting" aria-labelledby="pillars-title">
      <div className="re-band-head">
        <div>
          <p className="re-band-k">What we do</p>
          <h2 id="pillars-title" className="re-band-title">Five ways to hire the studio.</h2>
          <p className="re-band-lede">Consulting is Roy Bachar — Director of Marketing and Web at a business lending company, and the person who has run this practice since 2014. <a href="/consulting">Read the consulting page</a>.</p>
        </div>
        <a href="/services" className="re-band-more">All services</a>
      </div>
      <div className="re-do-split">
        <figure className="re-people-fig">
          <img src="images/people/laptop-review.webp" width="1100" height="734" alt="Two colleagues reviewing work on a laptop" loading="lazy"/>
          <figcaption>Stock photograph. Not the studio and not a client.</figcaption>
        </figure>
        <div className="re-do-lead">
          {pillars.slice(0, 2).map((p, i) => <DoCard key={p.t} p={p} n={String(i + 1).padStart(2, "0")}/>)}
        </div>
      </div>
      <div className="re-do re-do-rest">
        {pillars.slice(2).map((p, i) => <DoCard key={p.t} p={p} n={String(i + 3).padStart(2, "0")}/>)}
      </div>
      <p className="re-next"><a href="/contact?interest=consultation">Schedule a consultation</a></p>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "A conversation", d: "Call 754-233-4037 or use the contact page. The first conversation is free." },
    { n: "02", t: "A clear scope", d: "We say whether it is a fit, and what the work actually is. The quote is custom. We do not publish a price." },
    { n: "03", t: "The work", d: "Design and build, or the marketing, email, technical, or AI seat. Roy stays in it. When a project needs extra hands, we say so." },
    { n: "04", t: "After it ships", d: "We stay reachable. The site, the vendors, and the next decision still have a person on the line." },
  ];
  return (
    <section className="re-band re-process" id="process" aria-labelledby="process-title">
      <p className="re-band-k">How we work</p>
      <h2 id="process-title" className="re-band-title">Four steps. No theater.</h2>
      <div className="re-proc-track" aria-hidden="true"><span></span></div>
      <ol className="re-steps">
        {steps.map(s => (
          <li key={s.n}>
            <span>{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
      <p className="re-next"><a href="/contact?interest=consultation">Book the first conversation</a></p>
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
            <li><a href="/ai-services">AI services: set up, fix, improve, move</a></li>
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
      description: "AI automation, growth strategy, and fractional leadership for South Florida businesses, plus the websites to back it up. Est. 2014. Rated 5.0 on Google.",
      canonical: "/",
      keywords: "web design fort lauderdale, wordpress fort lauderdale, royal eagle",
      breadcrumbs: [{ name: "Home" }],
      faq: AI_FAQS,
    });
  }, []);
  return (
    <PageShell active="home">
      <Hero/>
      <Marquee/>
      <SelectWork/>
      <Credibility/>
      <AiServices/>
      <Pillars/>
      <Process/>
      <Studio/>
      <SEOBlock/>
      <CTA
        sub="Tell us what you need. The first conversation is free. Rated 5.0 on Google."
        photo={{ src: "images/people/workshop.webp", alt: "A facilitator pointing at notes during a working session", w: 1280, h: 854 }}
      />
    </PageShell>
  );
}

mountPage(<HomePage/>);
