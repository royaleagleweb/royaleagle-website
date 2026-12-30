function WorkPage() {
  React.useEffect(() => {
    applyPageSeo({
      title: "Selected Work | Royal Eagle Web",
      description: "Live client websites from Royal Eagle Web, including Doctor Yachts, Florida Impact Windows, Construction 95, and Yellow Plumbing.",
      canonical: "work",
      breadcrumbs: [{ name: "Home", url: "/" }, { name: "Work" }],
    });
  }, []);
  return (
    <PageShell active="work">
      <PageHero
        kicker="Selected work"
        title='Selected work: websites and AI projects<br/><span class="gradient-text">for real businesses.</span>'
        sub="These are real client websites. Visit them. We build websites for any business."
        actions={<div className="re-hero-ctas"><a href="/contact?interest=consultation" className="btn btn-gold">Schedule a Consultation</a></div>}
      />
      <section className="re-work-page">
        <div className="re-work-grid">
          {CASE_STUDIES.map((cs, i) => <WorkCard key={cs.slug} cs={cs} index={i}/>)}
        </div>
      </section>
      <CTA title="Want a site like these?" sub="Schedule a consultation. The first conversation is free. Call or text 754-233-4037."/>
    </PageShell>
  );
}

mountPage(<WorkPage/>);
