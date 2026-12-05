'use client';

import { useEffect, useState } from 'react';

/**
 * Folds the homepage pricing cards behind a "See pricing" button (owner request,
 * 2026-12-05). The cards stay in the HTML at all times — Google indexes content
 * behind a click (tabs, accordions) normally, and the FAQ/price schema keeps
 * matching what a visitor can reach. It opens by itself when someone clearly
 * asked for pricing: the URL is /#pricing (footer link, other pages) or the nav
 * "Pricing" button fires `v3:open-pricing`.
 */
export function PricingFold({
  summary,
  children,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => { if (window.location.hash === '#pricing') setOpen(true); };
    const onAsk = () => setOpen(true);
    fromHash();
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('v3:open-pricing', onAsk);
    return () => {
      window.removeEventListener('hashchange', fromHash);
      window.removeEventListener('v3:open-pricing', onAsk);
    };
  }, []);

  return (
    <>
      <div className="v3-pr-bar">
        <div className="v3-pr-bar-text">{summary}</div>
        <button
          type="button"
          className="v3-pr-toggle"
          aria-expanded={open}
          aria-controls="pricing-panel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Hide pricing' : 'See pricing'}
          <span className="v3-plus" aria-hidden="true" />
        </button>
      </div>
      <div id="pricing-panel" className={'v3-pr-panel' + (open ? ' open' : '')}>
        <div>
          <div className="v3-pr-panel-body">{children}</div>
        </div>
      </div>
    </>
  );
}

export default PricingFold;
