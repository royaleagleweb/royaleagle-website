function hostOf(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function Hero() {
  return (
    <section className="v7-hero v9-hero">
      <div className="v7-wrap v9-hero-grid">
        <div>
          <p className="v7-kicker">For owners getting started, or stuck</p>
          <h1>Stop doing by hand what AI can do for you.</h1>
          <p className="v7-lead">We will tell you what is right for the business, then set it up. A clear plan, not a pile of tools.</p>
          <div className="v7-actions">
            <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="hero">Schedule a Consultation</a>
            <a href="#problems" className="btn v7-ghost" data-cta="see-work">See if this sounds like you</a>
          </div>
          <p className="v8-status">Lauderhill, FL · Est. <span className="v8-num">2014</span></p>
          <p className="v7-trust">
            <span>Rated <span className="v8-num">5.0</span> on Google</span>
            <span><a href="tel:+17542334037" data-cta="call">Call</a> · <a href="sms:+17542334037" data-cta="text">Text</a> <span className="v8-num">754-233-4037</span></span>
          </p>
        </div>
        <div className="v9-visual">
          <figure className="v9-photo">
            <img src="images/people/owner-at-work.webp" alt="A shop owner helping a customer at the counter" width="1400" height="934"/>
          </figure>
          <div className="v9-vignette">
            <p>An example of a setup. Not a result we measured.</p>
            <ol>
              <li><span>1</span> A new lead comes in</li>
              <li><span>2</span> Your assistant drafts the reply</li>
              <li><span>3</span> A time is offered on the calendar</li>
            </ol>
          </div>
          <p className="v9-credit">Stock photograph. Not us and not a client.</p>
        </div>
      </div>
    </section>
  );
}

const PAINS = [
  { say: "Leads come in, and then they go quiet.", setup: "A reply on the assistant you already use, tied to the form or the missed call.", outcome: "Someone answers while you are still with a customer, and a person can take it from there." },
  { say: "I am drowning in email, invoices, and the same data entry.", setup: "One repetitive task named, then a short workflow on the account you already pay for.", outcome: "That task runs where you can see it, instead of living in your evening." },
  { say: "I tried ChatGPT. Nothing stuck.", setup: "We look at what is already set up and say what to fix, or whether to start simpler.", outcome: "You leave with one thing working, and a plain note on what it does." },
  { say: "Marketing is not bringing people in.", setup: "We look at how customers find you now, then the page or the follow-up that matches the offer.", outcome: "The next step is specific. We do not hand you a stack of channels." },
  { say: "The website looks fine, and it does not bring work in.", setup: "The offer, the form, and what happens after someone writes. That path, before a redesign for its own sake.", outcome: "A visitor can tell what you do, and how to reach you." },
  { say: "I have no idea which AI is right for this business.", setup: "A conversation about the work first. We say what to do, and what to leave alone.", outcome: "You get a starting point. If AI is the wrong tool, we will say so." },
];

function Problems() {
  const [i, setI] = React.useState(0);
  const pain = PAINS[i];
  function onKey(e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = e.key === "ArrowDown" ? (i + 1) % PAINS.length : (i - 1 + PAINS.length) % PAINS.length;
    setI(next);
    const btn = e.currentTarget.querySelectorAll("button")[next];
    if (btn) btn.focus();
  }
  return (
    <section className="v7-section v9-problems" id="problems" aria-labelledby="problems-title">
      <div className="v7-wrap">
        <h2 id="problems-title">Sound familiar?</h2>
        <p className="v9-lede">These are the things owners say before we ever open a tool.</p>
        <div className="v9-problem-grid">
          <div className="v9-says" role="tablist" aria-label="Common problems" onKeyDown={onKey}>
            {PAINS.map((item, n) => (
              <button key={item.say} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.say}</button>
            ))}
          </div>
          <div className="v9-answer" role="tabpanel">
            <p className="v9-k">What we’d set up</p>
            <p className="v9-setup">{pain.setup}</p>
            <p className="v9-k">What that changes</p>
            <p className="v9-setup">{pain.outcome}</p>
          </div>
        </div>
        <p className="re-next"><a className="btn btn-gold" data-cta="find-fit" href="#where">Find out what’s right for me</a></p>
      </div>
    </section>
  );
}

const FLOWS = [
  { t: "A lead gets an answer", d: "For the form, the missed call, or the inbox you already have.", steps: ["A new lead comes in", "Your assistant drafts the reply", "A person takes the conversation"] },
  { t: "The follow-up goes out", d: "A short email sequence for the invoice, the quote, or the new subscriber.", steps: ["Someone goes quiet", "A short note is ready to send", "You see who wrote back"] },
  { t: "The team stops hunting for answers", d: "An assistant on your own notes, for the questions people ask every week.", steps: ["A question comes up", "The answer is in your notes", "The old file stays put"] },
];

function Solutions() {
  return (
    <section className="v7-section" id="process" aria-labelledby="solutions-title">
      <div className="v7-wrap">
        <h2 id="solutions-title">Here is what that looks like.</h2>
        <p className="v9-lede">Examples of setups we build. Not measured results, and not a product we sell.</p>
        <div className="v9-flows">
          {FLOWS.map(flow => (
            <article key={flow.t} className="v9-flow">
              <div>
                <h3>{flow.t}</h3>
                <p>{flow.d}</p>
              </div>
              <ol>
                {flow.steps.map((step, n) => (
                  <li key={step}><span>{n + 1}</span>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
        <p className="re-next"><a className="btn btn-gold" data-cta="automate" href="/ai-automation-lauderhill">Automate my busywork</a></p>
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
const QUIZ_PLAN = {
  "start|leads": ["Use an assistant account you already have.", "Point it at the form you already use.", "Send the follow-up after that form."],
  "start|time": ["Name one task you still do by hand.", "Put that task on the assistant you already pay for.", "Keep the workflow short enough to see it run."],
  "start|fix": ["Nothing is running yet, so we do not start with a repair.", "Get one path working first.", "Talk about fixes only after that path runs."],
  "start|unsure": ["Talk about the work before any tool.", "Decide whether an assistant belongs in it.", "Leave it alone if it does not."],
  "stuck|leads": ["Find the follow-up that only half-runs.", "Make the next step go out after a form.", "Leave the rest of the setup until that works."],
  "stuck|time": ["Find the scheduled task that stopped.", "Put it back on the repetitive step.", "Confirm you can see it run."],
  "stuck|fix": ["Find the connector or task that is failing.", "Get that one thing running.", "Say what it does, in plain notes."],
  "stuck|unsure": ["Look at what is already set up.", "Say yes or no on what to fix.", "Do not add a new tool in that conversation."],
  "auto|leads": ["Start from a form or a missed call.", "Send a follow-up a person can continue.", "Keep a person on the conversation."],
  "auto|time": ["List the steps you still do by hand.", "Turn those steps into a workflow.", "Make the run visible, not hidden."],
  "auto|fix": ["Find the automation that half-runs.", "Repair that one workflow.", "Leave notes on what it does."],
  "auto|unsure": ["Name the tasks that repeat.", "Say which ones are worth automating.", "Leave the rest with a person."],
  "unsure|leads": ["See how leads come in now.", "Choose a first move: an assistant, a page, or a follow-up.", "Do that one thing before a second project."],
  "unsure|time": ["Look at the repetitive work.", "Say what is actually worth automating.", "Leave the rest alone."],
  "unsure|fix": ["See what is already broken.", "Choose repair or a simpler start.", "Do not do both at once."],
  "unsure|unsure": ["Start with the business, not a tool.", "Say what to do.", "Say what to leave alone."],
};
function quizNote(whereId, goalId) {
  const where = QUIZ_WHERE.find(w => w.id === whereId);
  const goal = QUIZ_GOAL.find(g => g.id === goalId);
  return `Where I am: ${where ? where.label : whereId}. Biggest goal: ${goal ? goal.label : goalId}.`;
}

function WhereNow() {
  React.useEffect(() => {
    const root = document.getElementById("where");
    const panel = root && root.querySelector(".v8-panel");
    if (!root || !panel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = root.querySelector(".v8-count");
    let timer = 0;
    const setStep = (n) => {
      if (count) count.textContent = n === 3 ? "Starting point" : n + " of 2";
      if (reduce) { root.dataset.step = String(n); panel.style.height = "auto"; return; }
      const from = panel.offsetHeight;
      root.dataset.step = String(n);
      panel.style.height = from + "px";
      requestAnimationFrame(() => { panel.style.height = panel.scrollHeight + "px"; });
      const done = () => { panel.style.height = "auto"; panel.removeEventListener("transitionend", done); };
      panel.addEventListener("transitionend", done);
      clearTimeout(timer);
      timer = setTimeout(done, 320);
    };
    const onChange = (e) => {
      const w = root.querySelector('input[name="where"]:checked');
      const g = root.querySelector('input[name="goal"]:checked');
      if (w && !root.dataset.started) {
        root.dataset.started = "1";
        if (typeof trackEvent === "function") trackEvent("quiz_start", { where: w.value });
      }
      if (e.target && e.target.name === "where") setStep(2);
      if (w && g) {
        const message = quizNote(w.value, g.value);
        const detail = { where: w.value, goal: g.value, message };
        try { localStorage.setItem("re-quiz", JSON.stringify(detail)); } catch (err) {}
        window.dispatchEvent(new CustomEvent("re-quiz", { detail }));
        if (root.dataset.done !== w.value + "|" + g.value) {
          root.dataset.done = w.value + "|" + g.value;
          if (typeof trackEvent === "function") trackEvent("quiz_complete", { where: w.value, goal: g.value });
        }
        setStep(3);
      }
    };
    const onClick = (e) => {
      if (e.target.closest && e.target.closest("[data-quiz-back]")) {
        root.querySelectorAll('input[name="goal"]').forEach(el => { el.checked = false; });
        setStep(1);
      }
    };
    root.addEventListener("change", onChange);
    root.addEventListener("click", onClick);
    return () => { root.removeEventListener("change", onChange); root.removeEventListener("click", onClick); clearTimeout(timer); };
  }, []);
  return (
    <section className="v7-section v7-quiz v8-quiz" id="where" data-step="1" aria-labelledby="where-title">
      <div className="v7-wrap v7-split">
        <div>
          <h2 id="where-title">Not sure where to start?</h2>
          <p>Two questions, and we will tell you what we would do first.</p>
        </div>
        <div>
          <div className="v8-quiz-bar">
            <p className="v8-count" aria-live="polite">1 of 2</p>
            <button type="button" className="v8-back" data-quiz-back>Back</button>
          </div>
          <div className="v8-panel">
            <div className="v8-seg v8-where" role="radiogroup" aria-label="Where are you with AI?">
              <span className="v8-ind" aria-hidden="true"></span>
              {QUIZ_WHERE.map(item => (
                <label key={item.id}>
                  <input className="v6-radio" type="radio" name="where" id={"where-" + item.id} value={item.id}/>
                  {item.label}
                </label>
              ))}
            </div>
            <div className="v8-seg v8-goal" role="radiogroup" aria-label="Biggest goal">
              <span className="v8-ind" aria-hidden="true"></span>
              {QUIZ_GOAL.map(item => (
                <label key={item.id}>
                  <input className="v6-radio" type="radio" name="goal" id={"goal-" + item.id} value={item.id}/>
                  {item.label}
                </label>
              ))}
            </div>
            <div className="v6-results">
              {QUIZ_WHERE.map(w => QUIZ_GOAL.map(g => {
                const key = w.id + "|" + g.id;
                const message = quizNote(w.id, g.id);
                const href = "/contact?interest=consultation&where=" + encodeURIComponent(w.id) + "&goal=" + encodeURIComponent(g.id) + "&message=" + encodeURIComponent(message);
                return (
                  <article key={key} className={"v6-result w-" + w.id + " g-" + g.id}>
                    <p className="v6-sounds">Sounds like you</p>
                    <h3>Here’s where we’d start</h3>
                    <ol className="v8-plan">
                      {QUIZ_PLAN[key].map(line => <li key={line}>{line}</li>)}
                    </ol>
                    <a className="btn btn-gold" data-cta="quiz-book" href={href}>Book my free consultation</a>
                    <p className="v6-soft">Talk it through with Roy, no pressure.</p>
                  </article>
                );
              }))}
            </div>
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
          <h2 id="talk-title">Tell me what is stuck. I will reply.</h2>
          <p>Free first conversation. No pressure, no jargon. Call, text, or leave three lines.</p>
          <p className="v6-phones">
            <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
          </p>
        </div>
        {sent ? (
          <div className="v8-done" role="status"><h3>Message received.</h3><p>We’ll reply within one business day. You can also call or text 754-233-4037.</p></div>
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
            <button className="btn btn-gold" type="submit" data-cta="home-form" disabled={sending} aria-busy={sending ? "true" : "false"}>{sending ? "Sending…" : "Book my free consultation"}</button>
          </form>
        )}
      </div>
    </section>
  );
}

function RealWork() {
  const [i, setI] = React.useState(0);
  const cs = CASE_STUDIES[i];
  function onKey(e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = e.key === "ArrowDown" ? (i + 1) % CASE_STUDIES.length : (i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    setI(next);
    const btn = e.currentTarget.querySelectorAll("button")[next];
    if (btn) btn.focus();
  }
  return (
    <section className="v7-section" id="work" aria-labelledby="work-title">
      <div className="v7-wrap">
        <div className="v7-split">
          <h2 id="work-title">Real businesses we have built for.</h2>
          <p>Doctor Yachts, Capital Business Funding, and the others here are real clients. We built the site, and we are glad to walk you through any of them. Rated 5.0 on Google. Est. 2014. Lauderhill.</p>
        </div>
        <div className="v8-viewer">
          <div className="v8-names" role="tablist" aria-label="Client sites" onKeyDown={onKey}>
            {CASE_STUDIES.map((item, n) => (
              <button key={item.slug} type="button" role="tab" id={"work-tab-" + item.slug} aria-selected={n === i} aria-controls="work-panel" className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{item.brand}</button>
            ))}
          </div>
          <div className="v8-view" id="work-panel" role="tabpanel" aria-labelledby={"work-tab-" + cs.slug}>
            <div className="v8-browser">
              <div className="v8-chrome"><span className="v8-dots" aria-hidden="true"></span><span>{hostOf(cs.url)}</span></div>
              <div className="v8-shots">
                {CASE_STUDIES.map((item, n) => (
                  <img key={item.slug} src={item.shot} alt="" width="1200" height="750" className={n === i ? "is-on" : ""}/>
                ))}
              </div>
            </div>
            <p className="v8-summary">{cs.summary}</p>
            <dl className="v8-facts">
              <div><dt>Industry</dt><dd>{cs.tag}</dd></div>
              <div><dt>Built</dt><dd>{cs.services.join(", ")}</dd></div>
              {cs.location ? <div><dt>Place</dt><dd>{cs.location}</dd></div> : null}
              <div><dt>Live site</dt><dd><a href={cs.url} target="_blank" rel="noopener">{hostOf(cs.url)}</a></dd></div>
            </dl>
          </div>
        </div>
        <p className="re-next"><a className="btn btn-gold" data-cta="see-help" href="/contact?interest=consultation">See how we’d help</a></p>
      </div>
    </section>
  );
}

function AboutRoy() {
  return (
    <section className="v7-section v9-roy" id="about" aria-labelledby="about-title">
      <div className="v7-wrap v9-roy-grid">
        <div>
          <h2 id="about-title">A note from Roy.</h2>
          <p>I am Roy Bachar. I have run this practice from our Lauderhill office since 2014, and I also work as Director of Marketing and Web at a business lending company.</p>
          <p>If you are just getting started with AI, or you already tried and it stalled, I will tell you what is worth doing and what to leave alone.</p>
          <p>The longer pages are separate: <a href="/ai-services">AI services</a>, <a href="/consulting">consulting</a>, <a href="/email-marketing">email marketing</a>, and <a href="/web-design">web design</a>.</p>
          <p className="re-next"><a className="btn btn-gold" data-cta="fix-ai" href="#talk">Fix my AI setup</a></p>
        </div>
        <ul className="v7-facts">
          <li><span>Since</span><strong>2014</strong></li>
          <li><span>Office</span><strong>4440 Inverrary Blvd, Lauderhill, FL 33319</strong></li>
          <li><span>Google</span><strong>Rated 5.0</strong></li>
          <li><span>Phone</span><strong><a href="tel:+17542334037" data-cta="call">Call</a> or <a href="sms:+17542334037" data-cta="text">text</a> 754-233-4037</strong></li>
        </ul>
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
      <Problems/>
      <Solutions/>
      <WhereNow/>
      <RealWork/>
      <AboutRoy/>
      <HomeConsult/>
    </PageShell>
  );
}

mountPage(<HomePage/>);
