async function submitForm(data) {
  const res = await fetch("https://formsubmit.co/ajax/roy@royaleagleweb.com", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

function ContactForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState("");
  const [fields, setFields] = React.useState(() => {
    let service = "";
    let message = "";
    try {
      const q = new URLSearchParams(window.location.search);
      if (q.get("interest") === "consultation" || q.get("where")) service = "Consultation";
      message = q.get("message") || "";
      if (!message) {
        const stored = JSON.parse(localStorage.getItem("re-quiz") || "null");
        if (stored && stored.message) message = stored.message;
      }
    } catch (e) {}
    return { name: "", company: "", email: "", phone: "", service, message };
  });

  const [errors, setErrors] = React.useState({});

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
    <section className="section contact-section">
      <div className="contact-grid">
        <div className="contact-info">
          <h2 className="section-title">Let's talk.</h2>
          <p className="contact-lede">Tell us about your project. We'll come back within one business day with a real plan — not a sales pitch.</p>
          <div className="contact-meta">
            <div className="cm-row">
              <div className="cm-label">Phone</div>
              <a href="tel:+17542334037" className="cm-val" data-cta="call">Call 754-233-4037</a>
              <a href="sms:+17542334037" className="cm-val" data-cta="text">Text 754-233-4037</a>
            </div>
            <div className="cm-row">
              <div className="cm-label">Email</div>
              <a href="mailto:roy@royaleagleweb.com" className="cm-val">roy@royaleagleweb.com</a>
            </div>
            <div className="cm-row">
              <div className="cm-label">Office</div>
              <a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener" className="cm-val">4440 Inverrary Blvd<br/>Lauderhill, FL 33319 →</a>
            </div>
            <div className="cm-row">
              <div className="cm-label">Hours</div>
              <div className="cm-val">Mon – Fri · 9am – 6pm ET</div>
            </div>
          </div>
          <div className="contact-guarantee">
            <span className="kicker-dot"></span>
            <span>30-day money-back guarantee on every plan</span>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submitted ? (
            <div className="contact-success">
              <EagleCrest size={100} glow={false}/>
              <h3>Message received.</h3>
              <p>We'll be in touch within one business day. In the meantime — feel free to call us directly at 754-233-4037.</p>
            </div>
          ) : (
            <>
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
                <span>My project needs help with…</span>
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
                <textarea id="contact-message" name="message" rows="5" placeholder="What are you trying to do? What's working? What isn't?" value={fields.message} onChange={e => setFields({...fields, message: e.target.value})}></textarea>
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
  return (
    <PageShell active="contact">
      <PageHero
        kicker="Start a project"
        title='Book a conversation.<br/><span class="gradient-text">We answer.</span>'
        sub="One short form or a phone call. Mon–Fri, 9am–6pm ET. roy@royaleagleweb.com · 754-233-4037."
        actions={<div className="re-hero-ctas"><a href="#contact-name" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <ContactForm/>
      <section className="section contact-map-section">
        <div className="contact-map-grid">
          <div className="contact-map-card">
            <div className="kicker"><span className="kicker-dot"></span>Find us</div>
            <h2 className="section-title">4440 Inverrary Blvd<br/><span className="gradient-text">Lauderhill, FL.</span></h2>
            <p className="contact-map-p">Our office sits on the south side of Inverrary, about eight minutes from the Sawgrass Expressway and twenty from downtown Fort Lauderdale. Drop in for a meeting — we have coffee that's actually good.</p>
            <div className="contact-map-meta">
              <div>
                <div className="cm-label">Hours</div>
                <div className="cm-val cm-val-sm">Mon – Fri · 9am – 6pm ET</div>
              </div>
              <div>
                <div className="cm-label">Parking</div>
                <div className="cm-val cm-val-sm">Free, on-site</div>
              </div>
              <div>
                <div className="cm-label">Nearest exit</div>
                <div className="cm-val cm-val-sm">FL Turnpike, Commercial Blvd</div>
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

ReactDOM.createRoot(document.getElementById('root')).render(<ContactPage/>);
