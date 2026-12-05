'use client';

import { useEffect, useRef } from 'react';

/**
 * Interactive dot field behind the hero (owner, 2026-12-05: "when I move the
 * cursor across these dots, they should move"). The cursor's motion pushes
 * nearby dots; the push spreads to neighbouring dots like a ripple and settles
 * back. Dots pushed hard warm toward ember.
 *
 * Cost control: the simulation only runs while something is moving and stops
 * itself at rest; it pauses off-screen; it is skipped entirely on touch devices
 * and under prefers-reduced-motion (the CSS dot pattern stays as the fallback).
 */
const GAP = 22;            // matches the CSS .v3-dots pattern
const REACH = 150;         // px around the cursor that feel the push
const COUPLE = 0.12;       // how strongly a dot pulls on its neighbours (ripple)
const SPRING = 0.02;       // pull back to its home position
const DAMP = 0.9;          // energy kept per frame
const MAX_SHIFT = 26;      // px a dot may travel from home

export function HeroDotField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, cols = 0, rows = 0, ox = 0, oy = 0;
    let dx = new Float32Array(0), dy = new Float32Array(0), vx = new Float32Array(0), vy = new Float32Array(0);
    let raf = 0;
    let visible = true;
    let lastX = 0, lastY = 0, hasLast = false;

    const build = () => {
      const r = host.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      ox = GAP / 2; oy = GAP / 2;
      const n = cols * rows;
      dx = new Float32Array(n); dy = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const rest = new Path2D();
      const mid = new Path2D();
      const hot = new Path2D();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = ox + c * GAP + dx[i];
          const y = oy + r * GAP + dy[i];
          const m = Math.abs(dx[i]) + Math.abs(dy[i]);
          const path = m > 9 ? hot : m > 1.5 ? mid : rest;
          const rad = m > 9 ? 1.45 : m > 1.5 ? 1.25 : 1;
          path.moveTo(x + rad, y);
          path.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = 'rgba(150, 138, 124, 0.42)';
      ctx.fill(rest);
      ctx.fillStyle = 'rgba(110, 100, 90, 0.6)';
      ctx.fill(mid);
      ctx.fillStyle = 'rgba(236, 78, 28, 0.6)';
      ctx.fill(hot);
    };

    const step = () => {
      let energy = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const L = c > 0 ? i - 1 : i, R = c < cols - 1 ? i + 1 : i;
          const U = r > 0 ? i - cols : i, D = r < rows - 1 ? i + cols : i;
          vx[i] = (vx[i] + COUPLE * (dx[L] + dx[R] + dx[U] + dx[D] - 4 * dx[i]) - SPRING * dx[i]) * DAMP;
          vy[i] = (vy[i] + COUPLE * (dy[L] + dy[R] + dy[U] + dy[D] - 4 * dy[i]) - SPRING * dy[i]) * DAMP;
        }
      }
      for (let i = 0; i < dx.length; i++) {
        dx[i] = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, dx[i] + vx[i]));
        dy[i] = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, dy[i] + vy[i]));
        const e = Math.abs(dx[i]) + Math.abs(dy[i]) + Math.abs(vx[i]) + Math.abs(vy[i]);
        if (e > energy) energy = e;
      }
      return energy;
    };

    const loop = () => {
      const energy = step();
      draw();
      if (energy < 0.04 || !visible) {
        if (energy < 0.04) { dx.fill(0); dy.fill(0); vx.fill(0); vy.fill(0); draw(); }
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      if (!hasLast) { lastX = mx; lastY = my; hasLast = true; return; }
      const cvx = Math.max(-40, Math.min(40, mx - lastX));
      const cvy = Math.max(-40, Math.min(40, my - lastY));
      lastX = mx; lastY = my;
      const speed = Math.hypot(cvx, cvy);
      if (speed < 0.5) return;
      const c0 = Math.max(0, Math.floor((mx - REACH - ox) / GAP));
      const c1 = Math.min(cols - 1, Math.ceil((mx + REACH - ox) / GAP));
      const r0 = Math.max(0, Math.floor((my - REACH - oy) / GAP));
      const r1 = Math.min(rows - 1, Math.ceil((my + REACH - oy) / GAP));
      for (let rr = r0; rr <= r1; rr++) {
        for (let cc = c0; cc <= c1; cc++) {
          const px = ox + cc * GAP - mx;
          const py = oy + rr * GAP - my;
          const d = Math.hypot(px, py);
          if (d >= REACH) continue;
          const f = (1 - d / REACH) ** 2;
          const push = d > 0 ? (0.05 * speed * f) / d : 0;   // a little outward shove
          const i = rr * cols + cc;
          vx[i] += 0.22 * cvx * f + px * push;               // mostly along the cursor's path
          vy[i] += 0.22 * cvy * f + py * push;
        }
      }
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => { hasLast = false; };

    build();
    host.classList.add('v3-dotfield-on');   // hides the static CSS dots under the canvas
    const ro = new ResizeObserver(() => build());
    ro.observe(host);
    const io = new IntersectionObserver((entries) => { visible = entries.some((en) => en.isIntersecting); });
    io.observe(host);
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.classList.remove('v3-dotfield-on');
    };
  }, []);

  return <canvas ref={canvasRef} className="v3-dotfield" aria-hidden="true" />;
}

export default HeroDotField;
