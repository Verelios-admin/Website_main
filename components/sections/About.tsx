'use client';

import type { ReactNode } from 'react';
import { CountUp } from './CountUp';

/* Small ember line icons (decorative). Each replaces the text glyph the card
   used to carry: ⏱ ◇ ↗ ₹ ✓ ⚡. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      className="v3c-why-icon"
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const ICON_TIMER = (
  <Icon>
    <circle cx="18" cy="20" r="11" />
    <path d="M18 20v-6" />
    <path d="M15 5h6M18 5v4" />
    <path d="M27 11l2-2" />
    <circle cx="18" cy="20" r="1.4" fill="currentColor" stroke="none" />
  </Icon>
);
const ICON_PERSON = (
  <Icon>
    <path d="M5 8.5A3.5 3.5 0 0 1 8.5 5h19A3.5 3.5 0 0 1 31 8.5v12a3.5 3.5 0 0 1-3.5 3.5H15l-6 5v-5h-.5A3.5 3.5 0 0 1 5 20.5z" />
    <circle cx="18" cy="12" r="3" />
    <path d="M12.5 20c1-2.6 3-3.9 5.5-3.9s4.5 1.3 5.5 3.9" />
  </Icon>
);
const ICON_CONVERT = (
  <Icon>
    <path d="M5 29h26" opacity="0.4" />
    <path d="M6 24l7-7 5 4 11-11" />
    <path d="M22 10h7v7" />
  </Icon>
);
const ICON_MILESTONES = (
  <Icon>
    {/* 30 / 30 / 40 — three payment nodes along a track, the last one is launch */}
    <path d="M3 25h6.4M15.4 25h2.4M23.8 25h4.2" />
    <circle cx="12.4" cy="25" r="3" />
    <circle cx="20.8" cy="25" r="3" />
    <circle cx="31" cy="25" r="3" fill="currentColor" />
    <path d="M31 22V7" />
    <path d="M31 7.5l-7 3.2 7 3.2" />
  </Icon>
);
const ICON_SUPPORT = (
  <Icon>
    <circle cx="18" cy="18" r="13" />
    <circle cx="18" cy="18" r="5.5" />
    <path d="M14.1 14.1L8.8 8.8M21.9 14.1l5.3-5.3M21.9 21.9l5.3 5.3M14.1 21.9l-5.3 5.3" />
  </Icon>
);
const ICON_SPEED = (
  <Icon>
    <path d="M6.2 25a13 13 0 1 1 23.6 0" />
    <path d="M18 22l6-8" />
    <circle cx="18" cy="22" r="2" />
    <path d="M9.5 15.2l1.6.9M18 8.5v1.8M26.5 15.2l-1.6.9" opacity="0.5" />
  </Icon>
);

const WHYS = [
  {
    title: 'Fast, clear timelines',
    body: 'Websites in 7–14 days, apps in 3–5 weeks, software in 4–8 weeks. No endless timelines, no scope creep dressed as a feature.',
    icon: ICON_TIMER,
  },
  {
    title: 'Dedicated project manager',
    body: 'A single human on WhatsApp — updates, feedback, queries, all resolved without scheduling a call.',
    icon: ICON_PERSON,
  },
  {
    title: 'Built to convert',
    body: 'Every site and app we ship is engineered around one thing: turning your visitors into paying customers.',
    icon: ICON_CONVERT,
  },
  {
    title: 'Pay in milestones',
    body: '30% to start, 30% at mid-delivery, 40% at launch. You pay as the work lands, not before it begins.',
    icon: ICON_MILESTONES,
  },
  {
    title: 'Free post-launch support',
    body: 'Bug fixes, copy tweaks, last-mile changes — on us for 7 days after a website or app launches, 30 days after software goes live.',
    icon: ICON_SUPPORT,
  },
  {
    title: 'SEO & speed included',
    body: 'Meta tags, sitemap, structured data, performance tuning. Every project ships ready to rank.',
    icon: ICON_SPEED,
  },
];

const PIN = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

/* Abstract line map (decorative): a river, a few roads and one pin. */
const MINI_MAP = (
  <svg className="v3c-local-map" viewBox="0 0 320 120" fill="none" aria-hidden="true" focusable="false">
    <path className="v3c-map-river" d="M-4 22C52 6 104 36 164 20S268 2 324 16" />
    <g className="v3c-map-road">
      <path d="M-4 104L324 46" />
      <path d="M36 28L128 124" />
      <path d="M150 24L222 124" />
      <path d="M-4 70H324" />
      <path d="M262 14L238 124" />
      <path d="M86 26L60 124" opacity="0.6" />
    </g>
    <circle className="v3c-map-ring" cx="186" cy="70" r="17" />
    <circle className="v3c-map-halo" cx="186" cy="70" r="8" />
    <circle className="v3c-map-pin" cx="186" cy="70" r="3.6" />
  </svg>
);

export function About() {
  return (
    <section id="about" className="v3-section v3c-about">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">Why us</div>
          <h2 className="v3-h2">
            Not just another agency. <br />
            <span className="v3c-muted">A studio that ships.</span>
          </h2>
        </div>

        <div className="v3-rules v3c-why">
          {WHYS.map((w) => (
            <article key={w.title} className="v3c-why-cell">
              {w.icon}
              <h3 className="v3-h3">{w.title}</h3>
              <p className="v3-body">{w.body}</p>
            </article>
          ))}
        </div>

        <div className="v3-stats v3c-about-stats">
          <div className="v3-stat">
            <div className="v3-stat-num"><CountUp to={48} /> hrs</div>
            <div className="v3-stat-label">Free mockup delivery</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-num">24/7</div>
            <div className="v3-stat-label">WhatsApp support</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-num">≤2 wks</div>
            <div className="v3-stat-label">Website delivery</div>
          </div>
          <div className="v3-stat">
            <div className="v3-stat-num">EMI</div>
            <div className="v3-stat-label">Milestone payments</div>
          </div>
        </div>

        <div className="v3c-local">
          <div className="v3c-local-head">
            <span className="v3c-local-pin">{PIN}</span>
            <h3 className="v3-h3">
              Website, app &amp; custom software developers in Govind Nagar, Kanpur
            </h3>
            {MINI_MAP}
          </div>
          <div className="v3c-local-copy">
            <p className="v3-body">
              We&apos;re based at 126/103-1, Nand Lal Chauraha, B Block, Govind Nagar, Kanpur — and we work with local
              businesses across the city, from Govind Nagar and Kakadeo to Swaroop Nagar, Civil Lines
              and Kidwai Nagar. If you&apos;re searching for website developers, app developers or
              custom software developers in Kanpur, you can meet us in person, talk over WhatsApp, or
              get a free 48-hour mockup before you commit to anything.
            </p>
            <p className="v3-body">
              Kanpur is our home base, but our work isn&apos;t limited to it — we ship custom websites,
              mobile apps and software for founders in Lucknow and across India, all managed remotely
              on WhatsApp with daily updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
