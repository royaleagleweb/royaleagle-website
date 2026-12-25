function PreviewA() {
  const [i, setI] = React.useState(0);
  const item = PREVIEW_BOTTLENECKS[i];
  React.useEffect(() => {
    document.title = "Layout A preview | Royal Eagle Web";
  }, []);
  return (
    <div className="pv pv-a">
      <PreviewCanvas tone="cyan"/>
      <PreviewSwitch current="a"/>
      <header className="pv-top">
        <a href="/" className="pv-brand">Royal Eagle Web</a>
        <a href="#book" className="pv-cta" data-cta="header">Schedule a Consultation</a>
      </header>
      <main>
        <section className="pv-a-hero">
          <p className="pv-eye">Command canvas</p>
          <h1>Stop doing by hand what AI can run for you.</h1>
          <p className="pv-lead">We build automations, custom plugins, and workflows that bring Grok, Claude, and ChatGPT straight into your business. Focused on solving what slows you down, not just handing you a website.</p>
          <a href="#book" className="pv-cta" data-cta="hero">Schedule a Consultation →</a>
        </section>
        <section className="pv-a-sim" id="simulator">
          <div>
            <p className="pv-eye">Bottleneck simulator</p>
            <h2>Pick the job that is stuck.</h2>
            <div className="pv-a-picks">
              {PREVIEW_BOTTLENECKS.map((b, n) => (
                <button key={b.id} type="button" className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{b.label}</button>
              ))}
            </div>
          </div>
          <PreviewDiagram item={item}/>
        </section>
        <section className="pv-a-work" id="work">
          <p className="pv-eye">Selected work</p>
          <h2>Real sites, already live.</h2>
          <div className="pv-a-rail">
            {CASE_STUDIES.map(cs => (
              <a key={cs.slug} className="pv-shot" href={cs.url} target="_blank" rel="noopener">
                <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
                <strong>{cs.brand}</strong>
                <span>{hostOf(cs.url)}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="pv-a-services" id="services">
          <div className="pv-a-pin">
            <p className="pv-eye">Services</p>
            <h2>The work, named plainly.</h2>
            <p className="pv-lead">Automations, plugins, the assistants you already use, and the marketing and site that carry them.</p>
            <a href="#book" className="pv-cta" data-cta="services">Schedule a Consultation →</a>
          </div>
          <div className="pv-a-list">
            {PREVIEW_SERVICES.map(s => (
              <a key={s.t} href={s.h}>
                <strong>{s.t}</strong>
                <span>{s.d}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="pv-book" id="book">
          <div>
            <p className="pv-eye">Consultation</p>
            <h2>Let's talk.</h2>
            <p className="pv-lead">Free first conversation. Lauderhill, FL · Est. 2014 · Rated 5.0 on Google.</p>
            <p>4440 Inverrary Blvd, Lauderhill, FL 33319</p>
            <p><a href="tel:+17542334037">Call 754-233-4037</a> · <a href="sms:+17542334037">Text 754-233-4037</a></p>
          </div>
          <ConsultForm formId="preview-a"/>
        </section>
      </main>
    </div>
  );
}

mountPage(<PreviewA/>);
