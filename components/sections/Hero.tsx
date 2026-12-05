'use client';

import { trackMetaLead } from '@/components/MetaPixel';
import { trackCtaClick } from '@/lib/gtag';
import { GBP_RATING } from '@/lib/schema';
import { CountUp } from './CountUp';
import { LaunchGlobe } from './LaunchGlobe';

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

const CHECK = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const ARROW = (
  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Website, app and custom software developers in Govind Nagar, Kanpur — Verelios Labs"
      className="v3-hero v3-dots"
    >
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

        <div className="v3-cta-row v3-hero-ctas">
          <a
            href="#contact"
            className="btn-pill press v3-btn"
            onClick={() => {
              trackMetaLead();
              trackCtaClick('Hero — Get a free mockup');
            }}
            aria-label="Get a free mockup in 48 hours"
          >
            Get a free mockup in 48 hours
            {ARROW}
          </a>
          <a
            href="https://wa.me/918471094125?text=Hi%20Verelios%20Labs!%20I%27d%20like%20to%20discuss%20my%20project."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackMetaLead()}
            data-wa-label="Hero — Chat on WhatsApp"
            className="btn-pill btn-wa press v3-btn"
            aria-label="Chat on WhatsApp — replies usually under an hour"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
            </svg>
            Chat on WhatsApp
            <span className="cta-live-dot" aria-hidden="true" style={{ marginLeft: 2 }} />
          </a>
        </div>

        <ul className="v3-hero-meta">
          <li>{CHECK}Free 48-hr mockup</li>
          <li>{CHECK}No upfront payment</li>
          <li>{CHECK}Usually replies in under an hour</li>
        </ul>

        {/* Owner-approved rewrite (2026-12-05): India-wide, no city name on screen.
            Kanpur stays where Google reads it by design — <title>, meta description,
            LocalBusiness JSON-LD address and the visible footer address. */}
        <p className="v3-hero-about">
          Verelios Labs designs and builds websites, apps, custom software and AI tools for businesses and founders across India who need to move now, not next quarter.
        </p>
      </div>

      <div className="v3-wrap">
        <div className="v3-panel v3-globe-panel">
          <LaunchGlobe />
        </div>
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
