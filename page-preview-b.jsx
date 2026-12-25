function PreviewB() {
  const [i, setI] = React.useState(0);
  const item = PREVIEW_BOTTLENECKS[i];
  React.useEffect(() => { document.title = "Layout B preview | Royal Eagle Web"; }, []);
  return (
    <div className="pv pv-b">
      <PreviewSwitch current="b"/>
      <aside className="pv-b-rail">
        <a href="/" className="pv-brand">Royal Eagle Web</a>
        <h1>Wire the assistant into the work that is stuck.</h1>
        <p className="pv-lead">Custom automations, custom plugins, and Grok, Claude, and ChatGPT inside the business. Plus fractional CMO and CTO, marketing, email, and the website.</p>
        <div className="pv-b-picks">
          {PREVIEW_BOTTLENECKS.map((b, n) => (
            <button key={b.id} type="button" className={n === i ? "is-on" : ""} onClick={() => setI(n)}>{b.label}</button>
          ))}
        </div>
        <p className="pv-trust">Rated 5.0 on Google · Est. 2014 · Free first conversation</p>
        <a href="#book" className="pv-cta" data-cta="rail" onClick={scrollPreviewBook}>Schedule a Consultation</a>
        <a className="pv-phone" href="tel:+17542334037">754-233-4037</a>
      </aside>
      <div className="pv-b-stage">
        <PreviewCanvas tone="amber"/>
        <section className="pv-b-block">
          <p className="pv-eye">Live path</p>
          <h2>{item.label}</h2>
          <PreviewArchitecture item={item}/>
        </section>
        <section className="pv-b-block" id="work">
          <p className="pv-eye">Client sites</p>
          <h2>Six live builds.</h2>
          <div className="pv-b-cards">
            {CASE_STUDIES.map(cs => (
              <a key={cs.slug} className="pv-shot" href={cs.url} target="_blank" rel="noopener">
                <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
                <strong>{cs.brand}</strong>
              </a>
            ))}
          </div>
        </section>
        <section className="pv-b-block" id="services">
          <p className="pv-eye">Services</p>
          <h2>What we actually set up.</h2>
          <div className="pv-b-services">
            {PREVIEW_SERVICES.map(s => (
              <a key={s.t} href={s.h}><strong>{s.t}</strong><span>{s.d}</span></a>
            ))}
          </div>
        </section>
        <section className="pv-book" id="book">
          <div>
            <p className="pv-eye">Consultation</p>
            <h2>Let's talk.</h2>
            <p>4440 Inverrary Blvd, Lauderhill, FL 33319</p>
            <p><a href="tel:+17542334037">Call 754-233-4037</a> · <a href="sms:+17542334037">Text 754-233-4037</a></p>
          </div>
          <ConsultForm formId="preview-b"/>
        </section>
      </div>
    </div>
  );
}

mountPage(<PreviewB/>);
