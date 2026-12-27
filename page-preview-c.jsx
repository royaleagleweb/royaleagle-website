function PreviewC() {
  const [auto, setAuto] = React.useState(false);
  const [work, setWork] = React.useState(0);
  const [svc, setSvc] = React.useState(0);
  const [active, setActive] = React.useState("overview");
  const cs = CASE_STUDIES[work];
  React.useEffect(() => { document.title = "Layout C preview | Royal Eagle Web"; }, []);
  React.useEffect(() => {
    const ids = ["overview", "automations", "work", "services", "book"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { threshold: 0.45 });
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <div className="pv pv-c">
      <PreviewCanvas tone="teal"/>
      <PreviewSwitch current="c"/>
      <main>
        <section className="pv-c-hero" id="overview">
          <p className="pv-eye">Royal Eagle Web</p>
          <h1>The bottleneck, then the system that runs it.</h1>
          <button type="button" className={`pv-c-switch${auto ? " is-auto" : ""}`} role="switch" aria-checked={auto} onClick={() => setAuto(v => !v)}>
            <span>Manual</span>
            <i aria-hidden="true"></i>
            <span>Automated</span>
          </button>
          <div className={`pv-c-panel${auto ? " is-auto" : ""}`}>
            {auto ? (
              <ol>
                <li><span>Trigger</span>A form or a missed call comes in</li>
                <li><span>Running it</span>Grok, Claude, or ChatGPT, plus a custom plugin, drafts the reply and books the time</li>
                <li><span>Outcome</span>A person still takes the conversation</li>
              </ol>
            ) : (
              <ol>
                <li><span>Waiting</span>The lead waits</li>
                <li><span>Stuck</span>The inbox sits, and the same details get copied by hand</li>
                <li><span>If remembered</span>The follow-up happens only if someone remembers</li>
              </ol>
            )}
          </div>
          <a href="#book" className="pv-cta" data-cta="hero">Schedule a Consultation →</a>
        </section>
        <section className="pv-c-auto" id="automations">
          <h2>What changes when it runs.</h2>
          <div className="pv-c-cols">
            <article>
              <p className="pv-eye">Before</p>
              <p>Missed calls, slow replies, quotes waiting in the inbox, and tools that do not talk to each other.</p>
            </article>
            <article>
              <p className="pv-eye">After</p>
              <p>A trigger starts the path. The assistant and a custom plugin do the repeated step. The outcome is a reply, a booking, or an updated job.</p>
            </article>
          </div>
        </section>
        <section className="pv-c-work" id="work">
          <p className="pv-eye">Client spotlight</p>
          <h2>{cs.brand}</h2>
          <p className="pv-lead">{cs.summary}</p>
          <a className="pv-c-stage" href={cs.url} target="_blank" rel="noopener">
            <img src={cs.shot} alt={`${cs.brand} website`} width="1200" height="750"/>
          </a>
          <div className="pv-c-strip">
            {CASE_STUDIES.map((item, n) => (
              <button key={item.slug} type="button" className={n === work ? "is-on" : ""} onMouseEnter={() => setWork(n)} onClick={() => setWork(n)}>{item.brand}</button>
            ))}
          </div>
        </section>
        <section className="pv-c-services" id="services">
          <p className="pv-eye">Services</p>
          <div className="pv-c-index">
            {PREVIEW_SERVICES.map((s, n) => (
              <a key={s.t} href={s.h} className={n === svc ? "is-on" : ""} onMouseEnter={() => setSvc(n)} onFocus={() => setSvc(n)}>
                <strong>{s.t}</strong>
                {n === svc ? <span>{s.d}</span> : null}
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
          <ConsultForm formId="preview-c"/>
        </section>
      </main>
      <nav className="pv-dock" aria-label="Preview sections">
        {[["overview", "Overview"], ["automations", "Automations"], ["work", "Work"], ["services", "Services"], ["book", "Book"]].map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "is-on" : ""}>{label}</a>
        ))}
      </nav>
    </div>
  );
}

mountPage(<PreviewC/>);
