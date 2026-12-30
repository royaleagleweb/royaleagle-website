// Consulting — fractional CMO, fractional CTO, and practical AI.
// Operator facts only. No invented clients, results, prices, or platforms.

const CONSULTING_FAQS = [
  {
    q: "What does fractional mean here?",
    a: "Part-time senior help. You keep the business. Roy does not join the payroll as a full-time hire, and we do not invent a department to put on an org chart.",
  },
  {
    q: "Who does the work?",
    a: "Roy Bachar is the person you talk to. The work is hands-on, from the first call through launch. The office is at 4440 Inverrary Blvd in Lauderhill, since 2014.",
  },
  {
    q: "Do you publish a price?",
    a: "No. The first conversation is free. If we continue, the quote is custom — consulting is not the same job twice. Call 754-233-4037.",
  },
  {
    q: "Will you make us switch tools?",
    a: "No. We work with the tools you already run, and we connect them when that saves real time. We do not resell a platform.",
  },
  {
    q: "Is this only for Fort Lauderdale?",
    a: "We are in Lauderhill, in the Fort Lauderdale area. Most of the work is in South Florida. Remote is fine when the project fits. Rated 5.0 on Google.",
  },
];

function ConsultingPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Fractional CMO & Fractional CTO, South Florida | Royal Eagle",
      description: "Need marketing or tech leadership without a full-time hire? Fractional CMO and CTO support from Roy Bachar, plus practical AI advice. Lauderhill, FL.",
      canonical: "consulting",
      keywords: "fractional cmo fort lauderdale, fractional cto, ai consulting small business, marketing consulting south florida",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "services" },
        { name: "Consulting" },
      ],
      service: {
        name: "Fractional CMO, CTO, and AI consulting",
        description: "Fractional CMO, fractional CTO, and practical AI consulting from a Fort Lauderdale–area practice. Marketing strategy, technical oversight, and automations for small businesses.",
      },
      faq: AI_FAQS.concat(CONSULTING_FAQS),
    });
  }, []);

  return (
    <PageShell active="consulting">
      <PageHero
        kicker="Consulting"
        title='Marketing and tech decisions piling up,<br/><span class="gradient-text">with no one senior to own them?</span>'
        sub={<>You need a person in the marketing seat, the technical seat, or both, without a full-time hire. Royal Eagle Web, since 2014. We still build websites for any business. The first conversation is free. <a href="tel:+17542334037" className="nowrap">754-233-4037</a>.</>}
        tools={["hubspot", "salesforce", "googleads"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />

      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="consulting" topic="Consultation" /> : null}

      <section className="section re-consult-people">
        <div>
          <div className="section-head">
            <div className="kicker"><span className="kicker-dot"></span>The operator</div>
            <h2 className="section-title">The experience is not new. The offer is.</h2>
          </div>
          <div className="kw-copy">
            <p>Royal Eagle is a Fort Lauderdale–area practice at <strong>4440 Inverrary Blvd in Lauderhill</strong>. Founded in 2014. Roy Bachar does the work. Rated 5.0 on Google.</p>
            <p>Roy is Director of Marketing and Web at a business lending company, and he has run his own web and marketing businesses — including Royal Eagle Web. Consulting is that operator experience, offered part-time. Not a new agency with a new logo, and not a slide deck from someone who has never had to ship.</p>
            <p>We still design and build websites. Consulting is for the owner who also needs someone in the marketing seat, the technical seat, or both. <a href="/ai-services">AI services</a>, <a href="/web-design">web design</a>, and <a href="/email-marketing">email marketing</a> stay their own pages.</p>
          </div>
        </div>
        {typeof FlowTrack === "function" ? (
          <FlowTrack
            label="Consulting seats"
            steps={[
              { t: "Marketing seat", d: "A fractional CMO for strategy, ads oversight, and the vendors already doing the work.", tools: ["googleads", "hubspot"] },
              { t: "Technical seat", d: "A fractional CTO for the site, hosting, vendors, and what to build next.", tools: ["wordpress"] },
              { t: "Practical AI", d: "ChatGPT, Claude, or Grok connected to the tools you already run, when that is worth doing.", tools: ["chatgpt", "claude", "grok"] },
            ]}
          />
        ) : null}
      </section>

      <section className="section" id="fractional-cmo">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Fractional CMO</div>
          <h2 className="section-title">Marketing, without a full-time hire.</h2>
        </div>
        <div className="kw-copy">
          <p>Strategy, and oversight of the people and vendors who carry it out. You keep the team you have. We stay in the decisions.</p>
        </div>
        <ul className="kw-list">
          <li><strong>Marketing strategy</strong> What to do this quarter, and what to stop doing. Written so an owner can follow it.</li>
          <li><strong>SEO and local SEO</strong> The site, the local listings, and the pages that should earn the search. No invented ranking promises.</li>
          <li><strong>Paid ads oversight</strong> Google and Meta when paid is the right spend. Oversight of the account and the people in it. We do not mark up ad spend.</li>
          <li><strong>Funnels</strong> The path from a first visit to a real conversation. Pages and follow-up that match the offer you actually sell.</li>
          <li><strong>Analytics</strong> GA4, and a report you can read. We do not build a data warehouse.</li>
          <li><strong>Team and vendor management</strong> Your marketers, freelancers, and agencies. We manage the work. We do not pretend they are our staff.</li>
        </ul>
      </section>

      <section className="section" id="fractional-cto">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Fractional CTO</div>
          <h2 className="section-title">Technical decisions, without a software company.</h2>
        </div>
        <div className="kw-copy">
          <p>For a business whose website, hosting, and vendors have gotten ahead of the people running them. A roadmap, and someone who will say no.</p>
        </div>
        <ul className="kw-list">
          <li><strong>Web and tech stack</strong> WordPress, a custom site, or neither. We will say which fits on the first call — not from a stack we are trying to place.</li>
          <li><strong>Hosting and infrastructure</strong> Domain, hosting, DNS, and email. A person at our Lauderhill office you can call when something breaks.</li>
          <li><strong>Vendor and developer oversight</strong> Review the people building for you. Scope, quality, and whether the invoice matches the work.</li>
          <li><strong>Security basics</strong> Updates, backups, who has access, and passwords that should not live in a spreadsheet. This is not a compliance audit, and we do not sell a certification.</li>
          <li><strong>Roadmap</strong> What to build next, what to leave alone, and what can wait.</li>
        </ul>
      </section>

      <section className="section" id="ai-consulting">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>AI consulting</div>
          <h2 className="section-title">Practical AI. Then the automation.</h2>
        </div>
        <div className="kw-copy">
          <p>Small-business adoption. We will tell you when AI is the wrong spend. When it is in the job, that is usually Claude or ChatGPT — not an enterprise model catalog.</p>
        </div>
        <ul className="kw-list">
          <li><strong>Practical adoption</strong> Which tasks are worth an assistant, and which are not. A recommendation in plain English.</li>
          <li><strong>Workflow automation</strong> The repetitive steps between the tools you already use. A workflow that runs, and notes on what it does.</li>
          <li><strong>AI chat and assistants</strong> On the site, or inside the work, only when it helps the person on the other end. If a chatbot is the wrong idea, we will say so.</li>
          <li><strong>Lead follow-up</strong> A next step after a form or a missed call, so a lead does not sit in an inbox.</li>
          <li><strong>Connecting tools</strong> The few systems you already run, talking to each other. We do not resell a platform, and we do not name one as the product.</li>
        </ul>
      </section>

      <AiServices/>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>How it starts</div>
          <h2 className="section-title">A free consultation. Then a yes or a no.</h2>
        </div>
        <div className="kw-copy">
          <p>Call <a href="tel:+17542334037">754-233-4037</a>, write <a href="mailto:roy@royaleagleweb.com">roy@royaleagleweb.com</a>, or <a href="/contact">book a free consultation</a>. Tell us which seat you need — marketing, technology, AI, or some of each.</p>
          <p>We will say if it is a fit. If we continue, the quote is custom. We do not publish a starting price.</p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Questions</div>
          <h2 className="section-title">Straight answers.</h2>
        </div>
        <div className="faq-list">
          {CONSULTING_FAQS.map((f, i) => (
            <div key={i} className="faq faq-open">
              <div className="faq-q"><span>{f.q}</span></div>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA title="Ready to grow? Let's talk." sub="Tell us which seat you need. The first conversation is free. Rated 5.0 on Google."/>
    </PageShell>
  );
}

mountPage(<ConsultingPage/>);
