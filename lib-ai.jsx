// Hands-on AI services. The customer's assistant, not a product we sell.
// No prices, no invented results, no platform we resell.

const AI_FAQS = [
  { q: "Do you sell your own AI?", a: "No. We do not sell an assistant of our own, and there is nothing of ours to subscribe to. We work with the AI you already use — ChatGPT, Claude, Gemini, Grok, or Copilot." },
  { q: "Can you move my AI from ChatGPT to Claude?", a: "Yes. We move the setup between the assistants you already use, including from ChatGPT to Claude and the other way. Instructions, workflows, and connections are rebuilt on the new one. Chat history usually stays with the old account, and we say so before we start." },
  { q: "Do I need a laptop?", a: "Bring the computer the assistant runs on. Connectors, scheduled tasks, and a lot of the setup live in the desktop app, not on a phone. If you would rather we use a machine at our Lauderhill office, say so when you book." },
  { q: "Do you work in person?", a: "Yes. We meet in person in South Florida, from our Lauderhill office at 4440 Inverrary Blvd, and we also meet online when that fits better. Est. 2014. Rated 5.0 on Google." },
  { q: "What's the difference between consulting and automations?", a: "Consulting is the leadership seat: the plan, the vendors, and the decisions, as a fractional CMO or CTO. Automations are the build: the assistant, the connections, and the workflows on your accounts. Some owners need one. Some need both. We say which one the call is about." },
];

const AI_VERBS = [
  { n: "01", t: "Set up", d: "Get a business assistant running properly from day one. The account, the instructions, and the first workflows, on ChatGPT, Claude, Gemini, Grok, or Copilot." },
  { n: "02", t: "Fix", d: "A connector that will not authorize. An automation that half-runs. A scheduled task that stopped. An integration that fails without saying so." },
  { n: "03", t: "Improve", d: "Make it do much more of the real work. Custom instructions, skills and workflows, templates, and automations tied to the tools you already use." },
  { n: "04", t: "Move", d: "From ChatGPT to Claude, or the other way. From an old Zapier zap to a direct connection. From spreadsheets or rented software into a system you own." },
];

const AI_TABS = [
  { id: "connectors", t: "Connectors", d: "The accounts the assistant should be able to reach.", items: ["Gmail and Outlook", "Google Calendar", "Your CRM", "Phone and SMS", "Slack"] },
  { id: "integrations", t: "Plugins & Integrations", d: "The systems the work already lives in.", items: ["Your website", "Google Business Profile", "Stripe", "Shopify", "Databases", "GitHub"] },
  { id: "skills", t: "Skills & Workflows", d: "The way your business actually does the job.", items: ["SOPs", "Brand voice", "Email templates", "Lead follow-up", "Reporting"] },
];

const AI_STEPS = [
  { n: "01", t: "Book a free consultation", d: "Call 754-233-4037 or use the contact page. The first conversation is free." },
  { n: "02", t: "Meet in person in South Florida or online", d: "At our Lauderhill office, at your office, or on a call. You pick which one." },
  { n: "03", t: "Hands-on work on your real accounts", d: "The assistant, the connections, and the workflows you actually use. Not a demo login." },
  { n: "04", t: "You only pay when it's working", d: "We invoice when the setup is running. That is how the job is billed, not a warranty." },
];

const AI_INDUSTRIES = ["Yacht & Marine", "Contractors", "Impact Windows & Doors", "Plumbing", "Roofing", "Business Funding", "Real Estate", "Restaurants", "Law Firms", "Medical & Dental", "E-commerce", "Wholesale"];

function AiTabs() {
  const [open, setOpen] = React.useState(AI_TABS[0].id);
  return (
    <div className="ai-tabs" role="tablist" aria-label="What we connect">
      {AI_TABS.map(tab => {
        const on = open === tab.id;
        return (
          <div key={tab.id} className={on ? "ai-tab is-open" : "ai-tab"} onMouseEnter={() => setOpen(tab.id)}>
            <button
              type="button"
              role="tab"
              id={"ai-tab-" + tab.id}
              aria-selected={on}
              aria-controls={"ai-panel-" + tab.id}
              onClick={() => setOpen(tab.id)}
            >
              <strong>{tab.t}</strong>
              <span>{tab.d}</span>
              <em>{on ? "Looking inside" : "Look inside"}</em>
            </button>
            <div className="ai-look" id={"ai-panel-" + tab.id} role="tabpanel" aria-labelledby={"ai-tab-" + tab.id}>
              <ul>
                {tab.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AiServices({ lead = true }) {
  const industryLine = (suffix) => AI_INDUSTRIES.map(name => <span key={name + suffix}>{name}</span>);
  return (
    <section className="ai-block" id="ai-services" aria-labelledby="ai-services-title">
      <div className="ai-block-inner">
        {lead && (
          <header className="ai-lead-wrap">
            <p className="re-band-k">AI services</p>
            <h2 id="ai-services-title" className="ai-display">Set up. Fix. Improve. Move.</h2>
            <p className="ai-lede">Your business already has an AI. We get it running, repair what stalled, make it carry more of the work, or move it somewhere it can stay. ChatGPT, Claude, Gemini, Grok, or Copilot — on your accounts, not ours.</p>
            <a className="ai-more" href="/ai-services">The full AI services page</a>
          </header>
        )}
        {!lead && <h2 id="ai-services-title" className="visually-hidden">Set up, fix, improve, and move</h2>}

        <div className="ai-verbs">
          {AI_VERBS.map((v, i) => (
            <article key={v.t} className="ai-verb" style={{ animationDelay: (i * 70) + "ms" }} data-reveal>
              <span>{v.n}</span>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </article>
          ))}
        </div>

        <div className="ai-mid">
          <div>
            <p className="re-band-k">Look inside</p>
            <h3 className="ai-subhead">Connectors, plugins, and the way you work.</h3>
            <p>The assistant is the easy part. The hard part is what it is allowed to touch, and the instructions that make it sound like your business. Hover or click a card.</p>
          </div>
          <AiTabs/>
        </div>

        <div className="ai-ways-head">
          <p className="re-band-k">Two ways to work</p>
          <h3 className="ai-subhead">You drive, or we do.</h3>
        </div>
        <div className="ai-ways">
          <article className="ai-way">
            <h3>Done with you</h3>
            <p>An expert walks you through it on your own computer, so you learn it and can run it after we leave.</p>
            <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="schedule">Schedule a Consultation</a>
          </article>
          <article className="ai-way ai-way-strong">
            <h3>Done for you</h3>
            <p>We build it on your accounts and hand it over working. You still own the logins.</p>
            <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="schedule">Schedule a Consultation</a>
          </article>
        </div>

        <div className="ai-how">
          <p className="re-band-k">How it works</p>
          <h3 className="ai-subhead">Four steps.</h3>
          <ol className="ai-steps">
            {AI_STEPS.map(s => (
              <li key={s.n}>
                <span>{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="ai-industries" aria-label="Industries we help">
        <p>Industries we help</p>
        <div className="ai-industries-track">
          {industryLine("a")}
          {industryLine("b")}
        </div>
      </div>

      <div className="ai-block-inner">
        <nav className="ai-areas" aria-label="Areas we serve">
          <p className="re-band-k">Areas we serve</p>
          <h3 className="ai-subhead">From the Lauderhill office.</h3>
          <p>No second address. These pages are the same practice, serving that city in person or online.</p>
          <ul>
            <li><a href="/ai-consulting-fort-lauderdale">AI consulting in Fort Lauderdale</a></li>
            <li><a href="/ai-consulting-miami">AI consulting in Miami</a></li>
            <li><a href="/ai-consulting-boca-raton">AI consulting in Boca Raton</a></li>
            <li><a href="/ai-automation-lauderhill">AI automation in Lauderhill</a></li>
          </ul>
        </nav>
        <div className="ai-faq">
          <p className="re-band-k">Questions</p>
          <h3 className="ai-subhead">Straight answers.</h3>
          <div className="faq-list">
            {AI_FAQS.map(f => (
              <div key={f.q} className="faq faq-open">
                <div className="faq-q"><span>{f.q}</span></div>
                <p className="faq-a">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="re-next"><a className="btn btn-gold" data-cta="fix-ai" href="/contact?interest=consultation">Fix my AI setup</a></p>
      </div>
    </section>
  );
}
