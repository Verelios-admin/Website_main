import { ReadMore } from './ReadMore';
import Link from 'next/link';

// Mirrors the ten real service pages under /services, in roughly the order a
// prospect encounters them. Every card links to a page that exists — the old list
// had two cards pointing at /#contact and silently omitted ERP, e-commerce,
// billing and CRM, which are the highest-value things we actually rank for.
const SERVICES = [
  {
    title: 'Web development',
    body: 'Responsive, fast, scalable sites with the same stack the best product teams use. Built to convert, not just to look pretty.',
    bullets: ['React & Next.js', 'Full-stack', 'Progressive web apps', 'SEO-ready'],
    href: '/services/website-development',
  },
  {
    title: 'App development',
    body: 'Native iOS and Android apps, or cross-platform from a single React Native / Flutter codebase. Shipped to both stores.',
    bullets: ['iOS & Android', 'React Native', 'Flutter', 'Store submission'],
    href: '/services/mobile-app-development',
  },
  {
    title: 'E-commerce',
    body: 'Online stores with catalogue, cart, UPI and cash on delivery, delivery tracking and GST invoicing — SEO built in from day one.',
    bullets: ['Razorpay & UPI', 'COD with OTP', 'Shiprocket & Delhivery', 'GST invoicing'],
    href: '/services/ecommerce-development',
  },
  {
    title: 'Custom software',
    body: "Internal tools, dashboards and platforms — tailored to your workflow, not someone else's idea of one.",
    bullets: ['Enterprise solutions', 'API development', 'System integration', 'Cloud architecture'],
    href: '/services/custom-software-development',
  },
  {
    title: 'ERP software',
    body: 'Inventory, manufacturing, procurement, accounting and reporting in one system built around how your business already runs.',
    bullets: ['Tally & GST sync', 'Production tracking', 'Multi-godown stock', 'You own the code'],
    href: '/services/erp',
  },
  {
    title: 'Billing & inventory',
    body: 'Fast GST billing with live stock across godowns, e-way bills and barcode scanning — and a counter that keeps working offline.',
    bullets: ['E-invoice & e-way bill', 'Batch & expiry', 'Barcode scanning', 'Offline-first counter'],
    href: '/services/billing-inventory-software',
  },
  {
    title: 'CRM software',
    body: 'Leads, follow-ups, quotations and deals in one pipeline, with WhatsApp built in so enquiries stop going cold.',
    bullets: ['WhatsApp Business API', 'Quotation builder', 'Field sales tracking', 'Source-wise ROI'],
    href: '/services/crm-software-development',
  },
  {
    title: 'AI automation',
    body: 'Workflow automation, AI chatbots and document processing that take the repetitive work off your team — built on the tools you already use.',
    bullets: ['Workflow automation', 'AI chatbots', 'Document processing', 'LLM integrations'],
    href: '/services/ai-automation',
  },
  {
    title: 'UI / UX design',
    body: 'Considered design that earns user trust on the first screen. Research, wireframes, prototypes, and a system you can hand to your team.',
    bullets: ['User research', 'Wireframing', 'Prototyping', 'Design systems'],
    href: '/services/ui-ux-design',
  },
  {
    title: 'Hosting, maintenance & performance',
    body: 'Managed hosting plus ongoing care — speed audits, security patches, backups, bug fixes and a human on WhatsApp.',
    bullets: ['99.9% uptime', 'Daily backups', 'Speed optimisation', 'No lock-in'],
    href: '/services/web-hosting',
  },
];

/* Line drawing beside the answer block (decorative): a mockup first, then the
   30 / 30 / 40 milestone hops to launch, over a 21-tick "three weeks" ruler. */
function EngagementArt() {
  const ticks = [];
  for (let i = 0; i <= 20; i++) {
    const x = 48 + i * 11.6;
    ticks.push(<line key={i} x1={x} y1={128} x2={x} y2={i % 7 === 0 ? 136 : 132} opacity={i % 7 === 0 ? 0.6 : 0.3} />);
  }
  return (
    <svg className="v3-sv-art" viewBox="12 12 284 134" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="22" y="22" width="52" height="38" rx="5" />
      <path d="M22 31h52" opacity="0.4" />
      <circle cx="28" cy="26.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="32" cy="26.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="36" cy="26.5" r="1" fill="currentColor" stroke="none" />
      <path d="M30 40h28M30 47h18" opacity="0.5" />
      <path d="M48 60v52" strokeDasharray="2 4" />
      <path d="M48 118H280" opacity="0.3" />
      <path d="M48 118 Q 82 86 117 118" strokeDasharray="2 5" />
      <path d="M117 118 Q 152 86 187 118" strokeDasharray="2 5" />
      <path d="M187 118 Q 234 70 280 118" strokeDasharray="2 5" />
      <circle cx="48" cy="118" r="3" fill="currentColor" />
      <circle cx="117" cy="118" r="4" fill="var(--v-chalk)" />
      <circle cx="187" cy="118" r="4" fill="var(--v-chalk)" />
      <circle cx="280" cy="118" r="9" fill="var(--v-chalk)" />
      <path d="M275.5 118.3l3 3 5.5-6" />
      {ticks}
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" className="v3-section v3-sv">
      <div className="v3-wrap">
        <div className="v3-head">
          <div className="v3-label">What we do</div>
          {/* No count in the heading on purpose. "Seven practices" was left behind
              the moment the service list grew, the same way "38 reviews" and
              "10+ projects" did. Adding a service should not mean remembering to
              edit a headline. */}
          <h2 className="v3-h2">
            Everything we build. <br />
            <span className="v3-a-quiet">One team, end-to-end.</span>
          </h2>
          <p className="v3-lead">
            Comprehensive digital work — designed, engineered, and launched by the same people from first message to live release.
          </p>
        </div>

        {/* Front-loaded answer block. The homepage is the entity page for this
            business, and until 2026-09-19 its longest paragraph in the first
            third was 33 words — nothing an AI assistant could lift and
            attribute. Every fact here already appears further down the
            homepage (Pricing, Process, Hero, About). Keep it 134–167 words.
            Keep the `key-answer-light` class: scripts/seo_lock.py measures it. */}
        {/* Owner, 2026-12-05: a short India-wide line on screen; the full answer
            sits right below it behind "Read the full overview" — still in the HTML
            at the same spot, so Google and AI crawlers read it as before. */}
        <div className="v3-sv-answer">
          <EngagementArt />
          <div className="v3-sv-answer-main">
            <p className="v3-sv-answer-short">
              Websites, apps, ERP, CRM and AI automation for businesses across India — with a free
              mockup in 48 hours, milestone payments and code you own.
            </p>
            <ReadMore id="overview-more" openLabel="Read the full overview" closeLabel="Show less">
              <p className="key-answer-light v3-sv-answer-text">
                Verelios Labs is a software company and{' '}
                <a href="/locations/kanpur/ai-consulting">AI consultancy in Kanpur</a>: a Govind Nagar studio of website,
                app and custom software developers, working with businesses in Kanpur and founders across India
                who need to move now rather than next quarter. The work spans custom websites,
                cross-platform iOS and Android apps, e-commerce stores, ERP, billing and inventory,
                CRM software, AI consulting and automation, UI/UX design and managed hosting. Every engagement
                opens the same way: a free mockup within 48 hours, before any payment or
                commitment. Payment is then milestone-based — 30% to start, 30% at mid-delivery,
                40% at launch — so it lands as the work does. Websites typically start at ₹49,999
                and go live in 7–14 days; mobile apps start at ₹99,999 and ship to both stores in
                3–5 weeks. ERP and custom software typically take 4–8 weeks, and the client owns
                the code.
              </p>
            </ReadMore>
          </div>
        </div>

        <div className="v3-rules v3-sv-grid">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="v3-sv-item">
              <div className="v3-sv-num">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="v3-h3 v3-sv-title">{s.title}</h3>
              <p className="v3-sv-body">{s.body}</p>
              <ul className="v3-sv-tags">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="v3-sv-more">
                <Link
                  href={s.href}
                  className="v3-link v3-sv-link"
                  aria-label={`Learn more about ${s.title}`}
                >
                  Learn more <span className="arrow">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* The hub link belongs here rather than in the nav: the nav item
            "Services" scrolls to this section, so the hub page itself had no
            route in from the homepage at all and sat a click deeper than the
            ten pages it introduces. */}
        <div className="v3-sv-foot">
          <div>
            <a href="/services" className="v3-link">
              Compare all ten services <span className="arrow">→</span>
            </a>
          </div>

          <div className="v3-sv-foot-alt">
            <span>Don&apos;t see what you need?</span>{' '}
            <a href="#contact" className="v3-link">
              Let&apos;s talk about your project <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
