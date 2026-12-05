'use client';

import { GBP_RATING } from '@/lib/schema';
import { CountUp } from './CountUp';

const ARROW = (
  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

/**
 * First-person "Studio" section. Real-business sites have a section like this
 * (an "About us" / "Why we exist" in plain English). Template sites don't —
 * which is precisely why adding one makes the whole site read as human-made.
 * Redesign v3: this is the page's one dark band.
 */
export function Studio() {
  return (
    <section id="studio" className="v3-section v3-night v3c-studio">
      <div className="v3-wrap">
        <div className="v3-label">About the studio</div>

        <div className="v3c-studio-grid">
          <h2 className="v3-h2 v3c-studio-h2">
            We&apos;re a small Indian <br />
            studio that{' '}
            <span className="v3c-night-accent">actually ships.</span>
          </h2>

          <div className="v3c-studio-copy">
            <p className="v3-lead">
              We design and build custom websites, mobile apps and software for founders who&apos;ve heard too many quotes that started with &ldquo;we&apos;ll need 8 weeks&rdquo; and ended somewhere around 6 months.
            </p>
            <p className="v3-body">
              We stay small on purpose. No account managers, no project coordinators, no offshore-to-our-offshore-to-an-onshore chain. You message us on WhatsApp and the people writing your code reply. That&apos;s the entire stack.
            </p>
            <p className="v3-body">
              We use a tight modern stack (Next.js, React Native, TypeScript, Node, Postgres) on every project, refuse scope-creep that doesn&apos;t move the metric you actually care about, and ship in under three weeks for most websites.
            </p>
            <a href="#contact" className="v3c-night-link">
              Send us a 2-line message {ARROW}
            </a>
          </div>

          {/* "Founder card" — gives the studio a human face even without a real photo */}
          <div className="v3c-team-card">
            <div className="v3c-team">
              <div className="v3c-team-mark" aria-hidden="true">VL</div>
              <div>
                <div className="v3c-team-name">The Verelios team</div>
                <div className="v3c-team-role">Designers + engineers · Based in India</div>
              </div>
            </div>
            <ul className="v3c-stack-chips">
              {['Next.js', 'React Native', 'TypeScript', 'Node.js', 'Postgres', 'Vercel'].map((t) => (
                <li key={t} className="v3c-night-chip">{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="v3c-studio-stats">
          <div className="v3c-studio-stat">
            <div className="v3c-studio-num"><CountUp to={50} />+</div>
            <div className="v3c-studio-label">Projects shipped</div>
          </div>
          <div className="v3c-studio-stat">
            <div className="v3c-studio-num">≤2 wks</div>
            <div className="v3c-studio-label">Website delivery</div>
          </div>
          <div className="v3c-studio-stat">
            <div className="v3c-studio-num">{GBP_RATING}<span className="v3c-star">★</span></div>
            <div className="v3c-studio-label">Client rating</div>
          </div>
          <div className="v3c-studio-stat">
            <div className="v3c-studio-num"><CountUp to={100} />%</div>
            <div className="v3c-studio-label">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Studio;
