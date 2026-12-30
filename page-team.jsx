// TEAM page — Roy only. No invented teammates.

function TeamPage() {
  return (
    <PageShell active="team">
      <PageHero
        kicker="Who you'll work with"
        title='Roy Bachar.<br/><span class="gradient-text">Founded 2014.</span>'
        sub="Royal Eagle Web is based in Lauderhill. Roy Bachar is the person you talk to. The work is hands-on, from the first call through launch."
      />
      <section className="section">
        <div className="founder-card founder-card-wide">
          <div className="founder-mark"><EagleMark/></div>
          <div>
            <div className="team-pc-n">Roy Bachar</div>
            <div className="team-pc-r">Founder</div>
            <p className="team-pc-bio-txt">
              Founded Royal Eagle in 2014. Hands-on through every engagement, from first call to post-launch. WordPress, custom sites, marketing, and AI when it actually helps. 754-233-4037.
            </p>
            <div className="founder-actions">
              <a href="tel:+17542334037" className="btn btn-gold">Call us</a>
              <a href="/contact?interest=consultation" className="btn btn-ghost">Schedule a Consultation</a>
            </div>
          </div>
        </div>
      </section>
      <CTA title="Want to talk to a person?" sub="Schedule a consultation. Call or text 754-233-4037. The first conversation is free."/>
    </PageShell>
  );
}

mountPage(<TeamPage/>);
