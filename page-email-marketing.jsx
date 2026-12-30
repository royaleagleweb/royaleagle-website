// EMAIL MARKETING page — campaign work, no invented results

const EMAIL_FAQS = [
  { q: "Do you buy email lists?", a: "No. We work with people who asked to hear from the business. A purchased list is not a starting point." },
  { q: "What do you actually send?", a: "Newsletters and promotional campaigns you approve before they go out, plus simple automated sequences such as a welcome or a follow-up after a form." },
  { q: "Do you publish open rates?", a: "No. We report opens and clicks for the account we are working on. We do not publish a benchmark, and we do not promise an inbox rate." },
  { q: "What does it cost?", a: "The first conversation is free. If we continue, the quote is custom. Call 754-233-4037." },
];

function EmailMarketingPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Email Marketing Services, South Florida | Royal Eagle",
      description: "No follow-up after a lead comes in? We plan email campaigns, build your list and set up simple sequences. No purchased lists. Lauderhill, South Florida.",
      canonical: "/email-marketing",
      keywords: "email marketing fort lauderdale, newsletter campaigns, email sequences south florida",
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Services", url: "/services" },
        { name: "Email marketing", url: "/email-marketing" },
      ],
      service: {
        type: "Email marketing",
        name: "Email marketing",
        description: "Campaign strategy, list building, newsletters, promotional campaigns, and automated email sequences from a Fort Lauderdale–area practice.",
      },
      faq: EMAIL_FAQS,
    });
  }, []);

  return (
    <PageShell active="email-marketing">
      <PageHero
        kicker="Email marketing"
        title='Leads come in and<br/><span class="gradient-text">nobody follows up?</span>'
        sub={<>The problem is a list that sits unused, or mail that never gets a follow-up. We write campaigns, lists, and sequences from our Lauderhill office, only to people who asked. <a href="tel:+17542334037" className="nowrap">754-233-4037</a>.</>}
        tools={["gmail", "constantcontact", "hubspot", "salesforce"]}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation&topic=email" className="btn btn-gold">Schedule a Consultation</a></div>}
      />

      {typeof QuickCallbackBar === "function" ? <QuickCallbackBar source="email-marketing" topic="Email Marketing" /> : null}

      <section className="section re-consult-people">
        <div>
          <div className="section-head">
            <div className="kicker"><span className="kicker-dot"></span>The work</div>
            <h2 className="section-title">A list, a reason to write, and a report you can read.</h2>
          </div>
          <div className="kw-copy">
            <p>Royal Eagle is a Fort Lauderdale–area practice at <strong>4440 Inverrary Blvd in Lauderhill</strong>. Founded in 2014. Roy Bachar does the work. Rated 5.0 on Google.</p>
            <p>Email marketing is the campaigns and the list behind them. We do not buy addresses, and we do not publish a result we have not earned on your account.</p>
          </div>
        </div>
        {typeof FlowTrack === "function" ? (
          <FlowTrack
            label="Email campaign flow"
            steps={[
              { t: "The list", d: "People who asked to hear from the business. No purchased addresses.", tools: [] },
              { t: "The send", d: "Newsletters and campaigns you approve, in Constant Contact, HubSpot, or Gmail.", tools: ["constantcontact", "hubspot", "gmail"] },
              { t: "Follow-up", d: "A welcome, or a reply after a form. Simple sequences, not a maze.", tools: ["gmail"] },
              { t: "Booked call", d: "The next conversation lands on the calendar.", tools: ["calendar"] },
            ]}
          />
        ) : null}
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>What it includes</div>
          <h2 className="section-title">The pieces of an email program.</h2>
        </div>
        <ul className="kw-list">
          <li><strong>Campaign strategy</strong> What to send, how often, and what to stop sending. Written so an owner can follow it.</li>
          <li><strong>List building and segmentation</strong> Forms, a clear ask, and groups that match how people actually buy. No purchased lists.</li>
          <li><strong>Newsletters and promotional campaigns</strong> Drafts you approve before they go out. The offer matches the one you already sell.</li>
          <li><strong>Automated email sequences</strong> A welcome, or a follow-up after a form or a missed call. Simple sequences, not a maze.</li>
          <li><strong>Deliverability and setup</strong> Authentication and the sending setup so mail has a fair chance to land. We do not promise an inbox rate.</li>
          <li><strong>Reporting</strong> Opens and clicks for the mail we send. A report you can read. No published benchmark.</li>
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>How it starts</div>
          <h2 className="section-title">A free consultation. Then a yes or a no.</h2>
        </div>
        <div className="kw-copy">
          <p>Call <a href="tel:+17542334037">754-233-4037</a>, write <a href="mailto:roy@royaleagleweb.com">roy@royaleagleweb.com</a>, or <a href="/contact?interest=consultation">schedule a consultation</a>.</p>
          <p>We will say if it is a fit. If we continue, the quote is custom. We do not publish a starting price. <a href="/consulting">Consulting</a> and <a href="/web-design">web design</a> stay their own pages.</p>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-head">
          <div className="kicker"><span className="kicker-dot"></span>Questions</div>
          <h2 className="section-title">Straight answers.</h2>
        </div>
        <div className="faq-list">
          {EMAIL_FAQS.map(f => (
            <div key={f.q} className="faq faq-open">
              <div className="faq-q"><span>{f.q}</span></div>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTA sub="Tell us about the list and what you want to send. The first conversation is free. Rated 5.0 on Google."/>
    </PageShell>
  );
}

mountPage(<EmailMarketingPage/>);
