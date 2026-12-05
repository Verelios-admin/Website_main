import { PricingFold } from './PricingFold';

const PLANS = [
  {
    name: 'Business website',
    sub: 'Conversion-focused sites that turn visitors into enquiries',
    price: '₹49,999',
    eta: 'Delivery: 7–14 days',
    featured: false,
    features: [
      'Up to 5 pages — Home, About, Services, Contact & more',
      'Mobile-first, responsive design',
      'SEO-optimised & built to load fast',
      'Lead-capture form with WhatsApp integration',
      'Domain & hosting setup handled for you',
      '7-day post-launch support',
    ],
  },
  {
    name: 'Mobile app',
    sub: 'Cross-platform iOS & Android from a single codebase',
    price: '₹99,999',
    eta: 'Delivery: 3–5 weeks',
    featured: true,
    features: [
      'One codebase, shipped to iOS + Android',
      'Custom UI/UX designed for retention',
      'Push notifications & real-time updates',
      'Backend API & database setup',
      'App Store & Play Store submission',
      '7-day post-launch support',
    ],
  },
  {
    name: 'Custom software',
    sub: 'CRMs, ERPs, dashboards & automations built around your workflow',
    price: '₹1,49,999',
    eta: 'Delivery: 4–8 weeks',
    featured: false,
    features: [
      'Fully custom-built to your requirements',
      'Admin dashboard & analytics',
      'Third-party API integrations',
      'Role-based access & security',
      'Scalable cloud architecture',
      'Dedicated project manager',
    ],
  },
];

const CHECK = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ARROW = (
  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export function Pricing() {
  return (
    <section id="pricing" className="v3-chalk v3-pr v3-pr-folded">
      <div className="v3-wrap">
        {/* Folded behind "See pricing" (owner, 2026-12-05). Everything below stays
            in the HTML; only the cards are collapsed until someone asks. */}
        <PricingFold
          summary={
            <>
              <div className="v3-label">Pricing</div>
              <p className="v3-pr-summary">
                No hidden charges. 30% to start, 30% at mid-delivery, 40% at launch.
              </p>
            </>
          }
        >
        <div className="v3-pr-panel-head">
          <h2 className="v3-h2">
            Transparent pricing. <br />
            <span className="v3-a-quiet">Pay as you see progress.</span>
          </h2>
        </div>

        <div className="v3-pr-grid">
          {PLANS.map((p) => (
            <article key={p.name} className={'v3-card v3-pr-card' + (p.featured ? ' is-featured' : '')}>
              {p.featured && <span className="v3-pr-badge">Most popular</span>}
              <h3 className="v3-pr-name">{p.name}</h3>
              <p className="v3-pr-sub">{p.sub}</p>
              <div className="v3-pr-price-block">
                <div className="v3-pr-from">Projects typically start at</div>
                <span className="v3-pr-price">{p.price}</span>
              </div>
              <div className="v3-pr-eta">{p.eta}</div>
              <ul className="v3-pr-feats">
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="v3-pr-check">{CHECK}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="v3-pr-cta">
                <a
                  href="#contact"
                  className={p.featured ? 'btn-pill press v3-btn' : 'v3-btn-ghost'}
                >
                  Get started
                  {ARROW}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="v3-pr-foot">
          <div className="v3-pr-note">
            Every project includes{' '}
            <strong>free SEO setup</strong>,{' '}
            <strong>speed optimization</strong>, and{' '}
            <strong>free post-launch support</strong>{' '}
            (7 days for websites and apps, 30 days for software).{' '}
            <a href="#contact" className="v3-link">
              Need something custom? Let&apos;s talk <span className="arrow">→</span>
            </a>
            <div className="v3-pr-reads">
              New to this? Read our honest breakdown of{' '}
              <a href="/blog/custom-website-development-cost-india-2026">
                custom website development cost in India
              </a>{' '}
              and{' '}
              <a href="/blog/how-to-choose-web-development-agency-india">
                how to choose a web development agency
              </a>{' '}
              before you commit.
            </div>
          </div>
        </div>
        </PricingFold>
      </div>
    </section>
  );
}

export default Pricing;
