function SiteMarquee({ reverse }) {
  const tiles = [...CASE_STUDIES, ...CASE_STUDIES].map((cs, i) => (
    <a key={cs.slug + (reverse ? "r" : "f") + i} className="v5-device" href={cs.url} target="_blank" rel="noopener" tabIndex={-1}>
      <img src={cs.shot} alt="" width="640" height="400" loading="lazy"/>
      <span>{cs.brand}</span>
    </a>
  ));
  return (
    <div className={reverse ? "v5-track v5-track-rev" : "v5-track"} aria-hidden="true">
      {tiles}
    </div>
  );
}

function Hero() {
  return (
    <section className="v5-hero">
      <div className="v5-marquee">
        <SiteMarquee/>
        <SiteMarquee reverse/>
      </div>
      <div className="v5-veil" aria-hidden="true"></div>
      <div className="v5-copy">
        <p className="v5-kicker">Royal Eagle Web · South Florida</p>
        <h1>AI that actually works for your business.</h1>
        <p className="v5-sub">Just getting started or stuck? We figure out what’s right for you, then set up the automations that solve real problems.</p>
        <div className="re-hero-ctas">
          <a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a>
          <a href="/work" className="btn btn-ink">See Our Work</a>
        </div>
        <ul className="re-trust">
          <li><span className="re-stars" aria-hidden="true">★★★★★</span> Rated 5.0 on Google</li>
          <li>Est. 2014</li>
          <li><a href="tel:+17542334037">754-233-4037</a></li>
        </ul>
      </div>
    </section>
  );
}

function WhereNow() {
  const tiles = [
    { href: "/ai-services", t: "Getting started with AI", d: "You have not set an assistant up yet, and you want a straight answer on whether it belongs in the work." },
    { href: "/ai-services", t: "Stuck with AI", d: "It is set up, and it is not working. A connector that will not authorize, or an automation that half-runs." },
    { href: "/ai-automation-lauderhill", t: "Automation", d: "Save time on the repetitive steps you still do by hand." },
    { href: "/consulting", t: "Problem solving", d: "You want to know what is right for your business before anyone builds." },
  ];
  return (
    <section className="v5-where" aria-labelledby="where-title">
      <h2 id="where-title">Where are you with AI?</h2>
      <div className="v5-tiles">
        {tiles.map(tile => (
          <a key={tile.t} className="v5-tile" href={tile.href}>
            <strong>{tile.t}</strong>
            <p>{tile.d}</p>
            <span>Schedule a Consultation</span>
          </a>
        ))}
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
          <p className="re-studio-kicker">Royal Eagle Web</p>
          <h2 className="re-studio-title">A Fort Lauderdale practice, since 2014.</h2>
          <div className="re-studio-copy">
            <p>Royal Eagle Web builds thoughtful WordPress and custom websites. We work with South Florida businesses that want a site that holds up — and we stay in the work.</p>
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
    <section className="re-cred" aria-label="Facts and selected work">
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
    { href: "/web-design", t: "Web Design & Development", d: "WordPress and custom sites from our Lauderhill office, since 2014. Designed, built, then looked after.", icon: <LineIcon><rect x="5" y="6" width="22" height="15" rx="1"/><path d="M12 26h8M16 21v5M11 13l2.5 2.5L11 18M17 16h5"/></LineIcon> },
    { href: "/email-marketing", t: "Email Marketing", d: "Campaign strategy, list building, newsletters, and simple automated sequences. Setup so mail can land, and a report of opens and clicks.", icon: <LineIcon><rect x="5" y="8" width="22" height="16" rx="1"/><path d="M5 9l11 8 11-8"/></LineIcon> },
  ];
  return (
    <section className="re-band v5-services" id="consulting" aria-labelledby="pillars-title">
      <div className="re-band-head">
        <div>
          <p className="re-band-k">What we do</p>
          <h2 id="pillars-title" className="re-band-title">Five ways to hire us.</h2>
          <p className="re-band-lede">Consulting is Roy Bachar — Director of Marketing and Web at a business lending company, and the person who has run this practice since 2014. <a href="/consulting">Read the consulting page</a>.</p>
        </div>
        <a href="/services" className="re-band-more">All services</a>
      </div>
      <div className="re-bento">
        <DoCard p={pillars[0]} n="01"/>
        <figure className="re-bento-photo">
          <img src="images/people/laptop-review.webp" width="1100" height="734" alt="Two colleagues reviewing work on a laptop" loading="lazy"/>
          <figcaption>Stock photograph. Not us and not a client.</figcaption>
        </figure>
        {pillars.slice(1).map((p, i) => <DoCard key={p.t} p={p} n={String(i + 2).padStart(2, "0")}/>)}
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
            Royal Eagle is a <strong>web design and web development practice</strong> based at 4440 Inverrary Blvd in Lauderhill, FL. Since 2014 we have built <strong>custom websites, WordPress sites, and marketing</strong> for South Florida businesses. Rated 5.0 on Google.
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
      <WhereNow/>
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
