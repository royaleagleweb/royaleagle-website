async function submitForm(data) {
  const res = await fetch("https://formsubmit.co/ajax/roy@royaleagleweb.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

function ContactForm() {
  const topics = typeof CONTACT_TOPICS !== "undefined" ? CONTACT_TOPICS : [];
  const [submitted, setSubmitted] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState("");
  const [topic, setTopic] = React.useState(() => (typeof topicFromQuery === "function" ? topicFromQuery() : ""));
  const autoNote = React.useRef("");
  const [fields, setFields] = React.useState(() => {
    let service = "";
    let message = "";
    try {
      const q = new URLSearchParams(window.location.search);
      const picked = typeof topicFromQuery === "function" ? topicFromQuery() : "";
      const match = topics.find(t => t.id === picked);
      if (match) service = match.service;
      else if (q.get("interest") === "consultation" || q.get("where")) service = "Consultation";
      message = (typeof noteFromQuery === "function" ? noteFromQuery() : "") || q.get("message") || "";
      if (!message) {
        const stored = JSON.parse(localStorage.getItem("re-quiz") || "null");
        if (stored && stored.message) message = stored.message;
      }
    } catch (e) {}
    return { name: "", company: "", email: "", phone: "", service, message };
  });

  const [errors, setErrors] = React.useState({});

  React.useEffect(() => {
    autoNote.current = fields.message;
  }, []);

  function pickTopic(next) {
    const match = topics.find(t => t.id === next);
    if (!match) return;
    setTopic(next);
    setFields(prev => {
      const keep = prev.message && prev.message !== autoNote.current;
      const message = keep ? prev.message : match.note;
      autoNote.current = match.note;
      return { ...prev, service: match.service, message };
    });
    setErrors(prev => ({ ...prev, service: "", topic: "" }));
  }

  function validate(next = fields) {
    const e = {};
    if (next.name.trim().length < 2) e.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) e.email = "Use an email address we can reply to.";
    const digits = next.phone.replace(/\D/g, "");
    if (digits && digits.length < 7) e.phone = "That phone number looks short. You can leave it blank.";
    if (!next.service) e.service = "Pick what you need help with.";
    return e;
  }

  function blur(key) {
    const next = validate();
    setErrors(prev => ({ ...prev, [key]: next[key] || "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true); setError("");
    try {
      const result = await submitForm({
        _subject: `New enquiry from ${fields.name} — Royal Eagle`,
        ...fields,
        topic: topic || "",
      });
      setSending(false);
      if (result.success) {
        setSubmitted(true);
        if (typeof trackEvent === "function") trackEvent("form_submit", { form: "contact" });
      }
      else setError("Something went wrong. Please try again or call us at 754-233-4037.");
    } catch (err) {
      setSending(false);
      setError("Something went wrong. Please try again or call us at 754-233-4037.");
    }
  }

  return (
    <section className="contact-fold" aria-labelledby="contact-title">
      <div className="contact-fold-grid">
        <div className="contact-fold-copy">
          <p className="page-hero-kicker">Start a project</p>
          <h1 id="contact-title" className="page-hero-title">Tell us what's slowing<br/><span className="gradient-text">your business down.</span></h1>
          <p className="page-hero-sub">Call or text 754-233-4037 or send a brief. 4440 Inverrary Blvd, Lauderhill, FL. The first conversation is free. We reply within one business day.</p>
          <div className="contact-direct">
            <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
            <a href="mailto:roy@royaleagleweb.com">roy@royaleagleweb.com</a>
            <a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener">4440 Inverrary Blvd, Lauderhill, FL 33319</a>
          </div>
          <p className="contact-trust">Rated 5.0 on Google · Est. 2014 · Free first conversation</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submitted ? (
            <div className="contact-success">
              <EagleCrest size={100} glow={false}/>
              <h2>Message received.</h2>
              <p>We'll be in touch within one business day. In the meantime — feel free to call us directly at 754-233-4037.</p>
            </div>
          ) : (
            <>
              <fieldset className="contact-topics">
                <legend>What do you want help with?</legend>
                <div className="contact-topic-row" role="radiogroup" aria-label="What do you want help with?">
                  {topics.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={topic === item.id}
                      className={topic === item.id ? "is-on" : ""}
                      onClick={() => pickTopic(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {errors.service ? <span className="field-error">{errors.service}</span> : null}
              </fieldset>
              <div className="field-row">
                <label htmlFor="contact-name">
                  <span>Your name</span>
                  <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Jane Smith" required aria-invalid={errors.name ? "true" : "false"} aria-describedby={errors.name ? "contact-name-error" : undefined} value={fields.name} onChange={e => setFields({...fields, name: e.target.value})} onBlur={() => blur("name")}/>
                  {errors.name ? <span id="contact-name-error" className="field-error">{errors.name}</span> : null}
                </label>
                <label htmlFor="contact-company">
                  <span>Company</span>
                  <input id="contact-company" name="company" type="text" autoComplete="organization" placeholder="Acme Co." value={fields.company} onChange={e => setFields({...fields, company: e.target.value})}/>
                </label>
              </div>
              <label htmlFor="contact-email">
                <span>Email</span>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@yourbrand.com" required aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "contact-email-error" : undefined} value={fields.email} onChange={e => setFields({...fields, email: e.target.value})} onBlur={() => blur("email")}/>
                {errors.email ? <span id="contact-email-error" className="field-error">{errors.email}</span> : null}
              </label>
              <label htmlFor="contact-phone">
                <span>Phone (optional)</span>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 123-4567" aria-invalid={errors.phone ? "true" : "false"} aria-describedby={errors.phone ? "contact-phone-error" : undefined} value={fields.phone} onChange={e => setFields({...fields, phone: e.target.value})} onBlur={() => blur("phone")}/>
                {errors.phone ? <span id="contact-phone-error" className="field-error">{errors.phone}</span> : null}
              </label>
              <label htmlFor="contact-service">
                <span>More specifically</span>
                <select id="contact-service" name="service" required aria-invalid={errors.service ? "true" : "false"} aria-describedby={errors.service ? "contact-service-error" : undefined} value={fields.service} onChange={e => setFields({...fields, service: e.target.value})} onBlur={() => blur("service")}>
                  <option value="" disabled>Pick one</option>
                  <option>Consultation</option>
                  <option>Web Design</option>
                  <option>Web Development</option>
                  <option>Local Search / SEO</option>
                  <option>Paid Google Ads</option>
                  <option>Paid Facebook Ads</option>
                  <option>Lead Generation</option>
                  <option>Email Marketing</option>
                  <option>Hosting & Maintenance</option>
                  <option>Automation Strategy</option>
                  <option>Fractional CMO</option>
                  <option>Fractional CTO</option>
                  <option>AI consulting</option>
                  <option>Other</option>
                </select>
                {errors.service ? <span id="contact-service-error" className="field-error">{errors.service}</span> : null}
              </label>
              <label htmlFor="contact-message">
                <span>Tell us a bit more</span>
                <textarea id="contact-message" name="message" rows="3" placeholder="What are you trying to do? What's working? What isn't?" value={fields.message} onChange={e => setFields({...fields, message: e.target.value})}></textarea>
              </label>
              {error && <p style={{ color: '#fda4af', fontSize: '0.9rem', margin: '0' }}>{error}</p>}
              <button type="submit" className="btn btn-gold" data-cta="contact-form" style={{ width: '100%', justifyContent: 'center' }} disabled={sending}>
                {sending ? "Sending…" : "Schedule a Consultation"}
                {!sending && <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function ContactPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Contact Royal Eagle Web | Lauderhill, FL",
      description: "Tell us what is slowing your business down. Call or text 754-233-4037 or send a brief. 4440 Inverrary Blvd, Lauderhill, FL. Reply within one business day.",
      canonical: "contact",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "Contact" }],
    });
  }, []);
  return (
    <PageShell active="contact">
      <ContactForm/>
      <section className="section contact-map-section">
        <div className="contact-map-grid">
          <div className="contact-map-card">
            <div className="kicker"><span className="kicker-dot"></span>Find us</div>
            <h2 className="section-title">4440 Inverrary Blvd<br/><span className="gradient-text">Lauderhill, FL.</span></h2>
            <p className="contact-map-p">Our office is at 4440 Inverrary Blvd in Lauderhill, about eight minutes from the Sawgrass Expressway and twenty from downtown Fort Lauderdale. Call first if you want to meet in person.</p>
            <div className="contact-map-meta">
              <div>
                <div className="cm-label">Hours</div>
                <div className="cm-val cm-val-sm">Mon – Fri · 9am – 6pm ET</div>
              </div>
              <div>
                <div className="cm-label">Phone</div>
                <div className="cm-val cm-val-sm">Call or text 754-233-4037</div>
              </div>
            </div>
            <a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener" className="btn btn-gold">
              Get directions on Google Maps
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
          <div className="contact-map-embed">
            <iframe
              title="Royal Eagle office on Google Maps"
              src="https://www.google.com/maps?q=4440+Inverrary+Blvd+Lauderhill+FL+33319&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            ></iframe>
            <div className="contact-map-pin">
              <span className="cmp-dot"></span>
              <span>Royal Eagle HQ</span>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

mountPage(<ContactPage/>);
