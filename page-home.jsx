function Hero() {
  const tiles = [...CASE_STUDIES, ...CASE_STUDIES].map((cs, i) => (
    <a key={cs.slug + i} className="v7-shot" href={cs.url} target="_blank" rel="noopener" tabIndex={-1}>
      <img src={cs.shot} alt="" width="640" height="400" loading="lazy"/>
      <span>{cs.brand}</span>
    </a>
  ));
  return (
    <section className="v7-hero">
      <div className="v7-wrap">
        <p className="v7-kicker">Royal Eagle Web · Lauderhill</p>
        <h1>AI that actually works for your business.</h1>
        <p className="v7-lead">Just getting started or stuck? We figure out what’s right for you, then set up the automations that solve real problems.</p>
        <div className="v7-actions">
          <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="hero">Schedule a Consultation</a>
          <a href="#work" className="btn v7-ghost" data-cta="see-work">See the live sites</a>
        </div>
        <p className="v7-trust">
          <span>Rated 5.0 on Google</span>
          <span>Est. 2014</span>
          <span><a href="tel:+17542334037" data-cta="call">Call</a> · <a href="sms:+17542334037" data-cta="text">Text</a> 754-233-4037</span>
        </p>
      </div>
      <div className="v7-marquee" aria-hidden="true">
        <div className="v7-track">{tiles}</div>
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
    <section className="v7-section v7-quiz" id="where" aria-labelledby="where-title">
      <div className="v7-wrap v7-split">
        <div>
          <h2 id="where-title">Where are you with AI?</h2>
          <p>Two questions. Then a starting point, not a pitch.</p>
        </div>
        <div>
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
    <section className="v7-section v7-talk" id="talk" aria-labelledby="talk-title">
      <div className="v7-wrap v7-split">
        <div>
          <h2 id="talk-title">Tell Roy where you are, and he will reply.</h2>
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
      </div>
    </section>
  );
}

function RealWork() {
  const [lead, ...rest] = CASE_STUDIES;
  return (
    <section className="v7-section" id="work" aria-labelledby="work-title">
      <div className="v7-wrap">
        <div className="v7-split">
          <h2 id="work-title">These are live sites, not mockups.</h2>
          <p>Doctor Yachts, Capital Business Funding, and the others here are real clients. We built the site. We do not attach a traffic number we did not measure.</p>
        </div>
        <article className="v7-feature">
          <a href={lead.url} target="_blank" rel="noopener">
            <img src={lead.shot} alt={`${lead.brand} live website`} width="1200" height="750"/>
          </a>
          <div>
            <h3>{lead.brand}</h3>
            <p>{lead.summary}</p>
            <p>Custom website, live at {lead.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}{lead.location ? ` · ${lead.location}` : ""}</p>
          </div>
        </article>
        <ul className="v7-work-list">
          {rest.map(cs => (
            <li key={cs.slug}>
              <a href={cs.url} target="_blank" rel="noopener">
                <img src={cs.shot} alt={`${cs.brand} live website`} width="640" height="400"/>
                <span>
                  <strong>{cs.brand}</strong>
                  {cs.summary} {cs.services.join(" · ")}.
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="re-next"><a className="btn btn-gold" data-cta="see-help" href="/contact?interest=consultation">See how we’d help</a></p>
      </div>
    </section>
  );
}

function HowWeWork() {
  const steps = [
    { t: "We start with a conversation.", d: "Call, text, or the form at the bottom of this page. The first conversation is free, and there is no pitch deck." },
    { t: "We say what is actually worth doing.", d: "If AI is the wrong tool, we will tell you. If a page or a follow-up is the first move, that is the plan. The quote is custom. We do not publish a price." },
    { t: "Then we set it up and stay.", d: "Roy stays on the accounts after it ships. When a job needs another person, we say so before they start." },
  ];
  return (
    <section className="v7-section" id="process" aria-labelledby="process-title">
      <div className="v7-wrap">
        <h2 id="process-title">You talk with Roy, then we do the work.</h2>
        <ol className="v7-time">
          {steps.map(s => (
            <li key={s.t}>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="re-next"><a className="btn btn-gold" data-cta="automate" href="/ai-automation-lauderhill">Automate my busywork</a></p>
      </div>
    </section>
  );
}

function AboutRoy() {
  const quote = GOOGLE_REVIEWS[0];
  return (
    <section className="v7-section" id="about" aria-labelledby="about-title">
      <div className="v7-wrap">
        <div className="v7-split">
          <div>
            <h2 id="about-title">Roy Bachar has done this from Lauderhill since 2014.</h2>
            <p>The office is at 4440 Inverrary Blvd. Most of the work is with South Florida businesses, in person or online. Websites, WordPress, marketing, and AI when it solves a real problem.</p>
            <p>Roy is also Director of Marketing and Web at a business lending company. That is a job he holds. It is not a product we sell.</p>
            <p>The longer pages are separate: <a href="/ai-services">AI services</a>, <a href="/consulting">consulting</a>, <a href="/email-marketing">email marketing</a>, and <a href="/web-design">web design</a>.</p>
          </div>
          <ul className="v7-facts">
            <li><span>Since</span><strong>2014</strong></li>
            <li><span>Office</span><strong>4440 Inverrary Blvd, Lauderhill, FL 33319</strong></li>
            <li><span>Google</span><strong>Rated 5.0</strong></li>
            <li><span>Phone</span><strong><a href="tel:+17542334037" data-cta="call">Call</a> or <a href="sms:+17542334037" data-cta="text">text</a> 754-233-4037</strong></li>
          </ul>
        </div>
        <blockquote className="v7-quote">
          <p>“{quote.q}”</p>
          <footer>Verified Google Review</footer>
        </blockquote>
        <p className="re-next"><a className="btn btn-gold" data-cta="find-fit" href="#where">Find out what’s right for me</a></p>
      </div>
    </section>
  );
}

function HomeFaq() {
  return (
    <section className="v7-section" id="faq" aria-labelledby="faq-title">
      <div className="v7-wrap">
        <h2 id="faq-title">A few straight answers.</h2>
        <dl className="v7-faq">
          {AI_FAQS.map(f => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="re-next"><a className="btn btn-gold" data-cta="fix-ai" href="#talk">Fix my AI setup</a></p>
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
      <RealWork/>
      <HowWeWork/>
      <AboutRoy/>
      <HomeFaq/>
      <HomeConsult/>
    </PageShell>
  );
}

mountPage(<HomePage/>);
