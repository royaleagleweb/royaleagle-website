const PREVIEW_BOTTLENECKS = [
  { id: "leads", label: "Missed Leads & Slow Follow-Ups", trigger: "A form or a missed call comes in", action: "Grok, Claude, or ChatGPT drafts the reply through a custom plugin", outcome: "The lead gets an answer and a booking step" },
  { id: "inbox", label: "Inbox & Scheduling Overload", trigger: "Email, quotes, and calendar requests pile up", action: "A custom automation sorts the request and drafts the next step", outcome: "The owner sees what needs a person" },
  { id: "plugins", label: "Disconnected Tools / Need Custom Plugins", trigger: "The same details get copied between tools", action: "A custom plugin connects the tools the team already uses", outcome: "The job runs in one path" },
  { id: "site", label: "Site & Marketing Not Converting", trigger: "A visitor lands and leaves", action: "The page, the follow-up, and the email step are wired together", outcome: "The visit can become a booked consultation" },
];

const PREVIEW_SERVICES = [
  { t: "Automations, Custom Plugins & Workflows", d: "A repeated job leaves the desk and runs as a workflow, with a plugin where the tools do not talk.", h: "/ai-services" },
  { t: "Grok, Claude & ChatGPT Business Integration", d: "The assistant the business already uses sits inside the inbox, the form, and the follow-up.", h: "/ai-services" },
  { t: "Fractional CMO & CTO", d: "Someone owns the plan, the vendors, and the next decision.", h: "/consulting" },
  { t: "Email Marketing Systems", d: "The follow-up email goes out after the visit, not when someone remembers.", h: "/email-marketing" },
  { t: "Marketing & Growth", d: "The path from first visit to a booked consultation gets shorter.", h: "/services" },
  { t: "Custom Websites & Redesigns", d: "The site carries the offer, the form, and the next step.", h: "/web-design" },
];

function previewReduce() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function PreviewSwitch({ current }) {
  const items = [
    { id: "v15", href: "/", label: "v15" },
    { id: "a", href: "/preview-a", label: "Layout A" },
    { id: "b", href: "/preview-b", label: "Layout B" },
    { id: "c", href: "/preview-c", label: "Layout C" },
  ];
  return (
    <nav className="pv-switch" aria-label="Layout previews">
      {items.map(item => (
        <a key={item.id} href={item.href} className={item.id === current ? "is-on" : ""}>{item.label}</a>
      ))}
    </nav>
  );
}

function PreviewCanvas({ tone }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = previewReduce();
    let w = 0, h = 0, raf = 0, t0 = performance.now();
    const pointer = { x: 0.5, y: 0.5 };
    const colors = tone === "amber"
      ? ["rgba(251, 191, 36, 0.55)", "rgba(129, 140, 248, 0.45)"]
      : tone === "teal"
        ? ["rgba(45, 212, 191, 0.5)", "rgba(167, 139, 250, 0.45)"]
        : ["rgba(56, 189, 248, 0.55)", "rgba(96, 165, 250, 0.4)"];
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame(now) {
      const t = reduce ? 0.4 : (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 3; i++) {
        const x = w * (0.3 + i * 0.22) + Math.sin(t * 0.4 + i) * 40 + (pointer.x - 0.5) * 30;
        const y = h * (0.35 + i * 0.08) + Math.cos(t * 0.35 + i) * 24;
        const g = ctx.createRadialGradient(x, y, 10, x, y, Math.min(w, h) * 0.38);
        g.addColorStop(0, colors[i % 2]);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      if (tone === "teal") {
        ctx.lineWidth = 18;
        ctx.strokeStyle = colors[0];
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y = h * 0.58 + Math.sin(x * 0.008 + t * 0.7) * 46 + Math.sin(x * 0.018 - t * 0.45) * 18;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.lineWidth = 8;
        ctx.strokeStyle = colors[1];
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y = h * 0.64 + Math.cos(x * 0.01 + t * 0.55) * 34;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.globalAlpha = 0.7;
        for (let i = 0; i < 42; i++) {
          const px = (Math.sin(i * 12.2 + t * 0.3) * 0.5 + 0.5) * w;
          const py = (Math.cos(i * 7.7 + t * 0.22) * 0.5 + 0.5) * h;
          ctx.fillStyle = i % 2 ? colors[0] : colors[1];
          ctx.beginPath();
          ctx.arc(px, py, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tone === "cyan") {
        ctx.globalAlpha = 0.28;
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.ellipse(w * 0.72, h * 0.38, 90 + i * 38, 36 + i * 16, t * 0.15 + i * 0.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = colors[0];
      ctx.lineWidth = 1;
      for (let row = 0; row < 8; row++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 16) {
          const y = h * 0.62 + row * 10 + Math.sin(x * 0.012 + t * 0.8 + row) * 16;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = 0.18;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    function onMove(e) {
      pointer.x = e.clientX / Math.max(1, window.innerWidth);
      pointer.y = e.clientY / Math.max(1, window.innerHeight);
    }
    resize();
    frame(performance.now());
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [tone]);
  return <canvas ref={ref} className="pv-canvas" aria-hidden="true"></canvas>;
}

function ConsultForm({ formId }) {
  const [fields, setFields] = React.useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState("");
  function validate() {
    const e = {};
    if (fields.name.trim().length < 2) e.name = "Add your name.";
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim());
    const digits = fields.phone.replace(/\D/g, "");
    if (!emailOk && digits.length < 7) e.email = "Add an email or a phone number we can reply to.";
    if (!fields.message.trim()) e.message = "Tell us what you need help with.";
    return e;
  }
  async function onSubmit(ev) {
    ev.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true); setError("");
    try {
      const res = await fetch("https://formsubmit.co/ajax/roy@royaleagleweb.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `Consultation from ${fields.name} — Royal Eagle`, ...fields }),
      });
      const result = await res.json();
      setSending(false);
      if (result.success) {
        setSent(true);
        if (typeof trackEvent === "function") trackEvent("form_submit", { form: formId });
      } else setError("Something went wrong. Call or text 754-233-4037.");
    } catch (err) {
      setSending(false);
      setError("Something went wrong. Call or text 754-233-4037.");
    }
  }
  if (sent) return <p className="pv-sent" role="status">Message received. We'll reply within one business day.</p>;
  return (
    <form className="pv-form" onSubmit={onSubmit} noValidate>
      <label>Name<input name="name" autoComplete="name" value={fields.name} onChange={e => setFields({ ...fields, name: e.target.value })}/></label>
      {errors.name ? <span className="pv-err">{errors.name}</span> : null}
      <label>Email<input name="email" type="email" autoComplete="email" value={fields.email} onChange={e => setFields({ ...fields, email: e.target.value })}/></label>
      {errors.email ? <span className="pv-err">{errors.email}</span> : null}
      <label>Phone<input name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={e => setFields({ ...fields, phone: e.target.value })}/></label>
      <label>What you need help with<textarea name="message" rows="3" value={fields.message} onChange={e => setFields({ ...fields, message: e.target.value })}></textarea></label>
      {errors.message ? <span className="pv-err">{errors.message}</span> : null}
      {error ? <p className="pv-err">{error}</p> : null}
      <button className="pv-cta" type="submit" data-cta={formId} disabled={sending}>{sending ? "Sending…" : "Schedule a Consultation →"}</button>
    </form>
  );
}

function hostOf(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function PreviewDiagram({ item }) {
  return (
    <div className="pv-diagram" key={item.id}>
      <div className="pv-node">
        <span>Trigger</span>
        <strong>{item.trigger}</strong>
      </div>
      <div className="pv-wire" aria-hidden="true"><i></i></div>
      <div className="pv-node is-core">
        <span>Grok, Claude, ChatGPT + custom plugin</span>
        <strong>{item.action}</strong>
      </div>
      <div className="pv-wire" aria-hidden="true"><i></i></div>
      <div className="pv-node">
        <span>Outcome</span>
        <strong>{item.outcome}</strong>
      </div>
    </div>
  );
}

function PreviewArchitecture({ item }) {
  return (
    <div className="pv-arch" key={item.id}>
      <div className="pv-arch-ops" aria-hidden="true">
        <span>Forms</span>
        <span>Inbox</span>
        <span>Calendar</span>
      </div>
      <svg className="pv-arch-wires" viewBox="0 0 420 54" aria-hidden="true">
        <path d="M40 4 C40 28, 210 18, 210 50"/>
        <path d="M210 4 C210 22, 210 32, 210 50"/>
        <path d="M380 4 C380 28, 210 18, 210 50"/>
      </svg>
      <div className="pv-arch-core">
        <b>Grok</b>
        <b>Claude</b>
        <b>ChatGPT</b>
        <em>Custom plugin</em>
      </div>
      <p className="pv-arch-copy"><span>Trigger</span>{item.trigger}</p>
      <p className="pv-arch-copy"><span>Wired in</span>{item.action}</p>
      <p className="pv-arch-copy"><span>Outcome</span>{item.outcome}</p>
    </div>
  );
}

function scrollPreviewBook(event) {
  const stage = document.querySelector(".pv-b-stage");
  const book = document.getElementById("book");
  if (!book) return;
  if (stage && window.innerWidth > 900) {
    event.preventDefault();
    stage.scrollTo({ top: book.offsetTop - 28, behavior: previewReduce() ? "auto" : "smooth" });
  }
}

Object.assign(window, { PREVIEW_BOTTLENECKS, PREVIEW_SERVICES, PreviewSwitch, PreviewCanvas, ConsultForm, PreviewDiagram, PreviewArchitecture, scrollPreviewBook, hostOf, previewReduce });
