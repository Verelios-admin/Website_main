import dynamic from 'next/dynamic';
import type { Metadata } from 'next';
import { SOCIAL_PROFILES } from '@/lib/schema';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/sections/Hero';

// Below-the-fold sections — server-rendered into the HTML (good for SEO),
// but their JavaScript chunks are split out and load after the hero, so
// the main thread is free during the FCP/LCP window on mobile.
const TrustedBy     = dynamic(() => import('@/components/sections/TrustedBy'));
const Services      = dynamic(() => import('@/components/sections/Services'));
const Industries    = dynamic(() => import('@/components/sections/Industries'));
const Portfolio     = dynamic(() => import('@/components/sections/Portfolio'));
const Process       = dynamic(() => import('@/components/sections/Process'));
const About         = dynamic(() => import('@/components/sections/About'));
const Studio        = dynamic(() => import('@/components/sections/Studio'));
const Pricing       = dynamic(() => import('@/components/sections/Pricing'));
const Testimonials  = dynamic(() => import('@/components/sections/Testimonials'));
const FAQ           = dynamic(() => import('@/components/sections/FAQ'));
const Contact       = dynamic(() => import('@/components/sections/Contact'));
const Footer        = dynamic(() => import('@/components/sections/Footer'));

// Client-only UI — loaded after paint, no SSR needed.
const Toaster        = dynamic(() => import('@/components/ui/toaster'), { ssr: false });
const WhatsAppButton = dynamic(() => import('@/components/WhatsAppButton'), { ssr: false });
const StickyCTA      = dynamic(() => import('@/components/StickyCTA'), { ssr: false });
// Removed: ScrollProgress, CursorGlow — both read as "generic AI portfolio
// template" tricks. Real-business sites don't have them.

// ============================================================
// Homepage-specific structured data (JSON-LD).
// These describe content that lives on the homepage — the business with
// its reviews/ratings, the 3-week process (HowTo), the FAQ section, and
// the homepage section breadcrumb. Site-wide Organization + WebSite schema
// lives in app/layout.tsx.
// ============================================================
const SITE_URL = 'https://www.verelios.com';

// The homepage declares its OWN canonical (with trailing slash, matching the
// sitemap). This replaces the old layout-level canonical that used to be
// stamped onto every page. Title/description are inherited from app/layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: `${SITE_URL}/` },
};

// Verelios Labs' Google Business Profile — added to sameAs so Google can tie
// this website entity to the verified GBP listing (strongest entity signal).
const GBP_URL = 'https://maps.google.com/?cid=14836397169245208617';

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id':   `${SITE_URL}/#localbusiness`,
  name: 'Verelios Labs',
  // "Verelios Web & App Studio" was dropped 2026-08-23: it appears nowhere in
  // visible copy and does not match the Google Business Profile, so it worked
  // against the name-matching it was meant to help.
  alternateName: ['Verelios'],
  url: SITE_URL,
  telephone: '+91-8299522798',
  email: 'contact@verelios.com',
  // Google accepts either a normalised number of currency signs OR a numerical
  // range. A repeated ₹ glyph is neither convention, so use the real range that
  // matches the visible pricing copy.
  priceRange: '₹49,999–₹5,00,000+',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '126/103-1, Nand Lal Chauraha, B Block, Govind Nagar',
    addressLocality: 'Kanpur',
    addressRegion: 'Uttar Pradesh',
    postalCode: '208006',
    addressCountry: 'IN',
  },
  geo: {
    // Exact Google Business Profile pin (Govind Nagar, Kanpur).
    '@type': 'GeoCoordinates',
    latitude: 26.450440,
    longitude: 80.304540,
  },
  hasMap: 'https://maps.google.com/?cid=14836397169245208617',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  image: `${SITE_URL}/logo.webp`,
  logo:  `${SITE_URL}/logo.webp`,
  description:
    'Software company and AI consultancy in Govind Nagar, Kanpur, serving clients across India — custom websites, mobile apps, business software and AI automation, from idea to launch in weeks. Free 48-hour mockup, milestone-based payment.',
  // 2024 — confirmed by the owner against the verified Google Business Profile.
  // Must stay identical to the Organization node in app/layout.tsx, which renders
  // on EVERY page: when the two disagree, this page ships two conflicting
  // foundingDate values in its own structured data, which weakens entity
  // consolidation rather than strengthening it. /about and public/llms.txt also
  // say 2024. Change all of them together or none of them.
  foundingDate: '2024',
  // Mirrors the four categories on the verified Google Business Profile —
  // Software company (primary), Web Designer, Marketing agency and Internet
  // marketing service. Declaring them here means the entity Google builds from
  // the site agrees with the entity it builds from the GBP. Order follows the
  // GBP, primary category first. Every ID was checked against the Wikidata API
  // on 2026-11-19 (two earlier IDs pointed at the Order of Australia and a
  // village in Karnataka). Re-check the label before changing any of them.
  additionalType: [
    'https://www.wikidata.org/wiki/Q1058914',  // software company        → GBP "Software company" (primary)
    'https://www.wikidata.org/wiki/Q190637',   // web design              → GBP "Web Designer"
    'https://www.wikidata.org/wiki/Q9592701',  // marketing agency        → GBP "Marketing agency"
    'https://www.wikidata.org/wiki/Q1323528',  // digital marketing       → GBP "Internet marketing service"
  ],
  areaServed: [
    // Home base — Kanpur + Uttar Pradesh. Only Kanpur is a physical location; the
    // ONE office is 126/103-1, Nand Lal Chauraha, B Block, Govind Nagar. Everywhere else on this list is
    // served remotely, which is also how the GBP service area is set. Do not
    // reintroduce an on-site claim for any other city — the GBP description
    // previously implied a second Bangalore office and it was not accurate.
    //
    // Trimmed 2026-08-23: Maharashtra, Bangalore, Pune, Mumbai and Delhi were
    // listed as peers of Kanpur with no page, no client story and no content
    // behind any of them. Claiming a service area the site cannot substantiate
    // dilutes the local signal that Kanpur actually earns. India already covers
    // remote work everywhere; name a city here only once a page backs it.
    { '@type': 'City',    name: 'Kanpur' },
    { '@type': 'City',    name: 'Lucknow' },
    { '@type': 'State',   name: 'Uttar Pradesh' },
    { '@type': 'Country', name: 'India' },
  ],
  serviceArea: { '@type': 'Country', name: 'India' },
  sameAs: [...SOCIAL_PROFILES, GBP_URL],
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
  // NOTE: aggregateRating + review are deliberately ABSENT here, and must not be
  // re-added. Google's review-snippet policy forbids "self-serving" reviews — a
  // business marking up ratings of ITSELF on its OWN site is ineligible for the
  // star rich result no matter how genuine the underlying reviews are. Our 57
  // Google reviews are real, but authoring the JSON-LD about ourselves is the
  // separate violation, and repeating it across sibling URLs is the pattern the
  // spam guidelines describe as reviews-markup abuse (GSC already raised a
  // "Review has multiple aggregate ratings" error on this property once).
  // The visible star rating and testimonials stay on the page — they work as
  // social proof without the markup. If a rating rich result is ever wanted, the
  // only compliant route is a third-party platform's official embed.
  // Mirrors the ten cards in components/sections/Services.tsx one-for-one, in
  // the same order. Every Service carries a `url` pointing at its own page, so the
  // offer and the landing page are one entity rather than two loose facts.
  //
  // Price floors are ONLY declared where the service page itself states a
  // starting figure, and always via priceSpecification.minPrice rather than a bare
  // `price` (which would assert an exact figure we do not claim). UI/UX quotes per
  // project and states no floor, so it carries no price at all. Hosting is the one
  // recurring line, hence unitText MONTH. If a page's stated price changes, change
  // it here in the same commit.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software Development Services',
    itemListElement: [
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 49999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'Business Website Development',
          url: `${SITE_URL}/services/website-development`,
          description:
            'Custom responsive websites built with React & Next.js to convert visitors into customers. SEO-optimised, mobile-first design.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 99999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'Mobile App Development',
          url: `${SITE_URL}/services/mobile-app-development`,
          description:
            'Cross-platform mobile apps for iOS and Android using React Native & Flutter. From concept to both app stores in weeks.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 99999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'E-commerce Development',
          url: `${SITE_URL}/services/ecommerce-development`,
          description:
            'Online stores with catalogue, cart, Razorpay & UPI, cash on delivery, delivery tracking and GST invoicing. SEO built in from day one.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 149999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Software Development',
          url: `${SITE_URL}/services/custom-software-development`,
          description:
            'Internal tools, dashboards and platforms built around your workflow. Full-stack Node.js & TypeScript, with API development and system integration.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 99999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'ERP Software Development',
          url: `${SITE_URL}/services/erp`,
          description:
            'Custom ERP covering inventory, manufacturing, procurement, accounting and reporting, with Tally and GST integration. You own the code.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 99999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'Billing & Inventory Software',
          url: `${SITE_URL}/services/billing-inventory-software`,
          description:
            'GST billing with live stock across godowns, e-invoicing, e-way bills, batch and expiry tracking and barcode scanning. The counter keeps working offline.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 99999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'CRM Software Development',
          url: `${SITE_URL}/services/crm-software-development`,
          description:
            'Leads, follow-ups, quotations and deals in one pipeline, with WhatsApp Business API, field sales tracking and source-wise revenue reporting.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 49999,
        },
        itemOffered: {
          '@type': 'Service',
          name: 'AI Automation',
          url: `${SITE_URL}/services/ai-automation`,
          description:
            'Workflow automation, AI chatbots, LLM integrations and document processing built on the tools your team already uses.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        // Phase 16. The first consultation is free and no consulting fee is
        // published, so this Offer carries no price; builds that come out of it
        // are priced under AI Automation above (from ₹49,999).
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Consulting',
          url: `${SITE_URL}/locations/kanpur/ai-consulting`,
          description:
            'AI consulting in Kanpur — workflow audit, AI use-case discovery, ROI estimate and a written roadmap, then the build if it pays off. First consultation free.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: [
            { '@type': 'City', name: 'Kanpur' },
            { '@type': 'State', name: 'Uttar Pradesh' },
          ],
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'UI/UX Design',
          url: `${SITE_URL}/services/ui-ux-design`,
          description:
            'User research, wireframing, prototyping and design systems. Conversion-focused interfaces that delight users.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
      {
        '@type': 'Offer',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          priceCurrency: 'INR',
          minPrice: 3000,
          unitText: 'MONTH',
        },
        itemOffered: {
          '@type': 'Service',
          name: 'Managed Hosting, Maintenance & Performance',
          url: `${SITE_URL}/services/web-hosting`,
          description:
            'Managed hosting with 99.9% uptime, daily backups, free SSL and security patches, plus speed audits and ongoing fixes. No lock-in.',
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'India' },
        },
      },
    ],
  },
};

// NOTE: The homepage BreadcrumbList (anchor-based: #services, #work, …) and the
// HowTo block were removed. Anchors aren't a real page hierarchy, so Google
// ignores/flags that breadcrumb; HowTo rich results were retired by Google in
// Sept 2023, so that markup earned nothing. The 4-step process stays as visible
// on-page content. Genuine URL-hierarchy breadcrumbs live on the sub-pages.

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does it take to build a website or app?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Simple websites take 7–14 days, e-commerce stores 3–4 weeks, mobile apps 3–5 weeks, and ERP or custom software 4–8 weeks. We share a clear timeline before we start.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is your pricing model?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We work on a milestone-based payment model — 30% to start, 30% at mid-delivery, and 40% at launch. No hidden charges.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you build mobile apps for both iOS and Android?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build cross-platform apps using React Native and Flutter, so your app works on both iOS and Android from a single codebase.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I see a mockup before committing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. We provide a free mockup or prototype within 48 hours of our first conversation. No payment or commitment required.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens after my project launches?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Websites and mobile apps come with 7 days of free post-launch support for bug fixes and tweaks. Software projects (ERP, CRM, billing and inventory, custom software and AI automation) come with 30 days. After that, we offer affordable monthly maintenance plans.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you help with SEO and getting found on Google?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every project includes free basic SEO setup — proper meta tags, sitemap, performance optimisation and structured data. Advanced SEO is available as an add-on.',
      },
    },
    {
      '@type': 'Question',
      name: 'What technologies do you use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'React, Next.js, React Native, Flutter, Node.js, MongoDB, PostgreSQL, Firebase, and AWS/Vercel for hosting. We choose the best stack for your needs.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do we communicate during the project?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You get a dedicated project manager on WhatsApp for instant communication. Daily/weekly progress updates and real-time feedback.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where in Kanpur is Verelios Labs located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We are based at 126/103-1, Nand Lal Chauraha, B Block, Govind Nagar, Kanpur, Uttar Pradesh 208006. We are open 24 hours, every day, and you are welcome to meet us in person or talk over WhatsApp before starting a project.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you work with local businesses in Kanpur?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. As website, app and custom software developers based in Govind Nagar, we work with local businesses right across Kanpur — shops, clinics, schools, real-estate firms and startups — as well as founders across India. Local clients can meet us face to face; everyone gets the same free 48-hour mockup and milestone-based payment.',
      },
    },
  ],
};

export default function Home() {
  return (
    <main id="main-content" className="v3">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navigation />
      <Hero />
      <TrustedBy />
      <Services />
      <Industries />
      <Portfolio />
      <Process />
      <About />
      <Studio />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <StickyCTA />
      <Toaster />
    </main>
  );
}
