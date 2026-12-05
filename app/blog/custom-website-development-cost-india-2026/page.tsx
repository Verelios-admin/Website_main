import type { Metadata } from 'next';
import { SubPageLayout } from '@/components/sub-page/SubPageLayout';
import { PageHero } from '@/components/sub-page/PageHero';
import { Prose } from '@/components/sub-page/Prose';
import { ClosingCta } from '@/components/sub-page/ClosingCta';
import { AUTHOR_REF } from '@/lib/schema';

const SLUG = 'custom-website-development-cost-india-2026';
const URL_PATH = `/blog/${SLUG}`;
const SITE = 'https://www.verelios.com';
const PUBLISHED = '2026-05-26';
// The prose was rewritten on 2026-06-13 (commit 07a0059) to align every figure
// in this post with the ₹49,999 floor. datePublished was reused for
// dateModified, so the post claimed it had not changed since May — on a pricing
// guide, where recency is the whole value proposition, that undersells it.
// Bump this whenever the numbers or the argument change; leave PUBLISHED alone.
// 2026-12-05: answer block added, Verelios prices aligned with public/llms.txt,
// Vercel Hobby hosting advice corrected, budget rule-of-thumb maths fixed.
const UPDATED = '2026-12-05';

export const metadata: Metadata = {
  title: 'Website Development Cost in India (2026)',
  description:
    'How much does custom website development cost in India in 2026? Honest ranges by project type, what drives prices up, and what to expect at each budget tier.',
  alternates: { canonical: `${SITE}${URL_PATH}` },
  openGraph: {
    title: 'Custom Website Development Cost in India (2026 Guide) | Verelios Labs',
    description:
      'Honest ranges by project type, what drives prices up, and what to expect at each budget tier.',
    url: `${SITE}${URL_PATH}`,
    type: 'article',
    locale: 'en_IN',
    siteName: 'Verelios Labs',
    images: [{ url: '/logo.webp', width: 1200, height: 630, alt: 'Verelios Labs — Custom Website Development Cost in India' }],
    publishedTime: `${PUBLISHED}T00:00:00+05:30`,
    modifiedTime: `${UPDATED}T00:00:00+05:30`,
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${SITE}${URL_PATH}#article`,
  headline: 'Custom Website Development Cost in India (2026 Guide)',
  description:
    'How much does custom website development cost in India in 2026? Honest ranges by project type, what drives prices up, and what to expect at each budget tier.',
  datePublished: `${PUBLISHED}T00:00:00+05:30`,
  dateModified: `${UPDATED}T00:00:00+05:30`,
  inLanguage: 'en-IN',
  isAccessibleForFree: true,
  articleSection: 'Pricing',
  keywords: 'custom website development cost India, website development pricing India, web development cost 2026, custom website budget',
  author: AUTHOR_REF,
  publisher: { '@id': `${SITE}/#organization` },
  mainEntityOfPage: `${SITE}${URL_PATH}`,
  image: {
    '@type': 'ImageObject',
    url: `${SITE}/logo.webp`,
    width: 1200,
    height: 630,
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
    { '@type': 'ListItem', position: 3, name: 'Custom Website Development Cost in India (2026 Guide)', item: `${SITE}${URL_PATH}` },
  ],
};

export default function Post() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SubPageLayout>
        <PageHero
          eyebrow="Pricing · 8 min read"
          title="Custom website development cost in India"
          highlight="(2026)"
          lead="What custom websites actually cost in India in 2026 — honest ranges by project type, what drives the price up, and what to expect at each budget tier."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: 'Custom website development cost in India', href: URL_PATH },
          ]}
        />

        <section className="tile" style={{ paddingTop: 24, paddingBottom: 64 }}>
          <div className="wrap" style={{ maxWidth: 760, margin: '0 auto' }}>
            <Prose>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: 'var(--v-meta)', margin: '0 0 8px' }}>By <a href="/about" style={{ color: 'inherit' }}>Sahil Chauhan</a> · Founder &amp; CEO, Verelios Labs · Published <time dateTime="2026-05-26">26 May 2026</time> · Updated <time dateTime="2026-12-05">5 December 2026</time></p>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: 'var(--v-meta)', margin: '0 0 24px' }}>What changed in this update: our own prices and timelines now match our current rate card, the hosting advice is corrected (Vercel&apos;s free plan is for non-commercial use only), and the budgeting example&apos;s maths is fixed.</p>
              <div className="key-answer">
                <p>
                  The honest short answer: a <strong>custom website in India in 2026 costs between ₹15,000 and ₹5,00,000+</strong>, depending on what&apos;s on the page and what&apos;s behind it. A simple business website typically costs ₹15,000–₹50,000, an e-commerce store ₹50,000–₹2,00,000, and a custom web app or SaaS product ₹1,50,000–₹6,00,000 or more. After launch, budget ₹800–₹1,500 a year for the domain and ₹3,000–₹15,000 a month for maintenance. At Verelios Labs, a software company in Kanpur, a 5-page custom-coded business website starts at <strong>₹49,999</strong> and goes live in 7–14 days; websites with custom features, e-commerce or a CMS typically cost ₹1,00,000–₹3,00,000, and an online store starts at ₹99,999 and takes 3–4 weeks. Every quote is fixed before work starts and paid in milestones of 30%, 30% and 40%; a free mockup comes first, within 48 hours, and you own the code. The longer answer — which is what most founders actually need — is below.
                </p>
              </div>

              <p><strong>The ranges, by project type (2026 prices):</strong></p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Project type</th><th>Typical range</th><th>What drives it to the top of the range</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Simple business website</td>
                      <td className="price">₹15,000 – ₹50,000</td>
                      <td>Custom design rather than a theme; 5–8 unique screens instead of 3</td>
                    </tr>
                    <tr>
                      <td>E-commerce store</td>
                      <td className="price">₹50,000 – ₹2,00,000</td>
                      <td>Payment gateway, inventory, order management and a real admin panel</td>
                    </tr>
                    <tr>
                      <td>Real estate / listings</td>
                      <td className="price">₹75,000 – ₹3,00,000</td>
                      <td>Search and filtering, map integration, per-listing pages, enquiry routing</td>
                    </tr>
                    <tr>
                      <td>News / editorial</td>
                      <td className="price">₹50,000 – ₹2,50,000</td>
                      <td>A CMS your team can actually use, plus ad slots and reader-engagement tooling</td>
                    </tr>
                    <tr>
                      <td>Custom SaaS / web app</td>
                      <td className="price">₹1,50,000 – ₹6,00,000+</td>
                      <td>User accounts, dashboards, permissions, billing, and a backend built from scratch</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>What you actually pay for</h2>
              <p>
                A website price isn&apos;t one bucket — it&apos;s a sum of several. Understanding the breakdown helps you ask better questions when you get a quote.
              </p>
              <ol>
                <li><strong>Design</strong> — Figma mockups for each unique screen. About 25–35% of total cost.</li>
                <li><strong>Frontend development</strong> — the visible part. About 35–45% of total.</li>
                <li><strong>Backend &amp; integrations</strong> — forms, payments, admin panel, third-party APIs. About 20–30% if needed, ₹0 if you don&apos;t.</li>
                <li><strong>Content &amp; SEO setup</strong> — about 5–10%. Often skipped by cheap agencies — and it&apos;s exactly why their sites don&apos;t rank.</li>
                <li><strong>Hosting + domain</strong> — typically ₹0–₹5,000/year on Hostinger or Cloudflare. Vercel&apos;s free Hobby plan is not an option for a business site: its terms limit Hobby to personal or non-commercial use, so a business on Vercel needs the Pro plan, at US$20 per developer seat per month.</li>
              </ol>

              <h2>Why the same brief costs ₹15k from one agency and ₹3 lakh from another</h2>
              <h3>1. Template vs custom</h3>
              <p>
                ₹15k usually means a WordPress theme with your logo dropped in. Identical to thousands of other sites, slower, harder to rank, harder to change later. ₹50k+ usually means a custom-coded site — designed for you, owned by you, faster, easier to maintain.
              </p>
              <h3>2. Stack matters</h3>
              <p>
                A site on PHP/WordPress is fast to ship but you carry ongoing plugin-and-update cost forever. A site on <strong>React + Next.js</strong> costs slightly more upfront but ships with 90+ PageSpeed scores out of the box and almost no maintenance for years.
              </p>
              <h3>3. Number of unique screens</h3>
              <p>
                A 5-page brochure site is fundamentally cheaper than a 20-screen platform with user accounts, dashboards, search and integrations. Each unique screen needs design + frontend + (often) backend.
              </p>
              <h3>4. Custom backend or not</h3>
              <p>
                A static marketing site with a form-to-email needs no backend (₹0 of backend cost). A real-estate site with property listings, search, agent accounts and inquiry tracking needs a real backend (~30% of total).
              </p>
              <h3>5. Integrations</h3>
              <p>
                Razorpay, Stripe, GST APIs, Tally, WhatsApp Business API, Mailchimp, OAuth providers — each costs 4–16 hours of work to wire correctly. Five integrations = roughly ₹40–60k extra.
              </p>

              <h2>What each tier actually gets you</h2>
              <h3>₹15,000 – ₹30,000 — entry tier</h3>
              <ul>
                <li>5–8 pages (Home, About, Services, Contact, plus 1–3 more)</li>
                <li>Mobile-responsive design</li>
                <li>Contact form with email notifications + WhatsApp link</li>
                <li>Basic SEO (meta tags, sitemap, GSC submission)</li>
                <li>Free domain / hosting setup assistance</li>
                <li>7-day post-launch support</li>
              </ul>
              <p>
                <strong>Good for:</strong> a solo professional, a local business, an early-stage startup that just needs a credible web presence.<br/>
                <strong>Skip if:</strong> you need payments, user accounts, search, or a CMS.
              </p>

              <h3>₹50,000 – ₹1,00,000 — small business / e-commerce tier</h3>
              <ul>
                <li>10–15 pages with category structure</li>
                <li>Custom design (not a template)</li>
                <li>E-commerce: product catalog, cart, checkout, Razorpay / Stripe</li>
                <li>Or: portfolio with case studies + custom CMS for blog</li>
                <li>Full SEO setup with structured data</li>
                <li>Analytics, conversion tracking, GA4 + Search Console</li>
                <li>7-day post-launch support</li>
              </ul>
              <p>
                <strong>Good for:</strong> a real business with revenue from the website itself.
              </p>

              <h3>₹1,50,000 – ₹3,00,000 — platform tier</h3>
              <ul>
                <li>20+ unique screens / templates</li>
                <li>User accounts, login, role-based access</li>
                <li>Custom search, filtering, pagination</li>
                <li>Admin dashboard for the team</li>
                <li>Multiple integrations (payments + email + WhatsApp + analytics)</li>
                <li>30-day post-launch support, monthly maintenance available</li>
              </ul>
              <p>
                <strong>Good for:</strong> real-estate platforms, marketplaces, two-sided products, content sites with editorial workflow.
              </p>

              <h3>₹3,00,000 – ₹6,00,000+ — SaaS tier</h3>
              <ul>
                <li>Full product with user-facing app + admin + billing</li>
                <li>Subscription / metered billing (Stripe / Razorpay subscriptions)</li>
                <li>Email / notification system</li>
                <li>API for third parties</li>
                <li>Real-time features (websockets, live updates)</li>
                <li>Performance and security testing</li>
                <li>Documentation and team onboarding</li>
              </ul>
              <p>
                <strong>Good for:</strong> SaaS founders shipping a real product to paying users.
              </p>

              <h2>Hidden costs nobody tells you about</h2>
              <ul>
                <li><strong>Stock images.</strong> Free stock (Unsplash, Pexels) is great but limited. Premium stock (Shutterstock, Adobe Stock) runs ₹3,000–₹15,000.</li>
                <li><strong>Custom photography.</strong> If you want real photos of your team / office / product — budget ₹15,000–₹50,000 for a half-day shoot.</li>
                <li><strong>Copywriting.</strong> Most agencies don&apos;t include copywriting — they expect you to write the words. Budget ₹10,000–₹50,000 if you want a professional copywriter.</li>
                <li><strong>Ongoing maintenance.</strong> Budget ₹3,000–₹15,000/month after launch for security patches, bug fixes, content updates.</li>
                <li><strong>Domain renewals.</strong> ₹800–₹1,500/year. Set auto-renew.</li>
              </ul>

              <h2>What we charge (and why)</h2>
              <p>
                At Verelios Labs, our base website tier starts at <strong>₹49,999</strong> for a 5-page custom-coded site. That isn&apos;t a template you could buy for ₹10,000 — it&apos;s a hand-built, conversion-focused site that ships in 7–14 days, is engineered to load fast and rank, and is yours to own outright. We have delivered 50+ projects, and we build our websites on one stack (Next.js, Tailwind, Vercel), so we move fast without cutting corners.
              </p>
              <p>
                We price on the outcome and the speed, not on hours — and we don&apos;t compete on being the cheapest. If a quote sounds too good to be true, it usually means a templated build, surprise add-ons later, or code you never actually own.
              </p>
              <p>
                Websites with custom features, e-commerce or a CMS typically land between <strong>₹1,00,000 and ₹3,00,000</strong>; a standard online store starts at <strong>₹99,999</strong> and takes 3–4 weeks. Every project gets a fixed quote up-front and milestone payments of 30% to start, 30% at mid-delivery and 40% at launch. After launch, websites and stores get 7 days of free support, then optional hosting and maintenance from ₹3,000 a month. See <a href="/services/website-development">our website development page</a> for the full breakdown, or <a href="#enquire">request a quote</a> directly.
              </p>

              <h2>How to spot agencies that will overcharge you</h2>
              <p>
                Price is only half the decision — the other half is <a href="/blog/how-to-choose-web-development-agency-india">how to choose a web development agency</a> you can actually trust. A few pricing-specific warning signs:
              </p>
              <ul>
                <li><strong>They refuse to give a fixed quote.</strong> "Time and materials" is fine for very large projects, but on websites under ₹3 lakh it usually means the price will inflate.</li>
                <li><strong>They quote in hours, not deliverables.</strong> You don&apos;t want to pay for hours — you want to pay for a website.</li>
                <li><strong>They bill a discovery fee before showing any work.</strong> For a website, a reputable agency will give you a free 15-minute scoping call and a free mockup.</li>
                <li><strong>They don&apos;t commit to a delivery date.</strong> Vague timelines = projects that drag for months. Ask any agency to walk you through their actual schedule — here is <a href="/blog/how-we-ship-websites-in-3-weeks">how we ship a website in three weeks</a>, day by day, so you can hold ours to it.</li>
                <li><strong>They don&apos;t let you own the code.</strong> If the contract doesn&apos;t explicitly transfer IP to you, walk away.</li>
              </ul>

              <h2>How to spot agencies undercharging in ways that hurt you</h2>
              <ul>
                <li><strong>Quote under ₹10,000 for a "custom" site.</strong> That&apos;s a WordPress template. Fine if you understand what you&apos;re buying — not fine if you were sold "custom".</li>
                <li><strong>"Lifetime maintenance free".</strong> Either it&apos;s a marketing gimmick or the agency will disappear in 6 months.</li>
                <li><strong>"We&apos;ll deliver in 3 days for ₹5,000".</strong> Three days isn&apos;t enough to design, build, test and deploy anything serious.</li>
              </ul>

              <h2>So, what should you actually budget?</h2>
              <p>
                A useful rule of thumb: <strong>your website budget should be roughly 5% of your annual marketing budget</strong>. If you spend ₹10 lakh/year on Google + Meta ads, ₹50k on the site that ad traffic lands on is a no-brainer. If you spend ₹1 lakh/year on ads, 5% is only ₹5,000 — too little for a site worth sending paid traffic to — so treat the ₹15–30k entry tier as your floor.
              </p>
              <p>
                And remember: the website is a one-time cost, but it stays up for years. Most clients don&apos;t need a new website until 3–5 years later, when their brand has evolved.
              </p>

              <hr />

              <p>
                <strong>Want a fixed quote for your project?</strong> Send us a two-line message describing what you want to build. We&apos;ll send a free 48-hour mockup and a written quote — no commitment, no upfront payment. <a href="#enquire">Start here</a>.
              </p>
            </Prose>
          </div>
        </section>

        <ClosingCta heading="Get a fixed quote in 48 hours" />
      </SubPageLayout>
    </>
  );
}
