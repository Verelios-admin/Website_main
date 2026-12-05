import Link from 'next/link';

const ALL_SERVICES = [
  {
    slug: 'website-development',
    title: 'Custom Website Development',
    blurb: 'React + Next.js sites shipped in under 3 weeks. Conversion-focused, SEO-ready out of the box.',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    blurb: 'iOS + Android apps from one React Native or Flutter codebase. Live on both stores in 3–5 weeks.',
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software & ERPs',
    blurb: 'ERPs, CRMs, dashboards and internal tools tailored to your workflow. Launched in 4–8 weeks.',
  },
  {
    slug: 'erp',
    title: 'Custom ERP Software',
    blurb: 'Inventory, manufacturing, procurement, accounting and reporting in one system built around your workflow. You own the code.',
  },
  {
    slug: 'billing-inventory-software',
    title: 'Billing & Inventory Software',
    blurb: 'GST invoicing, live stock across godowns, e-way bills and barcode scanning. Works offline at the counter.',
  },
  {
    slug: 'crm-software-development',
    title: 'Custom CRM Software',
    blurb: 'Leads, follow-ups and quotations in one pipeline, with WhatsApp built in. No more forgotten enquiries.',
  },
  {
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    blurb: 'Online stores with catalogue, UPI & COD, delivery tracking and SEO from day one. From ₹99,999.',
  },
  {
    slug: 'ai-automation',
    title: 'AI Automation',
    blurb: 'Workflow automation, AI chatbots and document processing that take the repetitive work off your team.',
  },
  {
    slug: 'web-hosting',
    title: 'Web Hosting & Maintenance',
    blurb: 'Fully managed hosting — 99.9% uptime, backups, SSL, security patches and speed monitoring. No lock-in.',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    blurb: 'Conversion-focused design — research, wireframes, prototypes and design systems.',
  },
];

/** How many cards to show. The full list is now 10 services — rendering all of
 *  them turned this into a wall of cards, so we show a window instead. */
const VISIBLE = 6;

export function RelatedServices({ exclude }: { exclude: string }) {
  // Rotate the window based on where the current page sits in the list, rather
  // than always slicing from the top. Two reasons: every service page then shows
  // a different six, and — more importantly — each service still receives inbound
  // internal links from roughly half the others. A fixed `.slice(0, 6)` would
  // have orphaned whatever sat at the bottom of the array.
  const pool = ALL_SERVICES.filter((s) => s.slug !== exclude);
  const start = Math.max(0, ALL_SERVICES.findIndex((s) => s.slug === exclude));
  const items = Array.from({ length: Math.min(VISIBLE, pool.length) }, (_, i) => pool[(start + i) % pool.length]);
  return (
    <section className="tile" style={{ paddingTop: 24, paddingBottom: 64 }}>
      <div className="wrap" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="section-head" style={{ textAlign: 'center', marginBottom: 36, justifyItems: 'center', margin: '0 auto 36px' }}>
          <div className="v3-label">Related services</div>
          <h2 className="v3-h2" style={{ textAlign: 'center', marginTop: 14 }}>
            Other things we build.
          </h2>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {items.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="related-card"
              style={{
                display: 'block',
                padding: 24,
                borderRadius: 'var(--radius-lg)',
                background: '#fff',
                border: '1px solid var(--v-hair)',
                color: 'var(--v-ink)',
                textDecoration: 'none',
                transition: 'transform 220ms ease, border-color 220ms ease, background 220ms ease',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--v-ember)',
                  marginBottom: 18,
                }}
              />
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 20,
                  fontWeight: 500,
                  letterSpacing: '-0.015em',
                  margin: '0 0 8px',
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-text)',
                  fontSize: 14,
                  lineHeight: 1.5,
                  color: 'var(--v-body)',
                  margin: 0,
                }}
              >
                {s.blurb}
              </p>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'var(--v-ember-deep)',
                }}
              >
                Learn more →
              </div>
            </Link>
          ))}
        </div>
      </div>

    </section>
  );
}

export default RelatedServices;
