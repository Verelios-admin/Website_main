'use client';

import { useEffect, useRef, useState, type AnimationEvent, type KeyboardEvent } from 'react';

const STEPS = [
  {
    n: 'Step 01',
    day: 'Day 1',
    title: 'Free consultation',
    body: 'Tell us about your project on WhatsApp or a quick call. We understand your goals, audience, and timeline — no commitment needed.',
  },
  {
    n: 'Step 02',
    day: 'Day 2–3',
    title: 'Free mockup in 48 hours',
    body: 'We design a visual mockup or prototype within 48 hours. You review, give feedback, and approve before we write a single line of code.',
  },
  {
    n: 'Step 03',
    day: 'Day 4–18',
    title: 'Development & updates',
    body: 'We build with regular WhatsApp updates. Progress in real time, change requests at any milestone, no waiting for scheduled standups.',
  },
  {
    n: 'Step 04',
    day: 'Day 19–21',
    title: 'Launch & support',
    body: 'We deploy live, handle all the technical setup, and stick around for seven days of free post-launch support — tweaks, fixes, anything.',
  },
];

/* ---- Isometric stack geometry (SVG user units) ----
   Four 2:1 isometric planes, step 1 on top. Planes are drawn bottom-first so
   each one sits over the one below it, like sheets of paper. */
const VB_W = 520;
const VB_H = 470;
const CX = 260;
const HW = 236; // half-width of a plane
const HH = 118; // half-height (2:1 isometric)
const TOP = 34; // headroom for the planes that lift
const GAP = 62; // vertical distance between planes
const K = 1 / Math.sqrt(5);

const planeY = (i: number) => TOP + HH + i * GAP;
const planePoints = (cy: number) => `${CX - HW},${cy} ${CX},${cy - HH} ${CX + HW},${cy} ${CX},${cy + HH}`;
/* Maps text onto the plane surface, running along its front-left edge. */
const labelMatrix = (cy: number) => `matrix(${2 * K} ${K} ${-2 * K} ${K} ${CX - HW} ${cy})`;

const ADVANCE_MS = 4500;

export function Process() {
  const [active, setActive] = useState(0);
  // Auto-advance runs until the visitor hovers, focuses or clicks — then it
  // stops for good. Reduced-motion visitors never get it.
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setAuto(false);
      return;
    }
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stopAuto = () => {
    if (auto) setAuto(false);
  };

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  // The progress line under the open step IS the timer: when its fill
  // animation ends, the next step opens. Pausing the animation pauses the cycle.
  const onBarEnd = (e: AnimationEvent<HTMLSpanElement>) => {
    if (e.animationName !== 'v3c-fill') return;
    setActive((a) => (a + 1) % STEPS.length);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = STEPS.length - 1;
    let next = -1;
    if (e.key === 'ArrowDown') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowUp') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next < 0) return;
    e.preventDefault();
    btnRefs.current[next]?.focus();
  };

  const running = auto && inView;

  return (
    <section id="process" className="v3-section v3-chalk v3c-process">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">How it works</div>
          <h2 className="v3-h2">
            First message to live launch <br />
            <span className="v3-accent">in four steps.</span>
          </h2>
          <p className="v3-lead v3c-process-lead">
            No surprises, no delays. You see progress every day, you approve every milestone, and you pay only as the work lands.
          </p>
        </div>

        <div
          ref={rootRef}
          className={'v3c-proc' + (running ? '' : ' is-paused')}
          onPointerEnter={stopAuto}
          onFocus={stopAuto}
        >
          <div className="v3c-stack">
            <svg viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="v3c-plane-grad" x1="0" y1="0.2" x2="1" y2="0.8">
                  <stop offset="0" stopColor="#F08A5D" />
                  <stop offset="0.5" stopColor="#CF4014" />
                  <stop offset="1" stopColor="#7A2A12" />
                </linearGradient>
              </defs>
              {STEPS.map((_, k) => {
                const i = STEPS.length - 1 - k; // draw bottom plane first
                const s = STEPS[i];
                const cy = planeY(i);
                const pts = planePoints(cy);
                const cls =
                  'v3c-plane' + (i === active ? ' is-active' : '') + (i < active ? ' is-above' : '');
                return (
                  <g key={s.n} className={cls} onClick={() => select(i)}>
                    <polygon className="v3c-plane-base" points={pts} />
                    <polygon className="v3c-plane-fill" points={pts} fill="url(#v3c-plane-grad)" />
                    <path
                      className="v3c-plane-edge"
                      d={`M${CX - HW},${cy} L${CX},${cy - HH} L${CX + HW},${cy}`}
                    />
                    <g transform={labelMatrix(cy)}>
                      <text className="v3c-plane-label is-faint" x="30" y="-18">{s.title}</text>
                      <text className="v3c-plane-label is-lit" x="30" y="-18">{s.title}</text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="v3c-steps">
            {STEPS.map((s, i) => {
              const open = i === active;
              return (
                <div key={s.n} className={'v3-acc-item v3c-step' + (open ? ' open' : '')}>
                  <div className="v3c-step-head">
                    <span className="v3c-step-meta">
                      <span>{s.n}</span>
                      <span>· {s.day}</span>
                    </span>
                    <h3 className="v3c-step-title">
                      <button
                        ref={(el) => {
                          btnRefs.current[i] = el;
                        }}
                        type="button"
                        id={`process-step-${i + 1}`}
                        className="v3c-step-q"
                        aria-expanded={open}
                        aria-controls={`process-panel-${i + 1}`}
                        onClick={() => select(i)}
                        onKeyDown={(e) => onKey(e, i)}
                      >
                        {s.title}
                        <span className="v3-plus" aria-hidden="true" />
                      </button>
                    </h3>
                  </div>
                  <div
                    className="v3-acc-a"
                    id={`process-panel-${i + 1}`}
                    role="region"
                    aria-labelledby={`process-step-${i + 1}`}
                  >
                    <div>
                      <p className="v3-body v3c-step-body">{s.body}</p>
                    </div>
                  </div>
                  {open && auto ? (
                    <span
                      key={`bar-${active}`}
                      className="v3c-step-bar"
                      style={{ animationDuration: `${ADVANCE_MS}ms` }}
                      aria-hidden="true"
                      onAnimationEnd={onBarEnd}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
