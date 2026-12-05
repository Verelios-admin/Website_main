import type { MetadataRoute } from 'next';

// Generated sitemap, replacing the hand-maintained public/sitemap.xml.
//
// Why this exists: the static file had to be edited by hand in the same commit as
// every new route, with nothing enforcing that pairing — one forgotten edit and a
// page silently drops out of the sitemap. Driving it from this list means adding a
// route means adding one line here, in TypeScript, where a typo is a build error.
//
// `output: 'export'` is fine with this — Next runs sitemap.ts at BUILD time and
// writes a static out/sitemap.xml. There is no server involved at request time.
//
// LASTMOD POLICY: the date is the last time the page's CONTENT meaningfully
// changed — not the last time any character in the file moved. A blanket "today"
// stamp on every URL is a freshness signal Google learns to discount, so keep
// these honest: only bump a date when a human would agree the page changed.
//
// Deliberately NOT included:
//   • /privacy-policy, /terms-of-service, /cookie-policy — all `noindex, follow`.
//     A sitemap is a list of pages you want indexed, so listing noindex pages
//     sends Google contradictory instructions.
//   • hreflang alternates — the old sitemap declared en-IN + en + x-default all
//     pointing at the SAME url, on 1 of 24 entries. Self-referential alternates on
//     a single-language, single-region site carry no routing signal and were pure
//     maintenance surface. Re-add only if a real second locale ships.

const SITE = 'https://www.verelios.com';

/** Date each page's content last meaningfully changed (Asia/Kolkata calendar day). */
const PAGES: Array<{ path: string; lastmod: string; priority: number }> = [
  // Core — schema, hero rendering and metadata substantively reworked 2026-07-28;
  // 2026-08-23 added the services-hub link and corrected the entity/offer schema.
  // 2026-10-28 (Phase 16): entity line + schema now name the AI consultancy; NAP fixed.
  // 2026-11-19: free-support terms (7 days websites/apps, 30 days software) restated in
  // the FAQ, pricing and "why us" copy. The same change moved /services and /about.
  // 2026-12-05: redesign v3 — new H1 ("The AI-first software studio."), hero copy and the
  // "Four ways to work with us" section.
  { path: '/', lastmod: '2026-12-05', priority: 1.0 },

  // Service pages (national intent: "… in India").
  { path: '/services', lastmod: '2026-11-19', priority: 0.8 },
  // 2026-11-19: simple-site delivery (7–14 days) and larger-app range (₹1,50,000–₹30,00,000)
  // aligned on these two pages and their Kanpur twins.
  { path: '/services/website-development', lastmod: '2026-11-19', priority: 0.9 },
  { path: '/services/mobile-app-development', lastmod: '2026-11-19', priority: 0.9 },
  // 2026-11-19: full multi-module ERP floor aligned to ₹1,50,000 on this page, /services/erp,
  // the Kanpur ERP page and the 2 ERP posts.
  { path: '/services/custom-software-development', lastmod: '2026-11-19', priority: 0.8 },
  { path: '/services/ai-automation', lastmod: '2026-10-28', priority: 0.8 },
  { path: '/services/erp', lastmod: '2026-11-19', priority: 0.8 },
  { path: '/services/billing-inventory-software', lastmod: '2026-09-07', priority: 0.9 },
  { path: '/services/crm-software-development', lastmod: '2026-09-07', priority: 0.8 },
  { path: '/services/ecommerce-development', lastmod: '2026-09-07', priority: 0.8 },
  { path: '/services/web-hosting', lastmod: '2026-09-07', priority: 0.7 },
  { path: '/services/ui-ux-design', lastmod: '2026-09-07', priority: 0.7 },

  // Location pages (local intent: "… in Kanpur").
  // 2026-12-05 (Phase 20.1): front-loaded 150-word answer block added.
  { path: '/locations/kanpur', lastmod: '2026-12-05', priority: 0.9 },
  { path: '/locations/kanpur/website-development', lastmod: '2026-11-19', priority: 0.9 },
  { path: '/locations/kanpur/mobile-app-development', lastmod: '2026-11-19', priority: 0.8 },
  { path: '/locations/kanpur/ai-development', lastmod: '2026-10-28', priority: 0.8 },
  // New 2026-10-28 (Phase 16): the only page targeting "AI consulting/consultancy in Kanpur".
  { path: '/locations/kanpur/ai-consulting', lastmod: '2026-10-28', priority: 0.9 },
  { path: '/locations/kanpur/erp-software', lastmod: '2026-11-19', priority: 0.8 },
  // Already ranks #1 in the Kanpur local pack — hence priority 0.9, matching
  // the other proven local intents.
  { path: '/locations/kanpur/billing-inventory-software', lastmod: '2026-09-07', priority: 0.9 },
  // New 2026-08-23. CRM was the only service with a national page and no Kanpur
  // twin, while already ranking around #7 for the local query — the same gap
  // that billing had before its page went in.
  // 2026-10-28: Kanpur-only walkthrough + local FAQs (GSC flagged it as a duplicate).
  { path: '/locations/kanpur/crm-software-development', lastmod: '2026-10-28', priority: 0.9 },

  // 2026-12-05 (Phase 20.2): ten posts refreshed with real updates (facts re-checked,
  // 134–167-word opening answers, competitor entries re-verified) — dateModified matches.
  // Blog. lastmod = the date the post's prose last really changed: its
  // UPDATED/MODIFIED constant if it has one, otherwise PUBLISHED, in the matching
  // app/blog/<slug>/page.tsx. Keep it equal to the post's schema dateModified.
  // 2026-11-19: the hub lists every post, so it changes when a post is added —
  // newest listed post is 2026-11-10.
  { path: '/blog', lastmod: '2026-11-10', priority: 0.7 },
  // New 2026-09-07. Two national cost guides (highest search volume in our
  // space) plus three Kanpur-local guides, which is where this domain can
  // realistically rank today. Priority 0.7 matches the other cost guide.
  { path: '/blog/erp-software-cost-india-2026', lastmod: '2026-11-19', priority: 0.7 },
  { path: '/blog/mobile-app-development-cost-india-2026', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/tally-to-custom-erp-kanpur-factories', lastmod: '2026-11-19', priority: 0.7 },
  { path: '/blog/gst-billing-software-kanpur-traders', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/why-businesses-lose-enquiries-crm-kanpur', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/best-ai-development-companies-kanpur-2026', lastmod: '2026-10-28', priority: 0.7 },
  { path: '/blog/best-website-development-companies-kanpur-2026', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/best-app-development-companies-kanpur-2026', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/best-erp-software-companies-kanpur-2026', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/ai-automation-for-indian-businesses-2026', lastmod: '2026-10-28', priority: 0.7 },
  { path: '/blog/ai-chatbot-for-business-india', lastmod: '2026-12-05', priority: 0.6 },
  // Prose rewritten 2026-06-13 to align every figure with the ₹49,999 floor,
  // so lastmod tracks that rather than the original publish date.
  // 2026-11-19: these three were edited 2026-08-30 (their dateModified), but
  // lastmod still showed the older date. Keep lastmod = the prose's last real edit.
  { path: '/blog/custom-website-development-cost-india-2026', lastmod: '2026-12-05', priority: 0.7 },
  { path: '/blog/how-to-choose-web-development-agency-india', lastmod: '2026-12-05', priority: 0.6 },
  { path: '/blog/how-we-ship-websites-in-3-weeks', lastmod: '2026-12-05', priority: 0.6 },

  // Phase 17 (2026-11-10): "For US businesses". The only pages written for US
  // buyers (USD, US hours); everything else targets India.
  { path: '/us', lastmod: '2026-11-10', priority: 0.9 },
  { path: '/us/ai-order-entry-automation', lastmod: '2026-11-10', priority: 0.9 },
  { path: '/us/ai-customer-service-for-ecommerce', lastmod: '2026-11-10', priority: 0.8 },
  { path: '/us/freight-billing-automation', lastmod: '2026-11-10', priority: 0.8 },
  { path: '/us/ai-front-office-for-home-services', lastmod: '2026-11-10', priority: 0.8 },
  { path: '/us/order-entry-cost-calculator', lastmod: '2026-11-10', priority: 0.8 },
  { path: '/blog/order-entry-clerk-vs-ai-cost-2026', lastmod: '2026-11-10', priority: 0.7 },
  { path: '/blog/hire-customer-service-rep-or-ai-2026', lastmod: '2026-11-10', priority: 0.7 },

  // About — author/company credentials page (E-E-A-T).
  { path: '/about', lastmod: '2026-11-19', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, lastmod, priority }) => ({
    // Trailing-slash-free form, matching every page's own <link rel="canonical">
    // and what the host serves. `/` is the one exception.
    url: path === '/' ? `${SITE}/` : `${SITE}${path}`,
    lastModified: lastmod,
    priority,
  }));
}
