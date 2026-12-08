// AI SERVICES page — set up, fix, improve, or move the assistant you already use.

function AiServicesPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "AI Services | Royal Eagle",
      description: "Set up, fix, improve, or move the AI your business already uses. ChatGPT, Claude, Gemini, Grok, or Copilot. Fort Lauderdale studio, Est. 2014. Rated 5.0 on Google. 754-233-4037.",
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
      faq: AI_FAQS,
    });
  }, []);

  return (
    <PageShell active="ai-services">
      <PageHero
        kicker="AI services"
        title='Set up. Fix.<br/><span class="gradient-text">Improve. Move.</span>'
        sub={<>Hands-on help with the assistant your business already uses. ChatGPT, Claude, Gemini, Grok, or Copilot. Est. 2014. Rated 5.0 on Google. <a href="tel:+17542334037" className="nowrap">754-233-4037</a>. <a href="/consulting">Consulting</a> · <a href="/services">Services</a> · <a href="/contact">Contact</a></>}
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <AiServices lead={false}/>
      <CTA sub="Tell us which assistant, and whether it needs a setup, a fix, an improvement, or a move. The first conversation is free. Rated 5.0 on Google."/>
    </PageShell>
  );
}

mountPage(<AiServicesPage/>);
