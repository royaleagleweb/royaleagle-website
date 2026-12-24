// Homepage canvas: luminous royal-blue and violet particle sculptures.
// Self-contained 2D canvas. No external libraries.

function ShowcaseCanvas({ mode }) {
  const ref = React.useRef(null);
  const modeRef = React.useRef(mode);
  modeRef.current = mode;

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let w = 0, h = 0, dpr = 1, raf = 0, t0 = performance.now();
    let running = true;

    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.15 + 0.2, a: Math.random() * 0.45 + 0.12,
    }));
    const ribbon = Array.from({ length: 1800 }, () => ({
      u: Math.random(), v: Math.random() * 2 - 1, k: Math.random(), px: 0, py: 0, primed: false,
    }));
    const nebula = Array.from({ length: 520 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() * 1.8 + 0.35, p: Math.random() * Math.PI * 2,
    }));
    const depth = Array.from({ length: 380 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() * 1.6 + 0.3,
    }));
    const helix = Array.from({ length: 980 }, () => ({
      t: Math.random(), arm: Math.random() > 0.5 ? 1 : -1, k: Math.random(), r: Math.random(),
    }));
    const aurora = Array.from({ length: 1200 }, () => ({
      u: Math.random(), v: Math.random() * 2 - 1, k: Math.random(), layer: Math.random(),
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(x, y, z, rotY, rotX) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      let X = x * cy - z * sy;
      let Z = x * sy + z * cy;
      let Y = y * cx - Z * sx;
      Z = y * sx + Z * cx;
      const f = 1.18 / (1.18 + Z);
      return { x: w * 0.5 + X * f * h * 0.94, y: h * 0.5 + Y * f * h * 0.94, f, z: Z };
    }

    function glow(x, y, r, color, a) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color.replace("ALPHA", String(a)));
      g.addColorStop(1, color.replace("ALPHA", "0"));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function wash(cx, cy, inner, outer) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(cx, cy, 16, cx, cy, outer);
      g.addColorStop(0, inner);
      g.addColorStop(0.42, "rgba(59, 130, 246, 0.10)");
      g.addColorStop(1, "rgba(5, 7, 17, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    function drawStars() {
      for (const s of stars) {
        ctx.fillStyle = `rgba(191, 219, 254, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawRibbon(time) {
      const rotY = -0.18 + (pointer.x - 0.5) * 0.5;
      const rotX = 0.12 + (pointer.y - 0.5) * 0.26;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.74, h * 0.40, Math.min(w, h) * 0.42, "rgba(59, 130, 246, ALPHA)", 0.34);
      glow(w * 0.80, h * 0.30, Math.min(w, h) * 0.2, "rgba(167, 139, 250, ALPHA)", 0.28);
      for (const p of ribbon) {
        const flare = 0.35 + Math.sin(p.u * Math.PI) * 0.65;
        const wave = Math.sin(p.u * 6.4 + time * 0.72 + p.v * 1.6);
        const x = 0.16 + p.u * 0.72 + p.v * 0.11 * flare + wave * 0.028;
        const y = -0.46 + p.u * 0.98 + Math.sin(p.u * 3.2 + time * 0.38) * 0.08 + p.v * 0.05;
        const z = Math.cos(p.v * 1.7) * 0.2 * flare + wave * 0.06;
        const q = project(x, y, z, rotY, rotX);
        const a = 0.22 + q.f * 0.74;
        if (p.primed && !reduce) {
          ctx.strokeStyle = p.k > 0.7 ? `rgba(167, 139, 250, ${a * 0.38})` : `rgba(96, 165, 250, ${a * 0.32})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
        p.px = q.x; p.py = q.y; p.primed = true;
        if (p.k > 0.88) glow(q.x, q.y, 7 * q.f, p.k > 0.94 ? "rgba(196, 181, 253, ALPHA)" : "rgba(96, 165, 250, ALPHA)", a * 0.55);
        ctx.fillStyle = p.k > 0.78 ? `rgba(221, 214, 254, ${a})` : `rgba(147, 197, 253, ${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.k > 0.93 ? 2.3 : 1.25) * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawNebula(time) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.62, h * 0.48, Math.min(w, h) * 0.42, "rgba(124, 58, 237, ALPHA)", 0.16);
      glow(w * 0.38, h * 0.4, Math.min(w, h) * 0.28, "rgba(59, 130, 246, ALPHA)", 0.14);
      for (const p of nebula) {
        const y = (p.y + time * 0.018 * (0.25 + p.z)) % 1;
        const x = p.x + Math.sin(time * 0.28 + p.p) * 0.012;
        const a = 0.12 + p.z * 0.5;
        ctx.fillStyle = p.z > 0.62 ? `rgba(167, 139, 250, ${a})` : `rgba(96, 165, 250, ${a})`;
        ctx.beginPath();
        ctx.arc(x * w, y * h, p.s * (0.7 + p.z), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawDepth(time) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.7, h * 0.46, Math.min(w, h) * 0.36, "rgba(59, 130, 246, ALPHA)", 0.18);
      glow(w * 0.28, h * 0.62, Math.min(w, h) * 0.22, "rgba(124, 58, 237, ALPHA)", 0.12);
      for (const p of depth) {
        const y = (p.y + time * 0.03 * (0.2 + p.z)) % 1;
        const x = (p.x + Math.sin(time * 0.22 + p.z * 6) * 0.01 + 1) % 1;
        const a = 0.14 + p.z * 0.48;
        ctx.fillStyle = p.z > 0.7 ? `rgba(196, 181, 253, ${a})` : `rgba(96, 165, 250, ${a})`;
        ctx.beginPath();
        ctx.arc(x * w, y * h, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawHelix(time) {
      const rotY = time * 0.28 + (pointer.x - 0.5) * 0.35;
      const rotX = 0.42 + (pointer.y - 0.5) * 0.18;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.translate(-w * 0.22, h * 0.08);
      glow(w * 0.5, h * 0.52, Math.min(w, h) * 0.28, "rgba(59, 130, 246, ALPHA)", 0.22);
      glow(w * 0.5, h * 0.46, Math.min(w, h) * 0.12, "rgba(167, 139, 250, ALPHA)", 0.2);
      for (const p of helix) {
        const spin = p.t * Math.PI * 7 + time * 0.55;
        const radius = 0.08 + p.r * 0.16;
        const x = Math.cos(spin) * radius * p.arm;
        const z = Math.sin(spin) * radius;
        const y = -0.38 + p.t * 0.78;
        const q = project(x, y, z, rotY, rotX);
        const a = 0.2 + q.f * 0.7;
        ctx.fillStyle = p.k > 0.55 ? `rgba(167, 139, 250, ${a})` : `rgba(96, 165, 250, ${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.k > 0.9 ? 2 : 1.15) * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawAurora(time) {
      const rotY = (pointer.x - 0.5) * 0.32;
      const rotX = 0.18 + (pointer.y - 0.5) * 0.16;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.5, h * 0.58, Math.min(w, h) * 0.46, "rgba(59, 130, 246, ALPHA)", 0.2);
      glow(w * 0.62, h * 0.4, Math.min(w, h) * 0.22, "rgba(124, 58, 237, ALPHA)", 0.18);
      for (const p of aurora) {
        const wave = Math.sin(p.u * 5.6 + time * 0.5 + p.layer * 4);
        const x = -0.7 + p.u * 1.4;
        const y = 0.08 + p.v * 0.16 + wave * 0.08 + p.layer * 0.06;
        const z = Math.cos(p.v + p.layer) * 0.28 + wave * 0.05;
        const q = project(x, y, z, rotY, rotX);
        const a = 0.16 + q.f * 0.62;
        ctx.fillStyle = p.k > 0.58 ? `rgba(167, 139, 250, ${a})` : `rgba(96, 165, 250, ${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.k > 0.92 ? 2 : 1.15) * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      const time = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#050711";
      ctx.fillRect(0, 0, w, h);
      wash(w * 0.82, h * 0.08, "rgba(96, 165, 250, 0.18)", h * 0.9);
      drawStars();
      const t = reduce ? 0.35 : time;
      const modeNow = modeRef.current;
      if (modeNow === "ribbon") drawRibbon(t);
      else if (modeNow === "helix") drawHelix(t);
      else if (modeNow === "aurora") drawAurora(t);
      else if (modeNow === "depth") drawDepth(t);
      else drawNebula(t);
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    function onMove(e) {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    }
    function onVis() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduce) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    resize();
    frame(performance.now());
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="rx-canvas" aria-hidden="true"></canvas>;
}

Object.assign(window, { ShowcaseCanvas });
