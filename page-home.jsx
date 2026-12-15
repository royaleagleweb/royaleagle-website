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
  React.useEffect(() => {
    const hero = document.querySelector(".v5-hero");
    const glow = hero && hero.querySelector(".v6-glow");
    if (!hero || !glow) return;
    if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      glow.style.transform = `translate(${e.clientX - r.left - 140}px, ${e.clientY - r.top - 140}px)`;
    };
    hero.addEventListener("mousemove", move);
    return () => hero.removeEventListener("mousemove", move);
  }, []);
  return (
    <section className="v5-hero">
      <div className="v5-marquee">
        <SiteMarquee/>
        <SiteMarquee reverse/>
      </div>
      <div className="v5-veil" aria-hidden="true"></div>
      <div className="v6-glow" aria-hidden="true"></div>
      <div className="v5-copy">
        <p className="v5-kicker">Royal Eagle Web · South Florida</p>
        <h1>AI that actually works for your business.</h1>
        <p className="v5-sub">Just getting started or stuck? We figure out what’s right for you, then set up the automations that solve real problems.</p>
        <div className="re-hero-ctas">
          <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="hero">Schedule a Consultation</a>
          <a href="/work" className="btn btn-ink" data-cta="see-work">See Our Work</a>
        </div>
        <ul className="re-trust">
          <li><span className="re-stars" aria-hidden="true">★★★★★</span> Rated 5.0 on Google</li>
          <li>Est. 2014</li>
          <li><a href="tel:+17542334037" data-cta="call">Call</a> · <a href="sms:+17542334037" data-cta="text">Text</a> 754-233-4037</li>
        </ul>
      </div>
    </section>
  );
}

const QUIZ_WHERE = [
  { id: "start", label: "Getting started" },
  { id: "stuck", label: "Stuck with AI" },
  { id: "auto", label: "Automation" },
  { id: "unsure", label: "Not sure what’s right" },
];
const QUIZ_GOAL = [
  { id: "leads", label: "More leads" },
  { id: "time", label: "Save time" },
  { id: "fix", label: "Fix what’s broken" },
  { id: "unsure", label: "Not sure" },
];
const QUIZ_START = {
  "start|leads": "A first assistant on an account you already use, pointed at the form and the follow-up.",
  "start|time": "One repetitive task named, then a simple workflow on the assistant you already pay for.",
  "start|fix": "Nothing is running yet, so we get one path working before we talk about repairs.",
  "start|unsure": "A short conversation about whether AI belongs in the work at all.",
  "stuck|leads": "The follow-up that half-runs, so a next step can go out after a form.",
  "stuck|time": "The scheduled task that stopped, put back on the repetitive step.",
  "stuck|fix": "The connector or task that is failing. We get that one thing running.",
  "stuck|unsure": "A look at what is already set up, then a plain yes or no on what to fix.",
  "auto|leads": "A follow-up after a form or a missed call, so a person can take the conversation.",
  "auto|time": "The steps you still do by hand, turned into a workflow you can see run.",
  "auto|fix": "The automation that half-runs, repaired, with notes on what it does.",
  "auto|unsure": "Which tasks are worth automating, and which should stay with a person.",
  "unsure|leads": "How leads come in now, and whether an assistant, a page, or a follow-up is the first move.",
  "unsure|time": "The repetitive work, and what is actually worth automating.",
  "unsure|fix": "What is already broken, and whether to repair it or start simpler.",
  "unsure|unsure": "The business first. We say what to do, and what to leave alone.",
};

function quizNote(whereId, goalId) {
  const where = QUIZ_WHERE.find(w => w.id === whereId);
  const goal = QUIZ_GOAL.find(g => g.id === goalId);
  return `Where I am: ${where ? where.label : whereId}. Biggest goal: ${goal ? goal.label : goalId}.`;
}

function WhereNow() {
  React.useEffect(() => {
    const root = document.getElementById("where");
    if (!root) return;
    const onChange = () => {
      const w = root.querySelector('input[name="where"]:checked');
      const g = root.querySelector('input[name="goal"]:checked');
      if (w && !root.dataset.started) {
        root.dataset.started = "1";
        if (typeof trackEvent === "function") trackEvent("quiz_start", { where: w.value });
      }
      if (w && g) {
        const message = quizNote(w.value, g.value);
        const detail = { where: w.value, goal: g.value, message };
        try { localStorage.setItem("re-quiz", JSON.stringify(detail)); } catch (e) {}
        window.dispatchEvent(new CustomEvent("re-quiz", { detail }));
        if (root.dataset.done !== `${w.value}|${g.value}`) {
          root.dataset.done = `${w.value}|${g.value}`;
          if (typeof trackEvent === "function") trackEvent("quiz_complete", { where: w.value, goal: g.value });
        }
      }
    };
    root.addEventListener("change", onChange);
    return () => root.removeEventListener("change", onChange);
  }, []);
  return (
    <section className="v6-quiz" id="where" aria-labelledby="where-title">
      <h2 id="where-title">Where are you with AI?</h2>
      <p className="v6-quiz-lead">Two questions. Then a starting point, not a pitch.</p>
      {QUIZ_WHERE.map((item, i) => (
        <input key={item.id} className="v6-radio" type="radio" name="where" id={"where-" + item.id} value={item.id} defaultChecked={i === 0}/>
      ))}
      {QUIZ_GOAL.map(item => (
        <input key={item.id} className="v6-radio" type="radio" name="goal" id={"goal-" + item.id} value={item.id}/>
      ))}
      <fieldset className="v6-step">
        <legend>1. Where are you?</legend>
        <div className="v6-pills" role="radiogroup" aria-label="Where are you with AI?">
          {QUIZ_WHERE.map(item => (
            <label key={item.id} htmlFor={"where-" + item.id}>{item.label}</label>
          ))}
        </div>
      </fieldset>
      <fieldset className="v6-step">
        <legend>2. Biggest goal?</legend>
        <div className="v6-pills" role="radiogroup" aria-label="Biggest goal">
          {QUIZ_GOAL.map(item => (
            <label key={item.id} htmlFor={"goal-" + item.id}>{item.label}</label>
          ))}
        </div>
      </fieldset>
      <div className="v6-results">
        {QUIZ_WHERE.map(w => QUIZ_GOAL.map(g => {
          const key = w.id + "|" + g.id;
          const message = quizNote(w.id, g.id);
          const href = "/contact?interest=consultation&where=" + encodeURIComponent(w.id) + "&goal=" + encodeURIComponent(g.id) + "&message=" + encodeURIComponent(message);
          return (
            <article key={key} className={"v6-result w-" + w.id + " g-" + g.id}>
              <p className="v6-sounds">Sounds like you</p>
              <h3>Here’s where we’d start</h3>
              <p>{QUIZ_START[key]}</p>
              <a className="btn btn-gold" data-cta="quiz-book" href={href}>Book my free consultation</a>
              <p className="v6-soft">Talk it through with Roy, no pressure.</p>
            </article>
          );
        }))}
      </div>
    </section>
  );
}

function readQuizPrefill() {
  let where = "";
  let message = "";
  try {
    const q = new URLSearchParams(window.location.search);
    const stored = JSON.parse(localStorage.getItem("re-quiz") || "null");
    where = q.get("where") || (stored && stored.where) || "";
    message = q.get("message") || (stored && stored.message) || "";
  } catch (e) {}
  return { where, message };
}

function HomeConsult() {
  const [fields, setFields] = React.useState({ name: "", email: "", phone: "", where: "", message: "" });
  const noteTouched = React.useRef(false);
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    const apply = (detail) => {
      if (!detail) return;
      setFields(prev => ({
        ...prev,
        where: detail.where || prev.where,
        message: noteTouched.current ? prev.message : (detail.message || prev.message),
      }));
    };
    apply(readQuizPrefill());
    const onQuiz = (e) => apply(e.detail);
    window.addEventListener("re-quiz", onQuiz);
    return () => window.removeEventListener("re-quiz", onQuiz);
  }, []);
  function validate(next = fields) {
    const e = {};
    if (next.name.trim().length < 2) e.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = "Use an email we can reply to.";
    const digits = next.phone.replace(/\D/g, "");
    if (digits && digits.length < 7) e.phone = "That number looks short, or leave it blank.";
    if (!next.where) e.where = "Pick where you are with AI.";
    return e;
  }
  function blur(key) {
    const next = validate();
    setErrors(prev => ({ ...prev, [key]: next[key] || "" }));
  }
  async function onSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true); setError("");
    try {
      const res = await fetch("https://formsubmit.co/ajax/roy@royaleagleweb.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `Consultation from ${fields.name} — Royal Eagle`, ...fields }),
      });
      const result = await res.json();
      setSending(false);
      if (result.success) {
        setSent(true);
        if (typeof trackEvent === "function") trackEvent("form_submit", { form: "home-consult", where: fields.where });
      } else setError("Something went wrong. Call or text 754-233-4037.");
    } catch (err) {
      setSending(false);
      setError("Something went wrong. Call or text 754-233-4037.");
    }
  }
  return (
    <section className="v6-talk" id="talk" aria-labelledby="talk-title">
      <div>
        <p className="re-band-k">Talk to us</p>
        <h2 id="talk-title">Talk it through with Roy, no pressure.</h2>
        <p>The first conversation is free. Call, text, or leave three lines.</p>
        <p className="v6-phones">
          <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
          <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
        </p>
      </div>
      {sent ? (
        <div className="v6-success"><h3>Message received.</h3><p>We’ll reply within one business day. You can also call or text 754-233-4037.</p></div>
      ) : (
        <form id="home-consult" className="v6-form" onSubmit={onSubmit} noValidate>
          <label htmlFor="hc-name">Name<input id="hc-name" name="name" autoComplete="name" required aria-invalid={errors.name ? "true" : "false"} value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })} onBlur={() => blur("name")}/></label>
          {errors.name ? <span className="field-error">{errors.name}</span> : null}
          <label htmlFor="hc-email">Email<input id="hc-email" name="email" type="email" autoComplete="email" required aria-invalid={errors.email ? "true" : "false"} value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })} onBlur={() => blur("email")}/></label>
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
          <label htmlFor="hc-phone">Phone, optional<input id="hc-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={errors.phone ? "true" : "false"} value={fields.phone} onChange={e => setFields({ ...fields, phone: e.target.value })} onBlur={() => blur("phone")}/></label>
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
          <label htmlFor="hc-where">Where are you with AI?
            <select id="hc-where" name="where" required aria-invalid={errors.where ? "true" : "false"} value={fields.where} onChange={e => setFields({ ...fields, where: e.target.value })} onBlur={() => blur("where")}>
              <option value="">Pick one</option>
              {QUIZ_WHERE.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          {errors.where ? <span className="field-error">{errors.where}</span> : null}
          <label htmlFor="hc-message">Short note
            <textarea id="hc-message" name="message" rows="3" value={fields.message} onChange={e => { noteTouched.current = true; setFields({ ...fields, message: e.target.value }); }}></textarea>
          </label>
          {error ? <p className="field-error">{error}</p> : null}
          <button className="btn btn-gold" type="submit" data-cta="home-form" disabled={sending}>{sending ? "Sending…" : "Book my free consultation"}</button>
        </form>
      )}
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
        <div className="re-select-k">Work we’ve done</div>
        <a href="/work" className="re-select-all">View the portfolio →</a>
      </div>
      <div className="re-rail" tabIndex={0} aria-label="Selected work, scroll sideways">
        {CASE_STUDIES.map((cs, i) => <WorkCard key={cs.slug} cs={cs} index={i}/>)}
      </div>
      <p className="re-next"><a className="btn btn-gold" data-cta="see-help" href="/contact?interest=consultation">See how we’d help</a></p>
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
            <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="see-help">See how we’d help</a>
            <a href="tel:+17542334037" className="btn btn-ghost" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" className="btn btn-ghost" data-cta="text">Text 754-233-4037</a>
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
      <p className="re-next"><a className="btn btn-gold" data-cta="find-fit" href="/#where">Find out what’s right for me</a></p>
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
          <p className="re-band-k">How we help</p>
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
      <p className="re-next"><a className="btn btn-gold" data-cta="find-fit" href="/#where">Find out what’s right for me</a></p>
    </section>
  );
}

function Process() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.classList.add("is-drawn");
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const steps = [
    { n: "01", t: "Talk", d: "Call, text, or use the form. The first conversation is free." },
    { n: "02", t: "We map what’s right", d: "We say whether it is a fit, and what the work actually is. The quote is custom. We do not publish a price." },
    { n: "03", t: "We set it up and stay with you", d: "Roy stays in it. After it ships, the site, the vendors, and the next decision still have a person on the line." },
  ];
  return (
    <section className="re-band re-process v6-path" id="process" aria-labelledby="process-title" ref={ref}>
      <p className="re-band-k">How it works</p>
      <h2 id="process-title" className="re-band-title">Talk. Map. Set it up.</h2>
      <div className="v6-line" aria-hidden="true"><span></span></div>
      <ol className="v6-steps">
        {steps.map(s => (
          <li key={s.n} data-reveal>
            <span>{s.n}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
      <p className="re-next"><a className="btn btn-gold" data-cta="automate" href="/ai-automation-lauderhill">Automate my busywork</a> <a className="btn btn-ghost" data-cta="fix-ai" href="/ai-services">Fix my AI setup</a></p>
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
          <p className="re-next"><a className="btn btn-gold" data-cta="see-help" href="#talk">See how we’d help</a></p>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Web Design in Fort Lauderdale, FL | Royal Eagle Web Design & Marketing",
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
      <HomeConsult/>
      <CTA
        sub="Tell us what you need. The first conversation is free. Rated 5.0 on Google."
        photo={{ src: "images/people/workshop.webp", alt: "A facilitator pointing at notes during a working session", w: 1280, h: 854 }}
      />
    </PageShell>
  );
}

mountPage(<HomePage/>);
