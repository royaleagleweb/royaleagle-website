const SLIDES = [
  { id: "hero", nav: "" },
  { id: "problems", nav: "" },
  { id: "work", nav: "work" },
  { id: "where", nav: "quiz" },
  { id: "services", nav: "services" },
  { id: "talk", nav: "contact" },
];
const MODES = ["ribbon", "nebula", "depth", "nebula", "helix", "aurora"];

const PAINS = [
  { say: "Missed leads and slow replies.", fix: "We'll connect the form or the missed call to an automated reply and a booking step, so nobody waits." },
  { say: "I'm drowning in emails, quotes, and repeat admin.", fix: "We'll plug Grok, Claude, or ChatGPT into your inbox and docs, with a custom automation that drafts replies and sorts requests." },
  { say: "I tried AI chat. Nothing stuck.", fix: "We'll stop the copy-paste in a chat tab and build a custom plugin around how your team actually works." },
  { say: "Marketing and the website aren't bringing business in.", fix: "We'll fix the path from visitor to booked consultation, and add the follow-up and email steps that keep it moving." },
];

const QUIZ_WHERE = [
  { id: "start", label: "Getting started" },
  { id: "stuck", label: "Stuck with AI" },
  { id: "auto", label: "Automation" },
  { id: "unsure", label: "Not sure what's right" },
];
const QUIZ_GOAL = [
  { id: "leads", label: "More leads" },
  { id: "time", label: "Save time" },
  { id: "fix", label: "Fix what's broken" },
  { id: "unsure", label: "Not sure" },
];
const QUIZ_PLAN = {
  "start|leads": "Connect the form you already use to an automated reply, then a booked consultation.",
  "start|time": "Pick one job you still do by hand, and put Grok, Claude, or ChatGPT on it with a simple automation.",
  "start|fix": "Nothing is wired in yet, so we start with one custom plugin or workflow before we talk about repairs.",
  "start|unsure": "We'll look at the bottleneck first, then say whether an automation or a plugin belongs.",
  "stuck|leads": "Find the follow-up that only half-runs, and connect Grok, Claude, or ChatGPT so the next step actually goes out.",
  "stuck|time": "Put the reminder, the quote, or the chase back on an automation tied to the assistant you already use.",
  "stuck|fix": "Repair the plugin or workflow that isn't working, and leave a plain note on what it does.",
  "stuck|unsure": "Look at what's already set up, and say yes or no on the automation or plugin to fix.",
  "auto|leads": "Start from a form or a missed call, draft the reply with Grok, Claude, or ChatGPT, and keep a person on the conversation.",
  "auto|time": "Turn one repeated job, like emails, quotes, or data entry, into a custom workflow you can see.",
  "auto|fix": "Repair the follow-up automation that half-runs.",
  "auto|unsure": "Name the tasks you repeat, and we'll say which ones are worth a plugin or an automation.",
  "unsure|leads": "See how leads come in now, then pick one first move: a reply automation, a plugin, or a follow-up.",
  "unsure|time": "Look at the emails, quotes, and booking you still do by hand, and wire the assistant into that job.",
  "unsure|fix": "We'll choose a repair or a simpler start. We won't do both at once.",
  "unsure|unsure": "We'll start with the business problem, then say what to automate and what to leave alone.",
};

function quizNote(whereId, goalId) {
  const where = QUIZ_WHERE.find(w => w.id === whereId);
  const goal = QUIZ_GOAL.find(g => g.id === goalId);
  return `Where I am: ${where ? where.label : whereId}. Biggest goal: ${goal ? goal.label : goalId}.`;
}

function hostOf(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function isDesktop() {
  return window.matchMedia("(min-width: 901px)").matches;
}

const MENU_LINKS = [
  { t: "AI Consulting", h: "/ai-services" },
  { t: "Fractional CMO/CTO", h: "/consulting" },
  { t: "Email Marketing", h: "/email-marketing" },
  { t: "Marketing & Growth", h: "/services" },
  { t: "Web Design", h: "/web-design" },
  { t: "Work", h: "/work" },
  { t: "About", h: "/about" },
  { t: "Contact", h: "/contact" },
];

function ShowcaseNav({ slide, onSlide, menuOpen, setMenuOpen }) {
  const active = SLIDES[slide] ? SLIDES[slide].nav : "";
  return (
    <>
      <header className="rx-top">
        <a href="/" className="rx-brand">Royal Eagle Web</a>
        <nav className="rx-links" aria-label="Homepage sections">
          <button type="button" className={active === "work" ? "is-on" : ""} onClick={() => onSlide(2)}>Work</button>
          <button type="button" className={active === "services" ? "is-on" : ""} onClick={() => onSlide(4)}>Services</button>
          <button type="button" className={active === "quiz" ? "is-on" : ""} onClick={() => onSlide(3)}>Quiz</button>
          <button type="button" className={active === "contact" ? "is-on" : ""} onClick={() => onSlide(5)}>Contact</button>
        </nav>
        <div className="rx-top-actions">
          <a href="#talk" className="rx-cta rx-cta-line" data-cta="header">Schedule a Consultation</a>
          <button type="button" className="rx-menu-btn" aria-expanded={menuOpen} aria-controls="rx-menu" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <div id="rx-menu" className={`rx-overlay${menuOpen ? " is-open" : ""}`} hidden={!menuOpen}>
        <nav aria-label="Site">
          {MENU_LINKS.map(l => <a key={l.h} href={l.h} onClick={() => setMenuOpen(false)}>{l.t}</a>)}
        </nav>
        <p><a href="#talk" className="rx-cta" data-cta="menu" onClick={() => setMenuOpen(false)}>Schedule a Consultation</a></p>
        <p className="rx-overlay-phone">
          <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
          <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
        </p>
      </div>
    </>
  );
}

function SlideMeter({ slide, onSlide }) {
  const n = String(slide + 1).padStart(2, "0");
  return (
    <div className="rx-meter">
      <button type="button" className="rx-count" onClick={() => onSlide(slide + 1)} aria-label={`Slide ${n} of 06. Go to the next slide.`}>
        {n} / 06
      </button>
      <div className="rx-meter-bar" aria-hidden="true">
        <span style={{ width: `${((slide + 1) / 6) * 100}%` }}></span>
      </div>
    </div>
  );
}

function HeroSlide() {
  return (
    <section className="rx-slide rx-hero" id="hero" aria-labelledby="hero-title">
      <div className="rx-copy">
        <p className="rx-eye">AI and business solutions</p>
        <h1 id="hero-title">Stop doing by hand what AI can run for you.</h1>
        <p className="rx-lead">We build automations, custom plugins, and workflows that bring Grok, Claude, and ChatGPT straight into your business. Focused on solving what slows you down, not just handing you a website.</p>
        <div className="rx-actions">
          <a href="#talk" className="rx-cta" data-cta="hero">Schedule a Consultation →</a>
          <a href="#work" className="rx-link" data-cta="explore-work">Explore work ↗</a>
        </div>
      </div>
    </section>
  );
}

function ProblemsSlide() {
  const [i, setI] = React.useState(0);
  const pain = PAINS[i];
  return (
    <section className="rx-slide rx-problems" id="problems" aria-labelledby="problems-title">
      <div className="rx-problem-left">
        <p className="rx-eye">Practical problems we solve</p>
        <h2 id="problems-title">The work that still sits on you.</h2>
        <div className="rx-pains" role="tablist" aria-label="Common problems">
          {PAINS.map((item, n) => (
            <button key={item.say} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.say}</button>
          ))}
        </div>
      </div>
      <div className="rx-problem-right" role="tabpanel">
        <p className="rx-eye">What we'd set up</p>
        <p className="rx-fix">{pain.fix}</p>
        <a href="#talk" className="rx-cta" data-cta="find-fit">Schedule a Consultation →</a>
      </div>
    </section>
  );
}

function WorkSlide() {
  const [i, setI] = React.useState(0);
  const cs = CASE_STUDIES[i];
  const prev = CASE_STUDIES[(i + CASE_STUDIES.length - 1) % CASE_STUDIES.length];
  return (
    <section className="rx-slide rx-work" id="work" aria-labelledby="work-title">
      <div className="rx-work-copy">
        <p className="rx-eye">Selected work</p>
        <h2 id="work-title">{cs.brand}</h2>
        <p className="rx-lead">{cs.summary}</p>
        <a href={cs.url} className="rx-cta" target="_blank" rel="noopener" data-cta="view-project">View project ↗</a>
      </div>
      <div className="rx-frames">
        <figure className="rx-frame is-back">
          <div className="rx-chrome"><span></span><em>{hostOf(prev.url)}</em></div>
          <img src={prev.shot} alt="" width="1200" height="750"/>
        </figure>
        <figure className="rx-frame is-front">
          <div className="rx-chrome"><span></span><em>{hostOf(cs.url)}</em></div>
          <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
        </figure>
      </div>
      <div className="rx-switch" role="tablist" aria-label="Client sites">
        {CASE_STUDIES.map((item, n) => (
          <button key={item.slug} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.brand}</button>
        ))}
      </div>
    </section>
  );
}

function QuizSlide({ onConsult }) {
  const [step, setStep] = React.useState(1);
  const [where, setWhere] = React.useState("");
  const [goal, setGoal] = React.useState("");
  const started = React.useRef(false);
  function pickWhere(id) {
    setWhere(id);
    setStep(2);
    if (!started.current) {
      started.current = true;
      if (typeof trackEvent === "function") trackEvent("quiz_start", { where: id });
    }
  }
  function pickGoal(id) {
    setGoal(id);
    const message = quizNote(where, id);
    const detail = { where, goal: id, message };
    try { localStorage.setItem("re-quiz", JSON.stringify(detail)); } catch (e) {}
    window.dispatchEvent(new CustomEvent("re-quiz", { detail }));
    if (typeof trackEvent === "function") trackEvent("quiz_complete", { where, goal: id });
    setStep(3);
  }
  const key = where && goal ? where + "|" + goal : "";
  return (
    <section className="rx-slide rx-quiz" id="where" aria-labelledby="where-title">
      <div className="rx-quiz-copy">
        <p className="rx-eye">Consultation quiz</p>
        <h2 id="where-title">What's right for your business?</h2>
        <p className="rx-step">{step === 3 ? "A starting point" : step + " of 2"}</p>
        {step === 1 && (
          <div>
            <p className="rx-q">Where is the work stuck?</p>
            <div className="rx-choices">
              {QUIZ_WHERE.map(item => <button key={item.id} type="button" onClick={() => pickWhere(item.id)}>{item.label}</button>)}
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <p className="rx-q">What should get easier first?</p>
            <div className="rx-choices">
              {QUIZ_GOAL.map(item => <button key={item.id} type="button" onClick={() => pickGoal(item.id)}>{item.label}</button>)}
            </div>
            <button type="button" className="rx-link" onClick={() => setStep(1)}>Back</button>
          </div>
        )}
        {step === 3 && key && (
          <div className="rx-result">
            <p>{QUIZ_PLAN[key]}</p>
            <a href="#talk" className="rx-cta" data-cta="quiz-book" onClick={onConsult}>Schedule a Consultation →</a>
            <button type="button" className="rx-link" onClick={() => { setGoal(""); setStep(1); }}>Start over</button>
          </div>
        )}
      </div>
    </section>
  );
}

const AI_SERVICES = [
  { t: "Automations, Custom Plugins & Workflows", h: "/ai-services" },
  { t: "Grok, Claude & ChatGPT Business Integration", h: "/ai-services" },
  { t: "Fractional CMO & CTO", h: "/consulting" },
  { t: "Email Marketing Systems", h: "/email-marketing" },
  { t: "Marketing & Growth", h: "/services" },
];
const WEB_SERVICES = [
  { t: "Custom Websites & Redesigns", h: "/web-design" },
  { t: "SEO & Answer-Engine Optimization", h: "/web-design" },
  { t: "Lead Capture & Follow-Up", h: "/ai-services" },
  { t: "Ongoing Support & Strategy", h: "/consulting" },
];

function ServicesSlide() {
  return (
    <section className="rx-slide rx-services" id="services" aria-labelledby="services-title">
      <div className="rx-svc-intro">
        <p className="rx-eye">Services</p>
        <h2 id="services-title">Everything under one roof.</h2>
        <p className="rx-lead">We start with the bottleneck in your day, then wire in the automation, plugin, or follow-up that actually clears it.</p>
        <a href="#talk" className="rx-cta" data-cta="services">Schedule a Consultation ↗</a>
      </div>
      <div className="rx-svc-groups">
        <div className="rx-svc-group">
          <p className="rx-eye">AI &amp; growth</p>
          {AI_SERVICES.map(s => <a key={s.t} href={s.h}>{s.t} <span>↗</span></a>)}
        </div>
        <div className="rx-svc-group">
          <p className="rx-eye">Web &amp; foundations</p>
          {WEB_SERVICES.map(s => <a key={s.t} href={s.h}>{s.t} <span>↗</span></a>)}
        </div>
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

function ContactSlide() {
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
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim());
    const digits = next.phone.replace(/\D/g, "");
    if (!emailOk && digits.length < 7) e.email = "Add an email or a phone number we can reply to.";
    if (next.email.trim() && !emailOk) e.email = "Use an email we can reply to.";
    if (digits && digits.length < 7) e.phone = "That number looks short.";
    if (!next.message.trim()) e.message = "Tell us what you need help with.";
    return e;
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
    <section className="rx-slide rx-contact" id="talk" aria-labelledby="talk-title">
      <div className="rx-contact-copy">
        <p className="rx-eye">Get in touch</p>
        <h2 id="talk-title">Let's talk.</h2>
        <p className="rx-lead">Free first conversation. Lauderhill, FL · Est. 2014 · Rated 5.0 on Google.</p>
        <p className="rx-facts">4440 Inverrary Blvd, Lauderhill, FL 33319</p>
        <div className="rx-actions">
          <a href="tel:+17542334037" className="rx-cta" data-cta="call">Call 754-233-4037</a>
          <a href="sms:+17542334037" className="rx-link" data-cta="text">Text 754-233-4037</a>
        </div>
      </div>
      <div className="rx-form-card">
        {sent ? (
          <p role="status">Message received. We'll reply within one business day.</p>
        ) : (
          <form id="home-consult" className="rx-form" onSubmit={onSubmit} noValidate aria-labelledby="talk-title">
            <label htmlFor="hc-name">Name<input id="hc-name" name="name" autoComplete="name" required value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })}/></label>
            {errors.name ? <span className="rx-err" role="alert">{errors.name}</span> : null}
            <label htmlFor="hc-email">Email<input id="hc-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })}/></label>
            {errors.email ? <span className="rx-err" role="alert">{errors.email}</span> : null}
            <label htmlFor="hc-phone">Phone<input id="hc-phone" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={e => setFields({ ...fields, phone: e.target.value })}/></label>
            {errors.phone ? <span className="rx-err" role="alert">{errors.phone}</span> : null}
            <label htmlFor="hc-message">What you need help with
              <textarea id="hc-message" name="message" rows="3" value={fields.message} onChange={e => { noteTouched.current = true; setFields({ ...fields, message: e.target.value }); }}></textarea>
            </label>
            {errors.message ? <span className="rx-err" role="alert">{errors.message}</span> : null}
            {error ? <p className="rx-err" role="alert">{error}</p> : null}
            <button className="rx-cta" type="submit" data-cta="home-form" disabled={sending}>{sending ? "Sending…" : "Schedule a Consultation →"}</button>
          </form>
        )}
      </div>
    </section>
  );
}

function ShowcaseFooter() {
  return (
    <footer className="rx-foot">
      <p>Royal Eagle Web, since 2014. Rated 5.0 on Google.</p>
      <nav aria-label="Footer">
        <a href="/ai-services">AI Consulting</a>
        <a href="/consulting">Fractional CMO/CTO</a>
        <a href="/email-marketing">Email Marketing</a>
        <a href="/web-design">Web Design</a>
        <a href="/work">Work</a>
        <a href="/about">About</a>
        <a href="/faq">FAQ</a>
        <a href="/contact?interest=consultation" data-cta="footer">Schedule a Consultation</a>
      </nav>
      <p><a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener">4440 Inverrary Blvd, Lauderhill, FL 33319</a> · <a href="tel:+17542334037">754-233-4037</a></p>
    </footer>
  );
}

function HomePage() {
  const [slide, setSlide] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const lock = React.useRef(false);
  const slideRef = React.useRef(0);
  slideRef.current = slide;

  const go = React.useCallback((n) => {
    const next = Math.max(0, Math.min(5, n));
    setSlide(next);
    const id = SLIDES[next].id;
    if (!isDesktop()) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }, []);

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

  React.useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest && e.target.closest("[data-cta]");
      if (el) trackEvent("cta_click", { cta: el.getAttribute("data-cta") });
      const a = e.target.closest && e.target.closest("a[href^='#']");
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const idx = SLIDES.findIndex(s => s.id === id);
      if (idx >= 0) {
        e.preventDefault();
        go(idx);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go]);

  React.useEffect(() => {
    document.body.classList.add("rx-home");
    const hash = (location.hash || "").replace("#", "");
    const idx = SLIDES.findIndex(s => s.id === hash);
    if (idx > 0) go(idx);
    return () => document.body.classList.remove("rx-home");
  }, [go]);

  React.useEffect(() => {
    const sync = () => document.body.classList.toggle("rx-lock", isDesktop() && !menuOpen);
    sync();
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      document.body.classList.remove("rx-lock");
    };
  }, [menuOpen]);

  React.useEffect(() => {
    const onWheel = (e) => {
      if (!isDesktop() || menuOpen) return;
      if (e.target.closest && e.target.closest("textarea, input, select")) return;
      e.preventDefault();
      if (lock.current) return;
      if (Math.abs(e.deltaY) < 18) return;
      lock.current = true;
      go(slideRef.current + (e.deltaY > 0 ? 1 : -1));
      window.setTimeout(() => { lock.current = false; }, 720);
    };
    const onKey = (e) => {
      if (menuOpen) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT")) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); go(slideRef.current + 1); }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); go(slideRef.current - 1); }
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [go, menuOpen]);

  React.useEffect(() => {
    if (isDesktop()) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const idx = SLIDES.findIndex(s => s.id === entry.target.id);
        if (idx >= 0) setSlide(idx);
      });
    }, { threshold: 0.55 });
    SLIDES.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="rx-root" data-slide={slide}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ShowcaseCanvas mode={MODES[slide]}/>
      <ShowcaseNav slide={slide} onSlide={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      <main id="main" className="rx-stage">
        <div className={`rx-panel${slide === 0 ? " is-on" : ""}`}><HeroSlide/></div>
        <div className={`rx-panel${slide === 1 ? " is-on" : ""}`}><ProblemsSlide/></div>
        <div className={`rx-panel${slide === 2 ? " is-on" : ""}`}><WorkSlide/></div>
        <div className={`rx-panel${slide === 3 ? " is-on" : ""}`}><QuizSlide onConsult={() => go(5)}/></div>
        <div className={`rx-panel${slide === 4 ? " is-on" : ""}`}><ServicesSlide/></div>
        <div className={`rx-panel${slide === 5 ? " is-on" : ""}`}><ContactSlide/></div>
      </main>
      <SlideMeter slide={slide} onSlide={go}/>
      <ShowcaseFooter/>
    </div>
  );
}

mountPage(<HomePage/>);
