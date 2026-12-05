/**
 * "Four ways to work with us" (owner request, 2026-12-05 — the engagement-model
 * cards, in the style of the reference site). Every claim is one the site already
 * makes elsewhere: fixed quote + 30/30/40 milestones, free first AI consultation
 * with a one-page plan in 2–3 days, free 48-hour mockup / proof-of-concept, and
 * monthly maintenance + hosting. No prices here on purpose: the owner folded
 * pricing away so most visitors don't see figures by default.
 */
const WAYS = [
  {
    title: 'Fixed-price project',
    body: 'One scope, one fixed quote. You pay in milestones as the work lands.',
    detail: 'Milestones 30/30/40',
    href: '#pricing',
  },
  {
    title: 'AI consulting',
    body: 'A free first consultation, then a one-page AI plan for your business in 2–3 days.',
    detail: 'Plan in 2–3 days',
    href: '/locations/kanpur/ai-consulting',
  },
  {
    title: 'Proof before payment',
    body: 'A free mockup or AI proof-of-concept within 48 hours, before you commit anything.',
    detail: 'Free · in 48 hours',
    href: '#contact',
  },
  {
    title: 'Care & hosting',
    body: 'Hosting, security updates and fixes after launch, so what we built keeps running.',
    detail: 'Monthly plan',
    href: '/services/web-hosting',
  },
];

export function WaysToWork() {
  return (
    <section id="ways-to-work" className="v3-section v3-chalk v3-ways">
      <div className="v3-wrap">
        <h2 className="v3-h2 v3-ways-title">Four ways to work with us</h2>
        <ul className="v3-ways-grid">
          {WAYS.map((w) => (
            <li key={w.title}>
              <a href={w.href} className="v3-ways-card">
                <span className="v3-ways-dot" aria-hidden="true" />
                <h3 className="v3-ways-name">{w.title}</h3>
                <p className="v3-ways-body">{w.body}</p>
                <span className="v3-ways-detail">
                  {w.detail}
                  <svg className="v3-ways-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m13 6 6 6-6 6" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WaysToWork;
