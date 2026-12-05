'use client';

import { useEffect, useRef } from 'react';

/**
 * The hero's "launch globe" (Phase 19). Scattered dots — the idea — pull
 * together into a turning globe — the product — while a Day 1 → Day 21 rail
 * fills, then the services we build ride round on it.
 *
 * Plain 2D canvas, no 3D library. Starts after first paint, runs only while
 * on screen and the tab is visible, caps the pixel ratio at 2, uses fewer dots
 * on phones, and under prefers-reduced-motion draws the finished globe once.
 * Purely decorative: the canvas is aria-hidden; the chips are real text.
 */

const CHIPS = [
  { label: 'Websites', lat: 20, lon: -34 },
  { label: 'Mobile apps', lat: -24, lon: 28 },
  { label: 'ERP', lat: 36, lon: 98 },
  { label: 'CRM', lat: -10, lon: 158 },
  { label: 'AI automation', lat: 28, lon: -126 },
  { label: 'Billing', lat: -32, lon: -86 },
];

const INK = '29, 28, 26';
const EMBER = '236, 78, 28';
const INTRO_MS = 2300;

type Pt = { x: number; y: number; z: number; sx: number; sy: number; delay: number; ember: boolean };

function fibonacciSphere(n: number): Pt[] {
  const pts: Pt[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    // Deterministic pseudo-random scatter so server and client agree and the
    // intro looks the same on every visit.
    const h1 = Math.sin(i * 12.9898) * 43758.5453;
    const h2 = Math.sin(i * 78.233) * 12543.123;
    const fr1 = h1 - Math.floor(h1);
    const fr2 = h2 - Math.floor(h2);
    pts.push({
      x: Math.cos(th) * r,
      y,
      z: Math.sin(th) * r,
      sx: fr1 * 2 - 1,
      sy: fr2 * 2 - 1,
      delay: fr1 * 0.55,
      ember: i % 17 === 0,
    });
  }
  return pts;
}

function toXYZ(lat: number, lon: number) {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return { x: Math.cos(la) * Math.sin(lo), y: -Math.sin(la), z: Math.cos(la) * Math.cos(lo) };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function LaunchGlobe() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const railRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let w = 0, h = 0, dpr = 1, R = 0, cx = 0, cy = 0;
    let pts: Pt[] = [];
    const anchors = CHIPS.map((c) => toXYZ(c.lat, c.lon));
    let chipHalf: number[] = [];

    let running = false;
    let visible = true;
    let raf = 0;
    let start = 0;
    let angle = 0.35;
    let last = 0;
    let tiltOffset = 0, spinOffset = 0, tiltTarget = 0, spinTarget = 0;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w * 0.42, h * 0.39);
      cx = w / 2;
      cy = h * 0.47;
      const n = w < 640 ? 480 : 780;
      if (pts.length !== n) pts = fibonacciSphere(n);
      // Chip half-widths, so a chip near the edge slides inward instead of being cut off.
      chipHalf = chipRefs.current.map((el) => (el ? el.offsetWidth / 2 : 0));
    };

    const project = (x: number, y: number, z: number, a: number, tilt: number) => {
      const ca = Math.cos(a), sa = Math.sin(a);
      const x1 = x * ca + z * sa;
      const z1 = -x * sa + z * ca;
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      const y2 = y * ct - z1 * st;
      const z2 = y * st + z1 * ct;
      const p = 1 / (1 - z2 * 0.26);
      return { X: cx + x1 * R * p, Y: cy + y2 * R * p, Z: z2 };
    };

    const draw = (now: number) => {
      const t = reduced ? INTRO_MS * 2 : now - start;
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (!reduced) angle += dt * 0.00012;
      tiltOffset += (tiltTarget - tiltOffset) * 0.05;
      spinOffset += (spinTarget - spinOffset) * 0.05;
      const a = angle + spinOffset;
      const tilt = -0.32 + tiltOffset;

      ctx.clearRect(0, 0, w, h);

      // Equator ring, fading in once the globe has formed.
      const ringA = smooth(INTRO_MS * 0.6, INTRO_MS, t);
      if (ringA > 0) {
        ctx.beginPath();
        for (let i = 0; i <= 96; i++) {
          const th = (i / 96) * Math.PI * 2;
          const q = project(Math.cos(th) * 1.08, 0, Math.sin(th) * 1.08, a, tilt);
          if (i === 0) ctx.moveTo(q.X, q.Y); else ctx.lineTo(q.X, q.Y);
        }
        ctx.strokeStyle = `rgba(${INK}, ${0.13 * ringA})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Dots: fly from the scattered "idea" cloud into the globe.
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const q = project(pt.x, pt.y, pt.z, a, tilt);
        const k = easeOut(Math.min(1, Math.max(0, (t / INTRO_MS - pt.delay) / 0.45)));
        const front = (q.Z + 1) / 2;
        let X = q.X, Y = q.Y;
        if (k < 1) {
          const sx = cx + pt.sx * w * 0.48;
          const sy = cy + pt.sy * h * 0.42;
          X = sx + (q.X - sx) * k;
          Y = sy + (q.Y - sy) * k;
        }
        const alpha = (0.1 + 0.78 * Math.pow(front, 1.5)) * (0.35 + 0.65 * k);
        const size = 0.6 + 1.45 * front;
        ctx.beginPath();
        ctx.arc(X, Y, size, 0, Math.PI * 2);
        ctx.fillStyle = pt.ember ? `rgba(${EMBER}, ${Math.min(1, alpha + 0.15)})` : `rgba(${INK}, ${alpha})`;
        ctx.fill();
      }

      // Service chips + their markers (only on the side facing us).
      const chipsIn = smooth(INTRO_MS * 0.85, INTRO_MS * 1.25, t);
      anchors.forEach((an, i) => {
        const q = project(an.x, an.y, an.z, a, tilt);
        const vis = smooth(0.05, 0.4, q.Z) * chipsIn;
        const el = chipRefs.current[i];
        if (el) {
          el.style.opacity = vis.toFixed(3);
          const half = chipHalf[i] || 0;
          const chipX = Math.min(w - half - 10, Math.max(half + 10, q.X));
          el.style.transform = `translate3d(${chipX.toFixed(1)}px, ${(q.Y - 30).toFixed(1)}px, 0) translate(-50%, -100%)`;
        }
        if (vis > 0.01) {
          ctx.strokeStyle = `rgba(${EMBER}, ${0.55 * vis})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(q.X, q.Y - 7); ctx.lineTo(q.X, q.Y - 30); ctx.stroke();
          ctx.beginPath(); ctx.arc(q.X, q.Y, 6.5, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = `rgba(${EMBER}, ${vis})`;
          ctx.beginPath(); ctx.arc(q.X, q.Y, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      });

      if (railRef.current) {
        railRef.current.style.transform = `scaleX(${Math.min(1, t / INTRO_MS).toFixed(3)})`;
      }

      if (running && !reduced) raf = requestAnimationFrame(draw);
    };

    const play = () => {
      if (running || !visible || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const ro = new ResizeObserver(() => { resize(); if (!running) draw(performance.now()); });
    ro.observe(wrap);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) play(); else stop();
    });
    io.observe(wrap);
    const onVis = () => { if (document.hidden) stop(); else play(); };
    document.addEventListener('visibilitychange', onVis);

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      spinTarget = ((e.clientX - r.left) / r.width - 0.5) * 0.7;
      tiltTarget = ((e.clientY - r.top) / r.height - 0.5) * 0.25;
    };
    const onLeave = () => { spinTarget = 0; tiltTarget = 0; };
    if (finePointer && !reduced) {
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerleave', onLeave);
    }

    // Start after first paint so the globe never competes with the headline.
    resize();
    const kick = () => {
      start = performance.now();
      if (reduced) draw(start); else play();
    };
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    let idleId = 0;
    let kickTimer: ReturnType<typeof setTimeout> | undefined;
    if (idle) idleId = idle(kick, { timeout: 700 }); else kickTimer = setTimeout(kick, 200);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      const cancelIdle = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (idleId && cancelIdle) cancelIdle(idleId);
      if (kickTimer) clearTimeout(kickTimer);
    };
  }, []);

  return (
    <div ref={wrapRef} className="v3-globe">
      <canvas ref={canvasRef} aria-hidden="true" className="v3-globe-canvas" />
      <div className="v3-globe-chips">
        {CHIPS.map((c, i) => (
          <span
            key={c.label}
            ref={(el) => { chipRefs.current[i] = el; }}
            className="v3-chip v3-globe-chip"
          >
            <span className="dot" aria-hidden="true" />
            {c.label}
          </span>
        ))}
      </div>
      <div className="v3-globe-rail" aria-hidden="true">
        <span className="v3-globe-rail-label">Day 1</span>
        <span className="v3-globe-rail-track"><span ref={railRef} className="v3-globe-rail-fill" /></span>
        <span className="v3-globe-rail-label">Day 21</span>
      </div>
    </div>
  );
}

export default LaunchGlobe;
