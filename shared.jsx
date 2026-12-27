// Shared chrome — mega-menu nav + sitemap footer + page shell

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "atelier"
}/*EDITMODE-END*/;

const ATELIER = { bg: "#FFFFFF", bg2: "#FFFFFF", surface: "#FFFFFF", ink: "#111111", inkDim: "#4A4A4A", gold: "#111111", goldHi: "#111111", accent: "#1A2744", line: "rgba(17,17,17,0.12)" };

const PALETTES = {
  atelier: ATELIER,
  light: ATELIER,
  midnight: ATELIER,
  obsidian: ATELIER,
  imperial: ATELIER,
};

function applyPalette(p, name) {
  const r = document.documentElement;
  if (name) r.setAttribute('data-pal', name);
  Object.entries({ '--bg': p.bg, '--bg2': p.bg2, '--surface': p.surface, '--ink': p.ink, '--ink-dim': p.inkDim, '--gold': p.gold, '--gold-hi': p.goldHi, '--accent': p.accent, '--accent-hi': '#111111', '--line': p.line }).forEach(([k, v]) => r.style.setProperty(k, v));
}

const EagleCrest = ({ size = 280, glow = false }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} style={{ filter: glow ? `drop-shadow(0 0 24px var(--gold))` : 'none' }}>
    <defs><linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--gold-hi)"/><stop offset="100%" stopColor="var(--gold)"/></linearGradient></defs>
    <circle cx="100" cy="100" r="92" fill="none" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.4"/>
    <circle cx="100" cy="100" r="86" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5" opacity="0.3"/>
    <g fill="url(#goldGrad)">
      <path d="M100 38 L94 48 L88 46 L92 54 L86 58 L96 62 L100 70 L104 62 L114 58 L108 54 L112 46 L106 48 Z"/>
      <path d="M100 70 L92 82 L96 110 L100 130 L104 110 L108 82 Z"/>
      <path d="M92 82 L60 70 L40 80 L36 96 L52 92 L46 106 L62 100 L58 116 L74 108 L72 122 L88 112 L96 110 Z" opacity="0.95"/>
      <path d="M108 82 L140 70 L160 80 L164 96 L148 92 L154 106 L138 100 L142 116 L126 108 L128 122 L112 112 L104 110 Z" opacity="0.95"/>
      <path d="M96 130 L88 154 L100 146 L112 154 L104 130 Z"/>
    </g>
  </svg>
);

const EagleMark = () => (
  <svg viewBox="0 0 40 40" width="28" height="28" aria-hidden="true">
    <g fill="#0A5CFF">
      <path d="M20 6 L17 11 L22 12 L20 16 L25 17 L20 22 L26 21 L24 26 L20 25 L16 26 L14 21 L20 22 L15 17 L20 16 L18 12 L23 11 Z" transform="scale(1.2) translate(-3 -2)"/>
    </g>
  </svg>
);

function BrandLockup() {
  return (
    <span className="brand-lockup">
      <span className="brand-name">Royal Eagle Web</span>
    </span>
  );
}

const NAV_LINKS = [
  {
    t: "Services",
    h: "/services",
    keys: ["services", "service", "consulting", "ai-services", "email-marketing", "web-design", "wordpress", "contractor-websites", "yacht-websites"],
    children: [
      { t: "All services", h: "/services" },
      { t: "AI services", h: "/ai-services" },
      { t: "Consulting", h: "/consulting" },
      { t: "Email marketing", h: "/email-marketing" },
      { t: "Web design", h: "/web-design" },
      { t: "WordPress", h: "/wordpress" },
      { t: "Contractor websites", h: "/contractor-websites" },
      { t: "Yacht websites", h: "/yacht-websites" },
    ],
  },
  { t: "Work", h: "/work", keys: ["work", "case-studies", "portfolio"] },
  { t: "About", h: "/about", keys: ["about", "our-story", "team"] },
  { t: "Process", h: "/#process", keys: ["process"] },
  { t: "Contact", h: "/contact", keys: ["contact"] },
];

function trackEvent(name, params) {
  try {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  } catch (e) {}
}

function Nav({ active }) {
  const [open, setOpen] = React.useState(false);
  const [condensed, setCondensed] = React.useState(false);
  const [pulse, setPulse] = React.useState(false);
  const [section, setSection] = React.useState("");
  const pulsed = React.useRef(false);
  React.useEffect(() => {
    document.body.classList.toggle("nav-lock", open);
    return () => document.body.classList.remove("nav-lock");
  }, [open]);
  React.useEffect(() => {
    const onScroll = () => {
      setCondensed(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const hero = document.querySelector(".v7-hero, .v5-hero, .page-hero");
    let obs;
    if (hero) {
      obs = new IntersectionObserver(([entry]) => {
        if (!pulsed.current && !entry.isIntersecting && window.scrollY > 80) {
          pulsed.current = true;
          setPulse(true);
        }
      }, { threshold: 0 });
      obs.observe(hero);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (obs) obs.disconnect();
    };
  }, []);
  React.useEffect(() => {
    if (!document.querySelector(".v8-hero")) return;
    const names = { work: "work", process: "process", about: "about", talk: "contact" };
    const watched = Object.keys(names).map(id => document.getElementById(id)).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setSection(names[entry.target.id]); });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    watched.forEach(el => spy.observe(el));
    return () => spy.disconnect();
  }, []);
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <nav className={`site-nav${condensed ? " is-condensed" : ""}`} aria-label="Primary">
        <div className="site-nav-inner">
          <a href="/" className="brand">
            <EagleMark/>
            <BrandLockup/>
          </a>
          <div className="site-nav-links">
            {NAV_LINKS.map(l => (
              <div key={l.t} className={l.children ? "site-nav-item has-drop" : "site-nav-item"}>
                <a href={l.h} className={`site-nav-top${l.keys.includes(active) ? " is-active" : ""}${section && section === ({ Work: "work", Process: "process", About: "about", Contact: "contact" }[l.t]) ? " is-section" : ""}`} aria-current={l.keys.includes(active) ? "page" : undefined}>{l.t}</a>
                {l.children && (
                  <div className="site-nav-drop">
                    {l.children.map(c => (
                      <a key={c.h} href={c.h}>{c.t}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <a href="/contact?interest=consultation" className={`site-nav-cta${pulse ? " is-pulse" : ""}`} data-cta="header">Schedule a Consultation</a>
          <button
            type="button"
            className={`nav-burger ${open ? "is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <span></span>
          </button>
        </div>
      </nav>
      <div className={`nav-drawer ${open ? "is-open" : ""}`} hidden={!open}>
        {NAV_LINKS.flatMap(l => l.children ? l.children : [{ t: l.t, h: l.h }]).map(l => (
          <a key={l.t} href={l.h} onClick={() => setOpen(false)}>{l.t}</a>
        ))}
        <a href="/contact?interest=consultation" className="nav-drawer-call" data-cta="header" onClick={() => setOpen(false)}>Schedule a Consultation</a>
        <a href="tel:+17542334037" className="nav-drawer-phone" data-cta="call" onClick={() => setOpen(false)}>Call 754-233-4037</a>
        <a href="sms:+17542334037" className="nav-drawer-phone" data-cta="text" onClick={() => setOpen(false)}>Text 754-233-4037</a>
      </div>
    </>
  );
}

function Footer() {
  const cols = [
    { title: "Practice", links: [
      { t: "Work", h: "/work" },
      { t: "About", h: "/about" },
      { t: "Consulting", h: "/consulting" },
      { t: "Contact", h: "/contact" },
      { t: "FAQ", h: "/faq" },
    ]},
    { title: "Services", links: [
      { t: "All services", h: "/services" },
      { t: "AI services", h: "/ai-services" },
      { t: "Email marketing", h: "/email-marketing" },
      { t: "Web design", h: "/web-design" },
      { t: "WordPress", h: "/wordpress" },
      { t: "Contractor websites", h: "/contractor-websites" },
      { t: "Yacht websites", h: "/yacht-websites" },
    ]},
    { title: "AI areas", links: [
      { t: "AI services", h: "/ai-services" },
      { t: "Fort Lauderdale", h: "/ai-consulting-fort-lauderdale" },
      { t: "Miami", h: "/ai-consulting-miami" },
      { t: "Boca Raton", h: "/ai-consulting-boca-raton" },
      { t: "Lauderhill automation", h: "/ai-automation-lauderhill" },
    ]},
    { title: "More", links: [
      { t: "Testimonials", h: "/testimonials" },
      { t: "Pricing", h: "/pricing" },
      { t: "Where we work", h: "/locations" },
      { t: "Sitemap", h: "/sitemap" },
      { t: "Privacy", h: "/legal?s=privacy" },
      { t: "Terms", h: "/legal?s=terms" },
    ]},
  ];
  return (
    <footer className="site-foot">
      <div className="site-foot-grid">
        <div className="site-foot-brand">
          <a href="/" className="brand">
            <EagleMark/>
            <BrandLockup/>
          </a>
          <p>Royal Eagle Web, since 2014. Rated 5.0 on Google.</p>
          <a className="site-foot-cta" href="/contact?interest=consultation" data-cta="footer">Schedule a Consultation</a>
          <address>
            <a href="https://share.google/idV4zjUrBGsrRtZ19" target="_blank" rel="noopener">4440 Inverrary Blvd<br/>Lauderhill, FL 33319</a>
            <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" data-cta="text">Text 754-233-4037</a>
            <a href="mailto:roy@royaleagleweb.com">roy@royaleagleweb.com</a>
            <span>Mon–Fri, 9–6 ET</span>
          </address>
        </div>
        {cols.map(col => (
          <nav key={col.title} className="site-foot-col" aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(l => (
                <li key={l.h}><a href={l.h}>{l.t}</a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="site-foot-legal">
        <span>© 2026 Royal Eagle</span>
        <a href="/legal?s=privacy">Privacy</a>
        <a href="/legal?s=terms">Terms</a>
        <a href="/sitemap">Sitemap</a>
      </div>
    </footer>
  );
}

function PageHero({ kicker, title, sub, eyebrow, actions }) {
  return (
    <section className="page-hero">
      <div className="hero-bg">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
      </div>
      <div className="page-hero-inner">
        {eyebrow && <div className="page-hero-eyebrow">{eyebrow}</div>}
        <div className="kicker"><span className="kicker-dot"></span>{kicker}</div>
        <h1 className="page-hero-title" dangerouslySetInnerHTML={{ __html: title }}></h1>
        <p className="page-hero-sub">{sub}</p>
        {actions}
      </div>
    </section>
  );
}

function CTA({ title = "Ready to grow? Let's talk.", sub = "Tell us what you need. The first conversation is free.", primary = "Schedule a Consultation", photo = null } = {}) {
  return (
    <section className="section cta">
      <div className={photo ? "cta-card cta-has-photo" : "cta-card"}>
        {photo && <img className="cta-photo" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy"/>}
        <div>
          <div className="cta-eagle"><EagleCrest size={120} glow={false}/></div>
          <div className="kicker kicker-center"><span className="kicker-dot"></span>Royal Eagle Web</div>
          <h2 className="cta-title" dangerouslySetInnerHTML={{ __html: title }}></h2>
          <p className="cta-sub">{sub}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
            <a href="/contact?interest=consultation" className="btn btn-gold" data-cta="schedule">{primary}</a>
            <a href="tel:+17542334037" className="btn btn-ghost" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" className="btn btn-ghost" data-cta="text">Text 754-233-4037</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Read ?s= query param helper
function getSlug() {
  const p = new URLSearchParams(window.location.search);
  return p.get('s') || p.get('slug') || '';
}

// ---- Floating "Talk to us" widget — appears on every page ----
function FloatingCTA() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!scrolled) return null;
  return (
    <div className={`fcta ${open ? 'fcta-open' : ''}`}>
      {open && (
        <div className="fcta-panel">
          <div className="fcta-head">
            <div className="fcta-avatars fcta-avatars-mark">
              <EagleMark/>
            </div>
            <button className="fcta-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
          </div>
          <div className="fcta-greeting">
            <strong>Royal Eagle, since 2014.</strong> Ask anything — we answers the phone and the inbox.
          </div>
          <div className="fcta-actions">
            <a href="tel:+17542334037" className="fcta-action" data-cta="call">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 5c0 9.4 6.6 16 16 16 1.5 0 2-.7 2-2v-3c0-.6-.4-1-1-1l-3.5-.5c-.4 0-.8.2-1 .6L14 17c-3-1.4-5.6-4-7-7l1.9-1.5c.4-.2.6-.6.6-1L9 4c0-.6-.4-1-1-1H5c-1.3 0-2 .5-2 2z" stroke="currentColor" strokeWidth="1.5"/></svg>
              <div>
                <div className="fcta-action-t">Call us</div>
                <div className="fcta-action-s">754-233-4037</div>
              </div>
            </a>
            <a href="sms:+17542334037" className="fcta-action" data-cta="text">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              <div>
                <div className="fcta-action-t">Text us</div>
                <div className="fcta-action-s">754-233-4037</div>
              </div>
            </a>
            <a href="mailto:roy@royaleagleweb.com" className="fcta-action">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 8l9 6 9-6M3 7h18v10c0 1-.4 1.4-1.4 1.4H4.4C3.4 18.4 3 18 3 17z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              <div>
                <div className="fcta-action-t">Email us</div>
                <div className="fcta-action-s">roy@royaleagleweb.com</div>
              </div>
            </a>
            <a href="/contact?interest=consultation" className="fcta-action fcta-action-primary" data-cta="schedule">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              <div>
                <div className="fcta-action-t">Send a project brief</div>
                <div className="fcta-action-s">Reply within 1 business day</div>
              </div>
            </a>
          </div>
          <div className="fcta-foot">
            <span className="kicker-dot"></span>
            <span>A person replies — usually the same day</span>
          </div>
        </div>
      )}
      <button className="fcta-btn" onClick={() => setOpen(!open)} aria-label="Talk to us">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M6 18l12-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
            <span>Talk to us</span>
            <span className="fcta-pulse"></span>
          </>
        )}
      </button>
    </div>
  );
}

// ---- Mid-page inline CTA strip — drop between sections ----
function CTAStrip({ variant = "default", heading, sub, primary, secondary, primaryHref = "/contact", secondaryHref = "/pricing" }) {
  return (
    <section className={`cta-strip cta-strip-${variant}`}>
      <div className="cta-strip-inner">
        <div className="cta-strip-text">
          <h3>{heading}</h3>
          {sub && <p>{sub}</p>}
        </div>
        <div className="cta-strip-actions">
          <a href={primaryHref} className="btn btn-gold" data-cta="schedule">{primary || "Schedule a consultation"}</a>
          {secondary && <a href={secondaryHref} className="btn btn-ghost">{secondary}</a>}
        </div>
      </div>
    </section>
  );
}

// ---- Inline "ask a human" callout — drop mid-content in long pages ----
function MeetYourLead({ name = "Royal Eagle", role = "Royal Eagle Web", quote = "Send a note and you'll hear back from us — not a chatbot — within one business day." }) {
  return (
    <aside className="meet-lead">
      <figure className="ml-photo ml-photo-mark">
        <EagleMark/>
      </figure>
      <div className="ml-body">
        <div className="kicker"><span className="kicker-dot"></span>Skip the form — talk to a human</div>
        <p className="ml-quote">"{quote}"</p>
        <div className="ml-meta">
          <div>
            <div className="ml-name">{name}</div>
            <div className="ml-role">{role}</div>
          </div>
          <div className="ml-actions">
            <a href="tel:+17542334037" className="ml-action" data-cta="call">Call 754-233-4037</a>
            <a href="sms:+17542334037" className="ml-action" data-cta="text">Text 754-233-4037</a>
            <a href="mailto:roy@royaleagleweb.com" className="ml-action">✉ roy@royaleagleweb.com</a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function WorkCard({ cs, index }) {
  const n = String((index ?? 0) + 1).padStart(2, "0");
  return (
    <a href={cs.url} target="_blank" rel="noopener" className="re-card" style={{ "--brand-color": cs.color }}>
      <div className="re-card-shot">
        {cs.shot
          ? <img src={cs.shot} alt={`${cs.brand} live website`} loading="lazy"/>
          : <div className="re-card-shot-fallback">{cs.brand}</div>}
      </div>
      <div className="re-card-body">
        <span className="re-card-num">{n}</span>
        <div className="re-card-copy">
          <h3 className="re-card-brand">{cs.brand}</h3>
          <p className="re-card-sum">{cs.summary}</p>
          <span className="re-card-visit">Visit →</span>
        </div>
      </div>
    </a>
  );
}

function Counter({ to, prefix = "", suffix = "", decimals = 0 }) {
  const formatted = decimals > 0 ? Number(to).toFixed(decimals) : Math.round(to).toLocaleString();
  return <span>{prefix}{formatted}{suffix}</span>;
}

function StartNudge() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    try { if (localStorage.getItem("re-nudge-dismiss") === "1") return; } catch (e) {}
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 200 && window.scrollY / max > 0.5) {
        try { localStorage.setItem("re-nudge-dismiss", "1"); } catch (e) {}
        setShow(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <aside className="v6-nudge" role="dialog" aria-label="Two questions">
      <p>Not sure where to start? Answer 2 questions.</p>
      <a href="/#where" data-cta="nudge">Answer 2 questions</a>
      <button type="button" onClick={() => { try { localStorage.setItem("re-nudge-dismiss", "1"); } catch (e) {} setShow(false); }}>Not now</button>
    </aside>
  );
}

function PageShell({ active, children }) {
  React.useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest && e.target.closest("[data-cta]");
      if (el) trackEvent("cta_click", { cta: el.getAttribute("data-cta") });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  React.useEffect(() => { applyPalette(PALETTES.atelier, "atelier"); }, []);
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress/>
      <CustomCursor/>
      <Nav active={active}/>
      <main id="main">{children}</main>
      <Footer/>
      <FloatingCTA/>
      <div className="re-mobile-bar">
        <a href="tel:+17542334037" data-cta="call">Call 754-233-4037</a>
        <a href="/contact?interest=consultation" data-cta="mobile-bar">Schedule a Consultation</a>
      </div>
      <StartNudge/>
    </>
  );
}

applyPalette(PALETTES.atelier, "atelier");

// Hydrate when #root was filled by scripts/prerender.cjs; otherwise mount fresh.
function mountPage(element) {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;
  if (rootEl.hasAttribute("data-prerender")) {
    ReactDOM.hydrateRoot(rootEl, element);
  } else {
    ReactDOM.createRoot(rootEl).render(element);
  }
}

Object.assign(window, { EagleCrest, EagleMark, Nav, Footer, PageHero, CTA, CTAStrip, MeetYourLead, FloatingCTA, WorkCard, Counter, PageShell, PALETTES, applyPalette, TWEAK_DEFAULTS, getSlug, mountPage, trackEvent });
