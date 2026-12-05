'use client';

import { GBP_RATING } from '@/lib/schema';
import { CountUp } from './CountUp';
import { LaunchGlobe } from './LaunchGlobe';
import { HeroDotField } from './HeroDotField';

/* Line drawings for the four hero stats (ember strokes, decorative). */
function IconLaunched() {
  return (
    <svg width="88" height="60" viewBox="0 0 88 60" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M6 52 C 26 52, 40 22, 70 14" strokeDasharray="2 5" />
      <circle cx="74" cy="13" r="5" />
      <circle cx="74" cy="13" r="1.6" fill="currentColor" />
      <path d="M6 52h76" opacity="0.35" />
    </svg>
  );
}
function IconFortnight() {
  const dots = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 7; c++) {
      const last = r === 1 && c === 6;
      dots.push(
        <circle key={`${r}-${c}`} cx={14 + c * 10} cy={22 + r * 14} r={last ? 4.2 : 1.7} fill={last ? 'none' : 'currentColor'} opacity={last ? 1 : 0.35 + (r * 7 + c) * 0.045} />
      );
    }
  }
  return (
    <svg width="88" height="60" viewBox="0 0 88 60" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="4" y="8" width="80" height="44" rx="5" opacity="0.4" />
      {dots}
    </svg>
  );
}
function IconDial() {
  const ticks = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r1 = i % 6 === 0 ? 17 : 19;
    ticks.push(<line key={i} x1={44 + Math.sin(a) * r1} y1={30 - Math.cos(a) * r1} x2={44 + Math.sin(a) * 22} y2={30 - Math.cos(a) * 22} opacity={i % 6 === 0 ? 1 : 0.4} />);
  }
  return (
    <svg width="88" height="60" viewBox="0 0 88 60" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      {ticks}
      <path d="M44 30 L44 15" />
      <path d="M44 30 L54 36" />
      <circle cx="44" cy="30" r="2" fill="currentColor" />
    </svg>
  );
}
function IconRing() {
  return (
    <svg width="88" height="60" viewBox="0 0 88 60" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="44" cy="30" r="22" opacity="0.4" />
      <circle cx="44" cy="30" r="15" />
      <path d="M37 30.5l5 5 9-10" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Website, app and custom software developers in Govind Nagar, Kanpur — Verelios Labs"
      className="v3-hero v3-dots"
    >
      <HeroDotField />
      <div className="v3-wrap v3-hero-copy">
        {/* Owner-approved 2026-12-05: positioning + proof, replacing
            "3 slots open this month · Currently accepting". The rating comes from
            the same constant as every other page, so it can never drift. */}
        <div className="v3-label v3-eyebrow">Software company &amp; AI consultancy<span className="v3-eb-sep"> · </span><span className="v3-eb-rating">Rated {GBP_RATING} on Google</span></div>

        {/* Owner-approved H1 (2026-12-05, Phase 19.8), replacing "Idea to launch in
            three weeks.". The {' '} before <br /> is deliberate: a line break carries
            no whitespace of its own, so without it a plain-text reader (Google, AI
            crawlers) would get "AI-firstsoftware". */}
        <h1 className="v3-display v3-hero-h1">
          The AI-first{' '}
          <br />
          <span className="v3-accent">software studio.</span>
        </h1>

        <p className="v3-lead v3-hero-lead">
          Websites, apps, ERP and AI consulting for businesses across India.
        </p>

        {/* Hero buttons and the three ticks removed at the owner's request
            (2026-12-05). The nav's "Get a free mockup" button, the floating WhatsApp
            button and the contact section carry the calls to action; the facts the
            ticks stated are on the page further down (footer "Free 48-hr mockup",
            the 30/30/40 pricing line and FAQ, the contact section's reply time). */}

        {/* Owner-approved rewrite (2026-12-05): India-wide, no city name on screen.
            Kanpur stays where Google reads it by design — <title>, meta description,
            LocalBusiness JSON-LD address and the visible footer address. */}
        <p className="v3-hero-about">
          Verelios Labs designs and builds websites, apps, custom software and AI tools for businesses and founders across India who need to move now, not next quarter.
        </p>
      </div>

      {/* Full-width, borderless band that fades into the dotted page (owner,
          2026-12-05). Height is unchanged, so the globe keeps its size. */}
      <div className="v3-panel v3-globe-panel v3-globe-bleed">
        <LaunchGlobe />
      </div>

      <div className="v3-wrap">
        <div className="v3-stats v3-hero-stats">
          <div className="v3-stat">
            <div className="v3-stat-icon"><IconLaunched /></div>
            <div className="v3-stat-num"><CountUp to={50} startDelay={150} />+</div>
            <div className="v3-stat-label">Projects delivered</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-icon"><IconFortnight /></div>
            <div className="v3-stat-num">≤2 wks</div>
            <div className="v3-stat-label">Website delivery</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-icon"><IconDial /></div>
            <div className="v3-stat-num"><CountUp to={48} startDelay={300} /> hrs</div>
            <div className="v3-stat-label">Free mockup</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-icon"><IconRing /></div>
            <div className="v3-stat-num"><CountUp to={100} startDelay={450} />%</div>
            <div className="v3-stat-label">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
