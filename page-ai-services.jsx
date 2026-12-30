// AI SERVICES page — set up, fix, improve, or move the assistant you already use.

const AI_ANSWER = "Royal Eagle sets up, fixes, improves, and moves the AI assistant a small business already uses, including ChatGPT, Claude, Gemini, Grok, and Copilot. The work is for owners in Fort Lauderdale, Lauderhill, and the rest of South Florida. We meet in person or online from our Lauderhill office. Est. 2014.";

const AI_ENGINE_FAQS = [
  { q: "Who sets up ChatGPT for a small business in Fort Lauderdale?", a: "Royal Eagle does, from our Lauderhill office at 4440 Inverrary Blvd. Roy Bachar does the work. We meet in Fort Lauderdale, at our Lauderhill office, or online. The assistant stays on your account." },
  { q: "How much does AI consulting cost?", a: "The first consultation is free. After that the quote is hourly or by the project, and it is custom. We do not publish a number. Call 754-233-4037." },
  { q: "Can you connect ChatGPT or Claude to my Gmail, calendar, and CRM?", a: "Yes, when that assistant supports the connection and you can sign in. We connect the accounts you already use. We do not sell a CRM, and we do not name one as the product." },
  { q: "What is a fractional CTO and do I need one?", a: "A fractional CTO is a part-time technical lead: the website, the hosting, the vendors, and the roadmap. You need one when those decisions have outgrown the owner. Many businesses do not. Consulting is that seat. Automations are the build. We say which one the call is about." },
];

function AiServicesPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "AI Services for Small Business, South Florida | Royal Eagle",
      description: "AI assistant not connected to your inbox or calendar? We set up, fix, improve or move ChatGPT, Claude, Gemini, Grok or Copilot for South Florida.",
      canonical: "/ai-services",
      keywords: "ai services fort lauderdale, chatgpt setup, claude migration, business ai automation south florida",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: "AI services", url: "/ai-services" },
      ],
      service: {
        name: "AI services",
        description: "Hands-on setup, repair, improvement, and migration for the AI assistant a South Florida business already uses.",
      },
      faq: AI_ENGINE_FAQS.concat(AI_FAQS),
    });
  }, []);

  return (
    <PageShell active="ai-services">
      <PageHero
        kicker="AI services"
        title='Your AI assistant should be<br/><span class="gradient-text">doing more of your work.</span>'
        sub={<>The problem is usually a half-setup: the assistant is open, but it is not connected to the inbox, the calendar, or the follow-up. {AI_ANSWER} We also build websites for any business. <a href="tel:+17542334037" className="nowrap">754-233-4037</a>. Rated 5.0 on Google.</>}
        tools={["chatgpt", "claude", "grok", "gmail", "calendar"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation&topic=ai" className="btn btn-gold">Schedule a Consultation</a></div>}
      />

      <section className="section ai-answers" aria-label="Answers">
        <h2>Who sets up ChatGPT for a small business in Fort Lauderdale?</h2>
        <p>Royal Eagle does. We are at 4440 Inverrary Blvd in Lauderhill, about twenty minutes from downtown Fort Lauderdale. Roy Bachar does the work. We set up the assistant you already pay for, on your computer, in person or online. We do not sell an assistant of our own.</p>

        <h2>How much does AI consulting cost?</h2>
        <p>The first consultation is free. If we continue, the quote is hourly or by the project, and it is written for that job. We do not publish a price. Call <a href="tel:+17542334037">754-233-4037</a> or <a href="/contact?interest=consultation">schedule a consultation</a>.</p>

        <h2>Can you connect ChatGPT or Claude to my Gmail, calendar, and CRM?</h2>
        <p>Yes, when the assistant you use allows that connection and you can sign in to the account. Gmail or Outlook, Google Calendar, the CRM you already run, phone or SMS, and Slack are the usual set. We connect them. We do not sell a CRM.</p>

        <h2>What is a fractional CTO and do I need one?</h2>
        <p>A fractional CTO is part-time technical leadership: the site, the hosting, the vendors, and what to build next. You need one when those decisions have gotten ahead of the people running the business. You do not need one just to set up an assistant. <a href="/consulting">Consulting</a> is the seat. The build is on this page.</p>

        <h2>Definitions</h2>
        <dl className="ai-glossary">
          <dt>AI connector</dt>
          <dd>A link that lets the assistant read or act in an account you already have, such as email or a calendar.</dd>
          <dt>AI automation</dt>
          <dd>A repeatable step that runs after a trigger, such as a follow-up when a form comes in, without you starting it each time.</dd>
          <dt>AI agent</dt>
          <dd>The assistant doing a task inside rules you set. It is still the product you subscribe to, not software we sell.</dd>
          <dt>MCP</dt>
          <dd>A standard way for an assistant to talk to a tool. We set it up when your assistant supports it. We do not sell an MCP product.</dd>
        </dl>
      </section>

      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="ai-services" topic="AI consulting" /> : null}
      <AiServices lead={false}/>
      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Areas we serve</div>
          <h2 className="section-title">South Florida, from one Lauderhill office.</h2>
        </div>
        <div className="kw-copy">
          <p>The office is at 4440 Inverrary Blvd, Lauderhill. We meet in person or online. Fort Lauderdale has its own page. Miami, Boca Raton, Delray Beach, and Pompano Beach are served from the same office. There is no second address.</p>
          <p><a href="/ai-consulting-fort-lauderdale">AI consulting in Fort Lauderdale</a> · <a href="/locations">Lauderhill office</a> · <a href="/web-design">Web design</a></p>
        </div>
      </section>
      <CTA sub="Tell us which assistant, and whether it needs a setup, a fix, an improvement, or a move. The first conversation is free. Rated 5.0 on Google."/>
    </PageShell>
  );
}

mountPage(<AiServicesPage/>);
