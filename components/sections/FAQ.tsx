'use client';

import { useState, type ReactNode } from 'react';

const FAQS = [
  {
    q: 'How long does it take to build a website or app?',
    a: 'Simple websites take 7–14 days, e-commerce stores 3–4 weeks, mobile apps 3–5 weeks, and ERP or custom software 4–8 weeks. We share a clear timeline before we start.',
  },
  {
    q: 'What is your pricing model?',
    a: 'We work on a milestone-based payment model — 30% to start, 30% at mid-delivery, and 40% at launch. You only pay as you see progress. No hidden charges, no surprises.',
  },
  {
    q: 'Do you build mobile apps for both iOS and Android?',
    a: 'Yes. We build cross-platform apps using React Native and Flutter, which means your app works on both iOS and Android from a single codebase — saving you time and money.',
  },
  {
    q: 'What happens after my project launches?',
    a: 'Websites and mobile apps come with 7 days of free post-launch support for bug fixes and tweaks. Software projects (ERP, CRM, billing and inventory, custom software and AI automation) come with 30 days. After that, we offer affordable monthly maintenance plans to keep everything secure and updated.',
  },
  {
    q: 'Can I see a mockup before committing?',
    a: 'Absolutely. We provide a free mockup or prototype within 48 hours of our first conversation. No payment or commitment required — we want you to see our quality before you decide.',
  },
  {
    q: 'Do you help with SEO and getting found on Google?',
    a: 'Every project includes free basic SEO setup — proper meta tags, sitemap, performance optimisation, and structured data. For advanced SEO (content strategy, link building, ongoing optimisation), we offer add-on packages.',
  },
  {
    q: 'What technologies do you use?',
    a: 'We use modern, battle-tested technologies: React, Next.js, React Native, Flutter, Node.js, MongoDB, PostgreSQL, Firebase, and AWS/Vercel for hosting. We choose the best stack for your specific needs.',
  },
  {
    q: 'How do we communicate during the project?',
    a: 'You get a dedicated project manager on WhatsApp for instant communication. We share daily / weekly progress updates and you can give feedback in real time — no waiting for scheduled meetings.',
  },
  {
    q: 'Where in Kanpur is Verelios Labs located?',
    a: 'We\'re based at 126/103-1, Nand Lal Chauraha, B Block, Govind Nagar, Kanpur, Uttar Pradesh 208006. We\'re open 24 hours, every day, and you\'re welcome to meet us in person or talk over WhatsApp before starting a project.',
  },
  {
    q: 'Do you work with local businesses in Kanpur?',
    // Wording matches the FAQPage schema verbatim; the only change is an
    // in-content link to the Kanpur landing page (stronger than a footer link).
    a: (
      <>
        Yes. As website, app and custom software developers based in Govind Nagar, we work with local businesses right across{' '}
        <a href="/locations/kanpur" style={{ color: 'inherit', textDecoration: 'underline' }}>
          Kanpur
        </a>{' '}
        — shops, clinics, schools, real-estate firms and startups — as well as founders across India. Local clients can meet us face to face; everyone gets the same free 48-hour mockup and milestone-based payment.
      </>
    ),
  },
];

const ARROW = (
  <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

/* Every answer stays in the HTML while closed (it must match the FAQPage
   JSON-LD in app/page.tsx word for word); only its row height animates. */
function FaqItem({
  q,
  a,
  i,
  open,
  onToggle,
}: {
  q: string;
  a: ReactNode;
  i: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={'v3-acc-item' + (open ? ' open' : '')}>
      <button
        type="button"
        id={`faq-q-${i + 1}`}
        className="v3-acc-q v3c-faq-q"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-a-${i + 1}`}
      >
        <span>{q}</span>
        <span className="v3-plus" aria-hidden="true" />
      </button>
      <div className="v3-acc-a" id={`faq-a-${i + 1}`} role="region" aria-labelledby={`faq-q-${i + 1}`}>
        <div>
          <div className="v3-body v3c-faq-a">{a}</div>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  // One answer open at a time; every row starts closed.
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="v3-section v3c-faq">
      <div className="v3-wrap v3c-faq-grid">
        <div className="v3c-faq-head">
          <div className="v3-label">FAQ</div>
          <h2 className="v3-h2">
            Things <br />
            founders ask.
          </h2>
          <p className="v3-lead">
            Still curious? Send us a message — we usually reply within the hour.
          </p>
          <a href="#contact" className="v3-link v3c-faq-link">
            Ask a question {ARROW}
          </a>
        </div>
        <div className="v3c-faq-list">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              i={i}
              open={openIdx === i}
              onToggle={() => setOpenIdx((cur) => (cur === i ? null : i))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
