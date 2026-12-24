const SLIDES = [
  { id: "hero", nav: "" },
  { id: "problems", nav: "" },
  { id: "work", nav: "work" },
  { id: "where", nav: "quiz" },
  { id: "services", nav: "services" },
  { id: "talk", nav: "contact" },
];
const MODES = ["wing", "field", "stream", "field", "orb", "globe"];

const PAINS = [
  { say: "Missed leads and slow replies.", fix: "We'll tie the form or the missed call to a reply, so nobody sits there unanswered." },
  { say: "I'm drowning in emails and invoices.", fix: "We'll pick one job you repeat, like chasing invoices or copying the same details, and set it to run." },
  { say: "Marketing isn't bringing people in.", fix: "We'll look at how customers find you, then the page or the follow-up that matches what you sell." },
  { say: "I tried ChatGPT. Nothing stuck.", fix: "We'll look at what you already tried and either fix it or start with one simple job." },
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
  "start|leads": "Start with the form you already use, and send a follow-up after it.",
  "start|time": "Name one task you still do by hand, and put that on an assistant you already have.",
  "start|fix": "Nothing's running yet, so we get one thing working before we talk about repairs.",
  "start|unsure": "We'll talk about the work first, and say if an assistant belongs.",
  "stuck|leads": "Find the follow-up that only half-runs, and make the next step go out.",
  "stuck|time": "Put the reminder or the chase back on the job you repeat.",
  "stuck|fix": "Repair the one piece that isn't working, and leave a plain note on what it does.",
  "stuck|unsure": "Look at what's already set up, and say yes or no on what to fix.",
  "auto|leads": "Start from a form or a missed call, and keep a person on the conversation.",
  "auto|time": "Turn one repeated job, like emails or data entry, into a step you can see.",
  "auto|fix": "Repair the follow-up that half-runs.",
  "auto|unsure": "Name the tasks you repeat, and we'll say which ones are worth setting up.",
  "unsure|leads": "See how leads come in now, then pick one first move.",
  "unsure|time": "Look at the emails and the booking you still do by hand.",
  "unsure|fix": "We'll choose a repair or a simpler start. We won't do both at once.",
  "unsure|unsure": "We'll start with the business, then say what to do and what to leave alone.",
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
      <header className="bh-top">
        <a href="/" className="bh-brand">Royal Eagle Web</a>
        <nav className="bh-pill" aria-label="Homepage sections">
          <button type="button" className={active === "work" ? "is-on" : ""} onClick={() => onSlide(2)}>Work</button>
          <button type="button" className={active === "services" ? "is-on" : ""} onClick={() => onSlide(4)}>Services</button>
          <button type="button" className={active === "quiz" ? "is-on" : ""} onClick={() => onSlide(3)}>Quiz</button>
          <button type="button" className={active === "contact" ? "is-on" : ""} onClick={() => onSlide(5)}>Contact</button>
        </nav>
        <button type="button" className="bh-menu-btn" aria-expanded={menuOpen} aria-controls="bh-menu" onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      <div id="bh-menu" className={`bh-overlay${menuOpen ? " is-open" : ""}`} hidden={!menuOpen}>
        <nav aria-label="Site">
          {MENU_LINKS.map(l => <a key={l.h} href={l.h} onClick={() => setMenuOpen(false)}>{l.t}</a>)}
        </nav>
        <p className="bh-overlay-cta">
          <a href="/contact?interest=consultation" className="bh-cta" data-cta="menu">Schedule a Consultation</a>
        </p>
        <p className="bh-overlay-phone">
          <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
          <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
        </p>
      </div>
    </>
  );
}

function Hud({ slide, onSlide }) {
  const n = String(slide + 1).padStart(2, "0");
  return (
    <div className="bh-hud">
      {slide === 0 ? <p className="bh-scrollcue">Scroll to explore</p> : <span></span>}
      <p className="bh-count"><span>{n}</span> ——— 06</p>
      <div className="bh-ticks" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <button key={s.id} type="button" className={i === slide ? "is-on" : ""} tabIndex={-1} onClick={() => onSlide(i)}></button>
        ))}
      </div>
    </div>
  );
}

function HeroSlide() {
  return (
    <section className="bh-slide bh-hero" id="hero" aria-labelledby="hero-title">
      <div className="bh-copy">
        <p className="bh-eye"><span></span> AI &amp; business solutions</p>
        <h1 id="hero-title">Royal Eagle<br/>Web<span className="bh-dot">.</span></h1>
        <p className="bh-lead">We tell you what's right for your business, then build it. AI automations, marketing, and custom websites, not just a site.</p>
        <div className="bh-actions">
          <a href="/contact?interest=consultation" className="bh-cta" data-cta="hero">Schedule a Consultation →</a>
          <a href="#work" className="bh-link" data-cta="see-work">Explore work ↗</a>
        </div>
      </div>
    </section>
  );
}

function ProblemsSlide() {
  const [i, setI] = React.useState(0);
  const pain = PAINS[i];
  return (
    <section className="bh-slide bh-problems" id="problems" aria-labelledby="problems-title">
      <div className="bh-copy">
        <p className="bh-eye"><span></span> Practical automation</p>
        <h2 id="problems-title">Stop doing by hand what AI can run for you.</h2>
        <div className="bh-pains" role="tablist" aria-label="Common problems">
          {PAINS.map((item, n) => (
            <button key={item.say} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.say}</button>
          ))}
        </div>
        <p className="bh-fix" role="tabpanel">{pain.fix}</p>
        <a href="/contact?interest=consultation" className="bh-cta" data-cta="find-fit">Schedule a Consultation ↗</a>
      </div>
    </section>
  );
}

function WorkSlide() {
  const [i, setI] = React.useState(0);
  const cs = CASE_STUDIES[i];
  const prev = CASE_STUDIES[(i + CASE_STUDIES.length - 1) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  const n = String(i + 1).padStart(2, "0");
  return (
    <section className="bh-slide bh-work" id="work" aria-labelledby="work-title">
      <div className="bh-work-copy">
        <p className="bh-eye"><span></span> Selected work</p>
        <h2 id="work-title">{cs.brand}</h2>
        <p className="bh-cat">{cs.tag}</p>
        <p className="bh-lead">{cs.summary}</p>
        <div className="bh-actions">
          <a href={cs.url} className="bh-cta" target="_blank" rel="noopener" data-cta="view-project">View project ↗</a>
          <a href="/work" className="bh-link">All projects</a>
        </div>
      </div>
      <div className="bh-frames" aria-hidden="true">
        <figure className="bh-frame is-back">
          <img src={prev.shot} alt="" width="1200" height="750"/>
        </figure>
        <figure className="bh-frame is-front">
          <div className="bh-chrome"><span></span><em>{hostOf(cs.url)}</em></div>
          <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
        </figure>
        <figure className="bh-frame is-side">
          <img src={next.shot} alt="" width="1200" height="750"/>
        </figure>
      </div>
      <div className="bh-pager">
        <button type="button" aria-label="Previous project" onClick={() => setI((i + CASE_STUDIES.length - 1) % CASE_STUDIES.length)}>←</button>
        <span>{n} / 06</span>
        <button type="button" aria-label="Next project" onClick={() => setI((i + 1) % CASE_STUDIES.length)}>→</button>
      </div>
    </section>
  );
}

function QuizSlide() {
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
  const href = key
    ? "/contact?interest=consultation&where=" + encodeURIComponent(where) + "&goal=" + encodeURIComponent(goal) + "&message=" + encodeURIComponent(quizNote(where, goal))
    : "/contact?interest=consultation";
  return (
    <section className="bh-slide bh-quiz" id="where" aria-labelledby="where-title">
      <div className="bh-copy bh-quiz-copy">
        <p className="bh-eye"><span></span> Consultation quiz</p>
        <h2 id="where-title">What's right for your business?</h2>
        <p className="bh-step">{step === 3 ? "A starting point" : step + " of 2"}</p>
        {step === 1 && (
          <div>
            <p className="bh-q">Where are you now?</p>
            <div className="bh-choices">
              {QUIZ_WHERE.map(item => (
                <button key={item.id} type="button" onClick={() => pickWhere(item.id)}>{item.label}</button>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <p className="bh-q">Biggest goal?</p>
            <div className="bh-choices">
              {QUIZ_GOAL.map(item => (
                <button key={item.id} type="button" onClick={() => pickGoal(item.id)}>{item.label}</button>
              ))}
            </div>
            <button type="button" className="bh-link" onClick={() => setStep(1)}>Back</button>
          </div>
        )}
        {step === 3 && key && (
          <div className="bh-result">
            <p>{QUIZ_PLAN[key]}</p>
            <a href={href} className="bh-cta" data-cta="quiz-book">Schedule a Consultation →</a>
            <button type="button" className="bh-link" onClick={() => { setGoal(""); setStep(1); }}>Start over</button>
          </div>
        )}
      </div>
    </section>
  );
}

const LEFT_SERVICES = [
  { t: "AI Consulting & Automations", h: "/ai-services" },
  { t: "Fractional CMO & CTO", h: "/consulting" },
  { t: "Email Marketing Systems", h: "/email-marketing" },
  { t: "Marketing & Growth", h: "/services" },
];
const RIGHT_SERVICES = [
  { t: "Custom Websites & Redesigns", h: "/web-design" },
  { t: "SEO & Answer-Engine Optimization", h: "/web-design" },
  { t: "Lead Capture & Follow-Up", h: "/ai-services" },
  { t: "Ongoing Support & Strategy", h: "/consulting" },
];

function ServicesSlide() {
  return (
    <section className="bh-slide bh-services" id="services" aria-labelledby="services-title">
      <h2 id="services-title" className="bh-sr">Services</h2>
      <div className="bh-svc-col">
        <p className="bh-eye">AI &amp; growth</p>
        {LEFT_SERVICES.map(s => <a key={s.t} href={s.h}>{s.t} ↗</a>)}
      </div>
      <div className="bh-svc-gap" aria-hidden="true"></div>
      <div className="bh-svc-col">
        <p className="bh-eye">Web &amp; foundations</p>
        {RIGHT_SERVICES.map(s => <a key={s.t} href={s.h}>{s.t} ↗</a>)}
      </div>
      <a href="/contact?interest=consultation" className="bh-hair" data-cta="services">Schedule a Consultation ↗</a>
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

function ConsultModal({ open, onClose }) {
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
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  function validate(next = fields) {
    const e = {};
    if (next.name.trim().length < 2) e.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = "Use an email we can reply to.";
    const digits = next.phone.replace(/\D/g, "");
    if (digits && digits.length < 7) e.phone = "That number looks short, or leave it blank.";
    if (!next.where) e.where = "Pick where you are with AI.";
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
    <div className={`bh-modal${open ? " is-open" : ""}`} hidden={!open} role="dialog" aria-modal="true" aria-labelledby="talk-form-title">
      <div className="bh-modal-card">
        <button type="button" className="bh-modal-close" onClick={onClose} aria-label="Close">Close</button>
        <h2 id="talk-form-title">Schedule a Consultation</h2>
        <p>Free first conversation. No pressure, no jargon.</p>
        {sent ? (
          <p role="status">Message received. We'll reply within one business day.</p>
        ) : (
          <form id="home-consult" className="bh-form" onSubmit={onSubmit} noValidate>
            <label htmlFor="hc-name">Name<input id="hc-name" name="name" autoComplete="name" required value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })}/></label>
            {errors.name ? <span className="bh-err">{errors.name}</span> : null}
            <label htmlFor="hc-email">Email<input id="hc-email" name="email" type="email" autoComplete="email" required value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })}/></label>
            {errors.email ? <span className="bh-err">{errors.email}</span> : null}
            <label htmlFor="hc-phone">Phone, optional<input id="hc-phone" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={e => setFields({ ...fields, phone: e.target.value })}/></label>
            {errors.phone ? <span className="bh-err">{errors.phone}</span> : null}
            <label htmlFor="hc-where">Where are you with AI?
              <select id="hc-where" name="where" required value={fields.where} onChange={e => setFields({ ...fields, where: e.target.value })}>
                <option value="">Pick one</option>
                {QUIZ_WHERE.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            {errors.where ? <span className="bh-err">{errors.where}</span> : null}
            <label htmlFor="hc-message">Short note
              <textarea id="hc-message" name="message" rows="3" value={fields.message} onChange={e => { noteTouched.current = true; setFields({ ...fields, message: e.target.value }); }}></textarea>
            </label>
            {error ? <p className="bh-err">{error}</p> : null}
            <button className="bh-cta" type="submit" data-cta="home-form" disabled={sending}>{sending ? "Sending…" : "Schedule a Consultation"}</button>
          </form>
        )}
      </div>
    </div>
  );
}

function ContactSlide({ onConsult }) {
  return (
    <section className="bh-slide bh-contact" id="talk" aria-labelledby="talk-title">
      <p className="bh-eye"><span></span> Get in touch</p>
      <h2 id="talk-title">Let's build<span className="bh-dot">.</span></h2>
      <p className="bh-lead">Free first conversation. Lauderhill, FL · Est. 2014 · Rated 5.0 on Google.</p>
      <p className="bh-direct">
        <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
        <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
        <a href="mailto:roy@royaleagleweb.com">Contact / Email</a>
      </p>
      <div className="bh-actions">
        <button type="button" className="bh-cta" data-cta="hero" onClick={onConsult}>Schedule a Consultation ↗</button>
        <a href="/contact" className="bh-link">Ask a question</a>
      </div>
      <p className="bh-addr">4440 Inverrary Blvd, Lauderhill, FL 33319</p>
    </section>
  );
}

function ShowcaseFooter() {
  return (
    <footer className="bh-foot">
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
  const [consult, setConsult] = React.useState(false);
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
    document.body.classList.add("bh-home");
    const hash = (location.hash || "").replace("#", "");
    const idx = SLIDES.findIndex(s => s.id === hash);
    if (idx > 0) go(idx);
    return () => document.body.classList.remove("bh-home");
  }, [go]);

  React.useEffect(() => {
    document.body.classList.toggle("bh-lock", isDesktop() && !menuOpen && !consult);
    const onResize = () => document.body.classList.toggle("bh-lock", isDesktop() && !menuOpen && !consult);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("bh-lock");
    };
  }, [menuOpen, consult]);

  React.useEffect(() => {
    const onWheel = (e) => {
      if (!isDesktop() || menuOpen || consult) return;
      e.preventDefault();
      if (lock.current) return;
      if (Math.abs(e.deltaY) < 18) return;
      lock.current = true;
      go(slideRef.current + (e.deltaY > 0 ? 1 : -1));
      window.setTimeout(() => { lock.current = false; }, 720);
    };
    const onKey = (e) => {
      if (menuOpen || consult) return;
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
  }, [go, menuOpen, consult]);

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
    <div className="bh-root" data-slide={slide}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ShowcaseCanvas mode={MODES[slide]}/>
      <ShowcaseNav slide={slide} onSlide={go} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      <main id="main" className="bh-stage">
        <div className={`bh-panel${slide === 0 ? " is-on" : ""}`}><HeroSlide/></div>
        <div className={`bh-panel${slide === 1 ? " is-on" : ""}`}><ProblemsSlide/></div>
        <div className={`bh-panel${slide === 2 ? " is-on" : ""}`}><WorkSlide/></div>
        <div className={`bh-panel${slide === 3 ? " is-on" : ""}`}><QuizSlide/></div>
        <div className={`bh-panel${slide === 4 ? " is-on" : ""}`}><ServicesSlide/></div>
        <div className={`bh-panel${slide === 5 ? " is-on" : ""}`}><ContactSlide onConsult={() => setConsult(true)}/></div>
      </main>
      <Hud slide={slide} onSlide={go}/>
      <ShowcaseFooter/>
      <ConsultModal open={consult} onClose={() => setConsult(false)}/>
    </div>
  );
}

mountPage(<HomePage/>);
