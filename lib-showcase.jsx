// Lightweight canvas particle field for the homepage showcase.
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

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + 0.2, a: Math.random() * 0.5 + 0.15,
    }));
    const gold = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.3, s: Math.random() * 0.15 + 0.04, p: Math.random() * Math.PI * 2,
    }));

    const wing = [];
    for (let i = 0; i < 1600; i++) {
      wing.push({ u: Math.random(), v: Math.random() * 2 - 1, k: Math.random() });
    }
    const field = Array.from({ length: 420 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() * 1.6 + 0.4,
    }));
    const stream = Array.from({ length: 260 }, () => ({
      x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() * 1.4 + 0.3,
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
      const f = 1.15 / (1.15 + Z);
      return { x: w * 0.5 + X * f * h * 0.92, y: h * 0.5 + Y * f * h * 0.92, f, z: Z };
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

    function drawRays() {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(w * 0.86, h * 0.02, 20, w * 0.7, h * 0.35, h * 0.85);
      g.addColorStop(0, "rgba(124,232,255,0.20)");
      g.addColorStop(0.35, "rgba(59,130,246,0.08)");
      g.addColorStop(1, "rgba(5,11,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    function drawStars(time) {
      for (const s of stars) {
        ctx.fillStyle = `rgba(186,230,253,${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of gold) {
        const y = (p.y + time * p.s * 0.02) % 1;
        ctx.fillStyle = "rgba(232,196,122,0.55)";
        ctx.beginPath();
        ctx.arc(p.x * w, y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawWing(time) {
      const rotY = (pointer.x - 0.5) * 0.55;
      const rotX = (pointer.y - 0.5) * 0.28;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.70, h * 0.46, Math.min(w, h) * 0.34, "rgba(124,232,255,ALPHA)", 0.28);
      glow(w * 0.74, h * 0.38, Math.min(w, h) * 0.16, "rgba(168,239,228,ALPHA)", 0.22);
      for (const p of wing) {
        const flare = Math.sin(p.u * Math.PI);
        const wave = Math.sin(p.u * 6.4 + time * 0.65 + p.v * 1.8);
        const x = 0.22 + flare * 0.20 + p.v * 0.20 * (0.45 + p.u) + wave * 0.04;
        const y = -0.40 + p.u * 0.95 + Math.sin(p.v * 3.2 + time * 0.45) * 0.035;
        const z = Math.cos(p.v * 1.4) * 0.22 * flare + wave * 0.06;
        const q = project(x, y, z, rotY, rotX);
        const a = 0.22 + q.f * 0.7;
        ctx.fillStyle = p.k > 0.78 ? `rgba(168,239,228,${a})` : `rgba(110,176,255,${a * 0.9})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.k > 0.92 ? 2.1 : 1.25) * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(124,232,255,0.10)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 22; i++) {
        const v = -1 + (i / 21) * 2;
        ctx.beginPath();
        for (let u = 0; u <= 1; u += 0.06) {
          const flare = Math.sin(u * Math.PI);
          const wave = Math.sin(u * 6.4 + time * 0.65 + v * 1.8);
          const x = 0.22 + flare * 0.20 + v * 0.20 * (0.45 + u) + wave * 0.04;
          const y = -0.40 + u * 0.95;
          const z = Math.cos(v * 1.4) * 0.22 * flare;
          const q = project(x, y, z, rotY, rotX);
          if (u === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawField(time, list, drift) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const p of list) {
        const y = (p.y + time * drift * (0.2 + p.z)) % 1;
        const x = p.x + Math.sin(time * 0.3 + p.z * 8) * 0.01;
        const a = 0.15 + p.z * 0.45;
        ctx.fillStyle = p.z > 0.7 ? `rgba(232,196,122,${a * 0.7})` : `rgba(124,232,255,${a})`;
        ctx.beginPath();
        ctx.arc(x * w, y * h, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawOrb(time) {
      const rotY = time * 0.35 + (pointer.x - 0.5) * 0.4;
      const rotX = 0.35 + (pointer.y - 0.5) * 0.2;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.5, h * 0.5, Math.min(w, h) * 0.22, "rgba(124,232,255,ALPHA)", 0.28);
      glow(w * 0.5, h * 0.5, Math.min(w, h) * 0.08, "rgba(255,255,255,ALPHA)", 0.35);
      const R = 0.22;
      for (let i = 0; i < 520; i++) {
        const phi = Math.acos(1 - 2 * (i + 0.5) / 520);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i + time * 0.15;
        const x = R * Math.sin(phi) * Math.cos(theta);
        const y = R * Math.cos(phi);
        const z = R * Math.sin(phi) * Math.sin(theta);
        const q = project(x, y, z, rotY, rotX);
        ctx.fillStyle = `rgba(168,239,228,${0.25 + q.f * 0.55})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1.2 * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        const tilt = 0.6 + ring * 0.45;
        for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.08) {
          const x = Math.cos(a) * (0.28 + ring * 0.04);
          const y = Math.sin(a) * (0.28 + ring * 0.04) * Math.cos(tilt);
          const z = Math.sin(a) * (0.28 + ring * 0.04) * Math.sin(tilt);
          const q = project(x, y, z, rotY + ring * 0.4, rotX);
          if (a === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = ring === 1 ? "rgba(99,102,241,0.45)" : "rgba(124,232,255,0.4)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawGlobe(time) {
      const rotY = time * 0.18;
      const rotX = 0.28;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      glow(w * 0.5, h * 0.52, Math.min(w, h) * 0.42, "rgba(232,196,122,ALPHA)", 0.12);
      const R = 0.46;
      for (let lat = -14; lat <= 14; lat++) {
        const phi = (lat / 14) * (Math.PI / 2) * 0.96;
        const rr = Math.cos(phi) * R;
        const y = Math.sin(phi) * R;
        const steps = Math.max(28, Math.round(78 * Math.max(0.25, Math.cos(phi))));
        for (let i = 0; i < steps; i++) {
          const theta = (i / steps) * Math.PI * 2;
          const x = rr * Math.cos(theta);
          const z = rr * Math.sin(theta);
          const q = project(x, y, z, rotY, rotX);
          if (q.z < -0.08) continue;
          const goldish = (i + lat) % 3 === 0;
          const a = 0.28 + q.f * 0.62;
          ctx.fillStyle = goldish ? `rgba(232,196,122,${a})` : `rgba(124,232,255,${a * 0.9})`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, 1.35 * q.f, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      const time = (now - t0) / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#050b14";
      ctx.fillRect(0, 0, w, h);
      drawRays();
      drawStars(reduce ? 0 : time);
      const modeNow = modeRef.current;
      if (modeNow === "wing") drawWing(reduce ? 0.4 : time);
      else if (modeNow === "orb") drawOrb(reduce ? 0.2 : time);
      else if (modeNow === "globe") drawGlobe(reduce ? 0.3 : time);
      else if (modeNow === "stream") drawField(reduce ? 0 : time, stream, 0.08);
      else drawField(reduce ? 0 : time, field, 0.03);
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

  return <canvas ref={ref} className="bh-canvas" aria-hidden="true"></canvas>;
}

Object.assign(window, { ShowcaseCanvas });
