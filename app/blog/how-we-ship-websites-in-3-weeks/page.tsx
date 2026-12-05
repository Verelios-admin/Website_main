import type { Metadata } from 'next';
import { SubPageLayout } from '@/components/sub-page/SubPageLayout';
import { PageHero } from '@/components/sub-page/PageHero';
import { Prose } from '@/components/sub-page/Prose';
import { ClosingCta } from '@/components/sub-page/ClosingCta';
import { AUTHOR_REF } from '@/lib/schema';

const SLUG = 'how-we-ship-websites-in-3-weeks';
const URL_PATH = `/blog/${SLUG}`;
const SITE = 'https://www.verelios.com';
const PUBLISHED = '2026-05-26';
// Bump whenever the substance changes; leave PUBLISHED alone. Content under
// three months old is materially more likely to be cited, so a stale dateModified
// on a still-accurate guide costs visibility for no reason.
const UPDATED = '2026-12-05';

export const metadata: Metadata = {
  title: 'Custom Website Development in Under 3 Weeks',
  description:
    'See exactly how Verelios Labs designs, builds and launches a custom website in under 3 weeks — the 21-day process, the tools, and what you get.',
  alternates: { canonical: `${SITE}${URL_PATH}` },
  openGraph: {
    title: 'Custom Website Development in Under 3 Weeks — Our Exact Process | Verelios Labs',
    description:
      'See exactly how we design, build and launch a custom website in under 3 weeks — the 21-day process, the tools, and what you get at each step.',
    url: `${SITE}${URL_PATH}`,
    type: 'article',
    locale: 'en_IN',
    siteName: 'Verelios Labs',
    images: [{ url: '/logo.webp', width: 1200, height: 630, alt: 'Verelios Labs — How We Ship Websites in Three Weeks' }],
    publishedTime: `${PUBLISHED}T00:00:00+05:30`,
    modifiedTime: `${UPDATED}T00:00:00+05:30`,
  },
};

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${SITE}${URL_PATH}#article`,
  headline: 'How We Ship Custom Websites in Under 3 Weeks',
  description:
    'The exact 21-day process Verelios Labs runs on every website project — tools, tight feedback loops, and the principle that "no" is a feature.',
  datePublished: `${PUBLISHED}T00:00:00+05:30`,
  dateModified: `${UPDATED}T00:00:00+05:30`,
  inLanguage: 'en-IN',
  isAccessibleForFree: true,
  articleSection: 'Process',
  keywords: 'website development process, 3-week website launch, fast website development India, Next.js website agency',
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
    { '@type': 'ListItem', position: 3, name: 'How We Ship Custom Websites in Under 3 Weeks', item: `${SITE}${URL_PATH}` },
  ],
};

export default function Post() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SubPageLayout>
        <PageHero
          eyebrow="Process · 6 min read"
          title="How we ship custom websites"
          highlight="in under 3 weeks."
          lead="The exact 21-day process we run on every website project — the tools, the tight feedback loops, and the principle that 'no' is a feature."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: 'How we ship custom websites in under 3 weeks', href: URL_PATH },
          ]}
        />

        <section className="tile" style={{ paddingTop: 24, paddingBottom: 64 }}>
          <div className="wrap" style={{ maxWidth: 760, margin: '0 auto' }}>
            <Prose>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: 'var(--v-meta)', margin: '0 0 8px' }}>By <a href="/about" style={{ color: 'inherit' }}>Sahil Chauhan</a> · Founder &amp; CEO, Verelios Labs · Published <time dateTime="2026-05-26">26 May 2026</time> · Updated <time dateTime="2026-12-05">5 December 2026</time></p>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: 'var(--v-meta)', margin: '0 0 24px' }}>What changed in this update: simple 5-page sites (live in 7–14 days) are now separated from the full 21-day schedule, standard e-commerce timing and our payment stages are added, and our project-count claim is corrected.</p>
              <div className="key-answer">
                <p>
                  Most agencies in India take 8–12 weeks to build a custom website. We deliver most websites in <strong>7–21 days</strong>, and a simple 5-page site in <strong>7–14 days</strong>. Same scope, same quality, same React + Next.js stack. The difference isn&apos;t speed of typing — it&apos;s the process. A free 15-minute scoping call on day 1 pins down every page and the one action each visitor should take. A free homepage mockup follows within 48 hours, and nothing is coded until you approve it. The build runs on a public preview link with a 30-second WhatsApp video every day, so problems surface in days, not weeks. Anything outside the day-1 scope becomes a separately quoted change request. The full 21-day schedule below is for sites with more pages, integrations or content to gather; launch is followed by 7 days of free fixes. A 5-page site starts at ₹49,999, paid 30% / 30% / 40%, and you own the code.
                </p>
              </div>
              <p>
                Here&apos;s exactly how it works.
              </p>

              <h2>The 21-day timeline</h2>
              <p>
                The whole schedule on one screen, before the detail. Every stage below has a named
                deliverable and a decision you make — there is no week where the site is simply
                &ldquo;in progress&rdquo; and you are waiting to hear back.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Days</th><th>Stage</th><th>What you get</th><th>What you do</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Day 1</td>
                      <td>Scoping call</td>
                      <td>Free 15-minute call, then a one-pager listing every page and what each is for</td>
                      <td>Answer three questions: what the business does, who visits, what one action they should take</td>
                    </tr>
                    <tr>
                      <td>Day 2–3</td>
                      <td>Mockup</td>
                      <td>Free 48-hour homepage design in Figma — real copy, real layout, no placeholder text</td>
                      <td>Approve, or ask for changes. Usually 1–2 rounds</td>
                    </tr>
                    <tr>
                      <td>Day 4–14</td>
                      <td>Build</td>
                      <td>Staging site on a public Vercel URL, plus a 30-second walkthrough video each day</td>
                      <td>Sign off daily, or send a screenshot with arrows on it</td>
                    </tr>
                    <tr>
                      <td>Day 15–18</td>
                      <td>Review &amp; content</td>
                      <td>Final review pass and your real content loaded in</td>
                      <td>Supply remaining copy and images; final sign-off</td>
                    </tr>
                    <tr>
                      <td>Day 19</td>
                      <td>Launch</td>
                      <td>Site live on your domain</td>
                      <td>Nothing — this one is on us</td>
                    </tr>
                    <tr>
                      <td>Day 20–26</td>
                      <td>Post-launch</td>
                      <td>Free support window for the fixes that only surface once real visitors arrive</td>
                      <td>Tell us what you find</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                That table is the full schedule, for a site with more pages, integrations or content still
                being written. A simple 5-page business site runs the same stages with less in each and is
                usually live in 7–14 days; most websites we build land somewhere between 7 and 21 days.
                Payment follows the stages rather than the calendar: 30% to start, 30% at mid-delivery and
                40% at launch.
              </p>
              <h3>Day 1 — free 15-minute scoping call</h3>
              <p>
                Almost always on WhatsApp or Google Meet. We ask three things: <strong>what does the business do</strong>, <strong>who is the visitor</strong>, and <strong>what one action do you want them to take</strong>. We turn that into a one-pager listing every page on the site and what each page is for.
              </p>
              <p>
                If the founder can&apos;t answer the third question in one sentence, that&apos;s the first problem we solve — and usually the most valuable part of the engagement. A site without a clear primary CTA gets built and then doesn&apos;t convert. We refuse to start without one.
              </p>

              <h3>Day 2–3 — free 48-hour mockup</h3>
              <p>
                We design the homepage in Figma. Real copy (extracted from the call), real layout, real visual hierarchy. No template, no placeholder text. The mockup is sent over WhatsApp / email with a one-line summary of the design decisions ("we put the main CTA above the fold because…").
              </p>
              <p>
                The founder either approves or asks for changes. Usually 1–2 rounds. If we&apos;re still iterating after 4 rounds, something deeper is off — usually the brief itself — and we go back to day 1.
              </p>
              <p>
                Critically: <strong>nothing gets coded until the design is approved</strong>. The biggest source of agency delays is "let&apos;s start coding and figure out design as we go" — that produces months of rework.
              </p>

              <h3>Day 4–14 — build phase with daily updates</h3>
              <p>
                The site is built in our staging environment on Vercel with a public URL the founder can open on their phone. Every day we post a 30-second WhatsApp video walking through what was built that day. The founder either signs off or sends a screenshot with arrows on it.
              </p>
              <p>
                The exact build sequence:
              </p>
              <ol>
                <li><strong>Day 4–5:</strong> homepage in code (1:1 with Figma).</li>
                <li><strong>Day 6–7:</strong> remaining pages — About, Services, Contact, etc.</li>
                <li><strong>Day 8–9:</strong> mobile responsiveness across every breakpoint (360, 414, 768, 1024, 1440, 1920).</li>
                <li><strong>Day 10–11:</strong> integrations (forms, payments, analytics, email).</li>
                <li><strong>Day 12–13:</strong> animations + polish (the 5% of the work that creates 30% of the perceived quality).</li>
                <li><strong>Day 14:</strong> SEO setup, structured data, sitemap, Google Search Console submission.</li>
              </ol>

              <h3>Day 15–18 — final review + content load</h3>
              <p>
                Founder reviews the staging site against the original spec. We populate any final copy / images they&apos;ve been gathering during the build. Run Lighthouse — must hit 90+ on mobile. Run Rich Results Test — must validate. Run accessibility scan — must clear basic WCAG.
              </p>

              <h3>Day 19 — launch</h3>
              <p>
                We point the founder&apos;s domain at Vercel, deploy production, verify analytics fires, submit sitemap to Search Console, send the launch announcement.
              </p>

              <h3>Day 20–26 — free post-launch support</h3>
              <p>
                Bug fixes, last-mile tweaks, "can we move this section here?" requests — all included in the first 7 days post-launch.
              </p>

              <h2>Three principles that make this timeline real</h2>

              <h3>1. "No" is a feature</h3>
              <p>
                The single biggest cause of website delays is scope creep — features added mid-build that nobody scoped on day 1. We refuse those in the strongest possible way: <strong>anything not on the day-1 scope doc is a change request</strong>, with its own quote and its own delivery date. This isn&apos;t a billing trick; it&apos;s a focus mechanism. It forces the founder to decide what actually matters before we burn time on it.
              </p>

              <h3>2. Tight feedback loops &gt; long planning</h3>
              <p>
                The most expensive part of any project isn&apos;t the work — it&apos;s the rework. We catch rework in days, not weeks, by showing work-in-progress every single day. If the founder is going to hate a section, we want them to hate it on Day 4 with 30 minutes invested, not Day 30 with 80 hours invested.
              </p>
              <p>
                Daily WhatsApp updates aren&apos;t a status report. They&apos;re a feedback solicitation. Every video ends with: "tell me if this is wrong before we move on."
              </p>

              <h3>3. Same stack, every project</h3>
              <p>
                We use <strong>Next.js + Tailwind + Vercel</strong> on every site. Every. Single. One. We&apos;ve delivered 50+ projects, and every website among them was built on it. We know its quirks cold. We have internal helper components, integration recipes, SEO templates ready to copy-paste. The marginal cost of building a new site on a familiar stack is a fraction of building on an unfamiliar one.
              </p>
              <p>
                Some agencies pride themselves on "we pick the right tech for the job". For under-₹5-lakh projects, this is usually marketing-speak for "we want to bill 2 extra weeks of figuring it out". The right tech for a marketing website in 2026 is Next.js. Period. Decisions made in advance ship faster than decisions made during.
              </p>

              <h2>What we don&apos;t do (and why)</h2>
              <ul>
                <li><strong>Weeks of paid workshops before any work.</strong> For a website, a 15-minute scoping call is enough to write a good brief. Multi-meeting workshops billed at ₹10k/hour are theatre.</li>
                <li><strong>Account managers.</strong> Founders talk directly to the people writing the code. Adds 0 overhead, removes a layer of telephone-game.</li>
                <li><strong>Daily standups with the client.</strong> A 30-second WhatsApp video is more honest than a Zoom meeting.</li>
                <li><strong>Project tracking software for the client to log in to.</strong> Jira / Asana / Monday adds friction for everyone. WhatsApp + a Google Doc is enough.</li>
                <li><strong>Custom Figma "design systems" for ₹15k brochure sites.</strong> If the site has 5 pages, a Figma file is enough. Design systems are for products with multiple teams and 100+ screens.</li>
              </ul>

              <h2>When 3 weeks is the wrong target</h2>
              <p>
                Some projects shouldn&apos;t be rushed. We explicitly extend the timeline for:
              </p>
              <ul>
                <li><strong>Standard e-commerce stores</strong> — catalogue, cart, Razorpay and UPI, GST invoicing (3–4 weeks, from ₹99,999).</li>
                <li><strong>Custom e-commerce with multi-vendor logic</strong> (5–8 weeks).</li>
                <li><strong>Marketplaces with two-sided flows</strong> (6–10 weeks).</li>
                <li><strong>SaaS products with billing, accounts, dashboards</strong> (8–16 weeks).</li>
                <li><strong>Sites where the founder hasn&apos;t decided the brand yet</strong> (we pause for a week while they figure it out).</li>
              </ul>
              <p>
                For these, we run the same process — daily updates, tight loops, fixed scope — just over a longer timeline.
              </p>
              <p>
                Weighing it all up? It helps to know <a href="/blog/custom-website-development-cost-india-2026">what a custom website actually costs in India</a> and <a href="/blog/how-to-choose-web-development-agency-india">how to choose a web development agency</a> before you commit to anyone.
              </p>

              <hr />

              <p>
                <strong>If you&apos;re scoping a website project</strong> — send us a two-line description. We&apos;ll come back in 48 hours with a free mockup, a fixed quote, and a delivery date. <a href="#enquire">Start here</a>.
              </p>
            </Prose>
          </div>
        </section>

        <ClosingCta heading="Want this process applied to your website?" />
      </SubPageLayout>
    </>
  );
}
