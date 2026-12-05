import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/sections/Footer';

/**
 * Shared wrapper for sub-pages (/services/*, /blog/*, /locations/*).
 * Reuses Navigation + Footer so every new SEO page has identical chrome.
 */
export function SubPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      // Phase 20.3 (2026-12-05): sub-pages join the light v3 design. `.v3-sub`
      // flips the shared prose styles; `.v3` gives the homepage's tokens.
      className="v3 v3-sub"
      style={{ minHeight: '100vh', background: 'var(--v-paper)', color: 'var(--v-body)' }}
    >
      <Navigation />
      {children}
      <Footer />
    </main>
  );
}

export default SubPageLayout;
