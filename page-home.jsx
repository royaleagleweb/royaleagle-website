const SECTIONS = [
  { id: "hero", nav: "" },
  { id: "problems", nav: "help" },
  { id: "work", nav: "work" },
  { id: "where", nav: "" },
  { id: "services", nav: "services" },
  { id: "talk", nav: "contact" },
];
const MODES = ["ribbon", "nebula", "depth", "nebula", "helix", "aurora"];

const PAINS = [
  {
    say: "Missing calls and leads while you're working",
    fix: "When a call, text, or website form comes in, Grok, Claude, or ChatGPT can reply right away and help book the job. You stay with the work in front of you, and the customer is not left waiting.",
    tools: ["gmail", "calendar", "chatgpt"],
  },
  {
    say: "Too many emails, follow-ups, and scheduling headaches",
    fix: "The same questions and appointment requests can be sorted and answered without you copying details from one place to another. You see what still needs a person, and the rest keeps moving.",
    tools: ["gmail", "constantcontact", "claude"],
  },
  {
    say: "Want to use Grok, Claude, or ChatGPT—but don't know where to start",
    fix: "We set up Grok, Claude, and ChatGPT inside your business so they actually save you time every day. We connect them to the tools you already use, with custom add-ons built for the way you work.",
    tools: ["grok", "claude", "chatgpt"],
  },
  {
    say: "Your website or marketing isn't bringing in enough business",
    fix: "We make the path from a visit to a call or a booked job easier to follow. The website, the follow-up, and the email after the visit work together so more people actually reach you.",
    tools: ["wordpress", "googleads", "hubspot"],
  },
];

const TOOL_STRIP = ["chatgpt", "claude", "grok", "googleads", "wordpress", "gmail", "calendar", "constantcontact", "hubspot", "salesforce"];

const STORY = [
  { n: "1", t: "Customer reaches out", d: "A call, text, or website form comes in while you're busy." },
  { n: "2", t: "AI steps in right away", d: "Grok, Claude, or ChatGPT replies in seconds and answers their questions." },
  { n: "3", t: "Job booked on your calendar", d: "You stay focused on your work—no missed leads." },
];

const HOME_SERVICES = [
  { t: "AI & Everyday Automations", d: "Turn repetitive tasks and follow-ups into things that run on their own.", h: "/ai-services", tools: ["gmail", "calendar", "chatgpt"] },
  { t: "Grok, Claude & ChatGPT for Your Business", d: "We connect AI and custom add-ons straight into the tools you already use.", h: "/ai-services", tools: ["grok", "claude", "chatgpt"] },
  { t: "Marketing, Email & Websites", d: "Websites and email follow-ups built to turn visitors into calls and booked jobs.", h: "/web-design", tools: ["wordpress", "googleads", "constantcontact"] },
  { t: "Your Marketing & Tech Partner (Fractional CMO / CTO)", d: "A marketing and tech partner on your side—without hiring full-time. Clear advice on what's actually worth doing.", h: "/consulting", tools: ["hubspot", "salesforce", "googleads"] },
];

const QUIZ_WHERE = [
  { id: "calls", label: "Missing calls and leads" },
  { id: "inbox", label: "Too many emails and follow-ups" },
  { id: "ai", label: "Want to use AI, not sure where to start" },
  { id: "site", label: "Website or marketing isn't bringing in enough business" },
];
const QUIZ_GOAL = [
  { id: "book", label: "More calls and booked jobs" },
  { id: "time", label: "Less busywork during the day" },
  { id: "plan", label: "A clearer plan for what to do next" },
  { id: "unsure", label: "Not sure yet" },
];
const QUIZ_PLAN = {
  "calls|book": "Start with the calls and website forms you already get. We can set up a fast reply and a booking step so fewer customers wait.",
  "calls|time": "Let the first reply happen without you stopping the job you're on. You stay in the conversation when a person is needed.",
  "calls|plan": "We'll look at how customers reach you now, then pick one simple first step so fewer leads slip through.",
  "calls|unsure": "We'll start with the missed calls and waiting customers, then say what would actually help.",
  "inbox|book": "Faster answers on quotes and appointment requests can turn more of those messages into booked jobs.",
  "inbox|time": "The repeat emails and scheduling back-and-forth can be handled first, so your day is less interrupted.",
  "inbox|plan": "We'll look at the emails and follow-ups that pile up, then name the one that is worth fixing first.",
  "inbox|unsure": "We'll start with the inbox and the calendar, then say what can run without you chasing it.",
  "ai|book": "Grok, Claude, or ChatGPT can help answer new customers quickly, so more of them book instead of moving on.",
  "ai|time": "We set up Grok, Claude, and ChatGPT inside your business so they actually save you time every day.",
  "ai|plan": "We'll show where AI belongs in your day, and where it does not, before anything gets set up.",
  "ai|unsure": "We'll start with one everyday job, like a reply or a follow-up, so AI is useful instead of confusing.",
  "site|book": "We'll look at the website and the follow-up after a visit, so more people call or book.",
  "site|time": "A clearer website and a simple follow-up email can cut down the questions you answer by hand.",
  "site|plan": "We'll look at the website and marketing together, then say what is worth doing first.",
  "site|unsure": "We'll start with how customers find you and what happens after they visit.",
};

function quizNote(whereId, goalId) {
  const where = QUIZ_WHERE.find(w => w.id === whereId);
  const goal = QUIZ_GOAL.find(g => g.id === goalId);
  return `Where I am: ${where ? where.label : whereId}. Biggest goal: ${goal ? goal.label : goalId}.`;
}

function hostOf(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function reduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const MENU_LINKS = [
  { t: "How We Help", h: "#problems" },
  { t: "Real Work", h: "#work" },
  { t: "Services", h: "#services" },
  { t: "Contact", h: "#talk" },
  { t: "AI Consulting", h: "/ai-services" },
  { t: "Email Marketing", h: "/email-marketing" },
  { t: "Web Design", h: "/web-design" },
  { t: "About", h: "/about" },
];

function ShowcaseNav({ section, menuOpen, setMenuOpen }) {
  const active = SECTIONS[section] ? SECTIONS[section].nav : "";
  return (
    <>
      <header className="rx-top">
        <a href="/" className="rx-brand">Royal Eagle Web</a>
        <nav className="rx-links" aria-label="Homepage sections">
          <a href="#problems" className={active === "help" ? "is-on" : ""}>How We Help</a>
          <a href="#work" className={active === "work" ? "is-on" : ""}>Real Work</a>
          <a href="#services" className={active === "services" ? "is-on" : ""}>Services</a>
          <a href="#talk" className={active === "contact" ? "is-on" : ""}>Contact</a>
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

function HeroSlide() {
  return (
    <section className="rx-slide rx-hero" id="hero" aria-labelledby="hero-title">
      <div className="rx-copy">
        <h1 id="hero-title">Let AI handle the busywork so you can run your business.</h1>
        <p className="rx-lead">We set up automations, custom plugins, and AI tools like Grok, Claude, and ChatGPT to solve what slows you down—plus marketing and websites that bring in customers.</p>
        <div className="rx-actions">
          <a href="#talk" className="rx-cta" data-cta="hero">Schedule a Consultation</a>
        </div>
        <p className="rx-trust">Rated 5.0 on Google · Est. 2014 · Free first conversation</p>
      </div>
      <ol className="rx-story">
        <li className="is-reach">
          <span>1</span>
          <div>
            <strong>{STORY[0].t}</strong>
            <p>{STORY[0].d}</p>
            <div className="rx-live-row" aria-hidden="true">
              <GlyphChip name="phone" label="Phone" live />
              <GlyphChip name="text" label="Text" live />
              <GlyphChip name="form" label="Web Form" live />
              <ToolChip name="gmail" live />
            </div>
          </div>
        </li>
        <li className="is-ai">
          <span>2</span>
          <div>
            <strong>{STORY[1].t}</strong>
            <p>{STORY[1].d}</p>
            <div className="rx-ai-flow" aria-hidden="true">
              <ToolChip name="chatgpt" live />
              <i className="rx-ai-link"></i>
              <ToolChip name="claude" live />
              <i className="rx-ai-link"></i>
              <ToolChip name="grok" live />
            </div>
          </div>
        </li>
        <li className="is-booked">
          <span>3</span>
          <div>
            <strong>{STORY[2].t}</strong>
            <p>{STORY[2].d}</p>
            <div className="rx-live-row" aria-hidden="true">
              <ToolChip name="calendar" live />
              <span className="rx-chip rx-chip-check is-live"><Glyph name="check" size={15} /><em>Confirmed</em></span>
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}

function ToolsStrip() {
  const loop = TOOL_STRIP.concat(TOOL_STRIP);
  return (
    <section className="rx-tools" aria-labelledby="tools-title">
      <p className="rx-tools-label" id="tools-title">Tools we connect & work with</p>
      <div className="rx-tools-mask">
        <div className="rx-tools-track">
          {loop.map((name, i) => (
            <span key={name + "-" + i} className="rx-tools-item" aria-hidden={i >= TOOL_STRIP.length ? "true" : undefined}>
              <ToolChip name={name} />
            </span>
          ))}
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
        <p className="rx-eye">How we help</p>
        <h2 id="problems-title">Everyday problems we solve.</h2>
        <div className="rx-pains" role="tablist" aria-label="Everyday problems">
          {PAINS.map((item, n) => (
            <button key={item.say} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.say}</button>
          ))}
        </div>
      </div>
      <div className="rx-problem-right" role="tabpanel">
        <p className="rx-fix">{pain.fix}</p>
        <div className="rx-pain-tools" key={pain.say}>
          {pain.tools.map(name => <ToolChip key={name} name={name} />)}
        </div>
        <a href="#talk" className="rx-cta" data-cta="find-fit">Schedule a Consultation</a>
      </div>
    </section>
  );
}

function WorkSlide() {
  const [i, setI] = React.useState(0);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const cs = CASE_STUDIES[i];
  const prev = CASE_STUDIES[(i + CASE_STUDIES.length - 1) % CASE_STUDIES.length];
  function onMove(e) {
    if (reduceMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width - 0.5) * 8;
    const y = ((e.clientY - box.top) / box.height - 0.5) * -6;
    setTilt({ x, y });
  }
  return (
    <section className="rx-slide rx-work" id="work" aria-labelledby="work-title">
      <div className="rx-work-copy">
        <p className="rx-eye">Real work</p>
        <h2 id="work-title">Real businesses we've helped.</h2>
        <p className="rx-lead">{cs.brand}. {cs.summary}</p>
        <a href={cs.url} className="rx-cta" target="_blank" rel="noopener" data-cta="view-project">Visit {cs.brand}</a>
      </div>
      <div className="rx-frames" onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}>
        <figure className="rx-frame is-back" style={{ transform: `perspective(1200px) rotateY(${-16 + tilt.x * 0.3}deg) rotateX(${5 + tilt.y * 0.3}deg)` }}>
          <div className="rx-chrome"><span></span><em>{hostOf(prev.url)}</em></div>
          <img src={prev.shot} alt="" width="1200" height="750"/>
        </figure>
        <figure className="rx-frame is-front" key={cs.slug} style={{ transform: `perspective(1200px) rotateY(${-10 + tilt.x}deg) rotateX(${4 + tilt.y}deg)` }}>
          <div className="rx-chrome"><span></span><em>{hostOf(cs.url)}</em></div>
          <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
        </figure>
      </div>
      <div className="rx-switch" role="tablist" aria-label="Client sites">
        {CASE_STUDIES.map((item, n) => (
          <button key={item.slug} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>
            {item.brand}
          </button>
        ))}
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
  return (
    <section className="rx-slide rx-quiz" id="where" aria-labelledby="where-title">
      <div className="rx-quiz-copy">
        <p className="rx-eye">A simple start</p>
        <h2 id="where-title">Where should I start?</h2>
        <p className="rx-step">{step === 3 ? "A starting point" : "Question " + step + " of 2"}</p>
        {step === 1 && (
          <div className="rx-quiz-step" key="s1">
            <p className="rx-q">What feels hardest right now?</p>
            <div className="rx-choices">
              {QUIZ_WHERE.map(item => <button key={item.id} type="button" onClick={() => pickWhere(item.id)}>{item.label}</button>)}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="rx-quiz-step" key="s2">
            <p className="rx-q">What would help most?</p>
            <div className="rx-choices">
              {QUIZ_GOAL.map(item => <button key={item.id} type="button" onClick={() => pickGoal(item.id)}>{item.label}</button>)}
            </div>
            <button type="button" className="rx-link" onClick={() => setStep(1)}>Back</button>
          </div>
        )}
        {step === 3 && key && (
          <div className="rx-result rx-quiz-step" key="s3">
            <p>{QUIZ_PLAN[key]}</p>
            <a href="#talk" className="rx-cta" data-cta="quiz-book">Schedule a Consultation</a>
            <button type="button" className="rx-link" onClick={() => { setGoal(""); setStep(1); }}>Start over</button>
          </div>
        )}
      </div>
    </section>
  );
}

function ServicesSlide() {
  return (
    <section className="rx-slide rx-services" id="services" aria-labelledby="services-title">
      <div className="rx-svc-intro">
        <p className="rx-eye">What we do</p>
        <h2 id="services-title">Clear help for the work that slows you down.</h2>
        <a href="#talk" className="rx-cta" data-cta="services">Schedule a Consultation</a>
      </div>
      <div className="rx-svc-list">
        {HOME_SERVICES.map(s => (
          <a key={s.t} href={s.h}>
            <span className="rx-svc-icons" aria-hidden="true">
              {s.tools.map(name => <BrandMark key={name} name={name} size={18} />)}
            </span>
            <strong>{s.t}</strong>
            <span>{s.d}</span>
          </a>
        ))}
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
        <p className="rx-eye">Free first conversation</p>
        <h2 id="talk-title">Let's talk.</h2>
        <p className="rx-lead">Free first conversation. Tell us what is slowing the business down.</p>
        <p className="rx-facts">4440 Inverrary Blvd, Lauderhill, FL 33319</p>
        <div className="rx-actions">
          <a href="tel:+17542334037" className="rx-cta" data-cta="call">Call or text 754-233-4037</a>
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
            <button className="rx-cta" type="submit" data-cta="home-form" disabled={sending}>{sending ? "Sending…" : "Schedule a Consultation"}</button>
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
  const [section, setSection] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    applyPageSeo({
      title: "Web Design in Fort Lauderdale, FL | Royal Eagle Web Design & Marketing",
      description: "Royal Eagle Web helps South Florida businesses with AI, marketing, and websites. Est. 2014. Rated 5.0 on Google.",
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
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  React.useEffect(() => {
    document.body.classList.add("rx-home");
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("rx-home");
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  React.useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const idx = SECTIONS.findIndex(s => s.id === entry.target.id);
        if (idx >= 0) setSection(idx);
      });
    }, { threshold: 0.45 });
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="rx-root" data-slide={section}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ShowcaseCanvas mode={MODES[section]} energy={0}/>
      <ShowcaseNav section={section} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
      <main id="main" className="rx-stage">
        <HeroSlide/>
        <ToolsStrip/>
        <ProblemsSlide/>
        <WorkSlide/>
        <QuizSlide/>
        <ServicesSlide/>
        <ContactSlide/>
      </main>
      <ShowcaseFooter/>
    </div>
  );
}

mountPage(<HomePage/>);
