'use client';

import { useState } from 'react';

/**
 * "Read more" fold (owner, 2026-12-05). The folded text is always in the HTML —
 * Google and AI crawlers read it as normal page content — and any visitor can
 * open it. This is a disclosure, not hidden text.
 */
export function ReadMore({
  id,
  openLabel,
  closeLabel,
  children,
}: {
  id: string;
  openLabel: string;
  closeLabel: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="v3-more">
      <button
        type="button"
        className="v3-more-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? closeLabel : openLabel}
        <span className="v3-plus" aria-hidden="true" />
      </button>
      <div id={id} className={'v3-more-panel' + (open ? ' open' : '')}>
        <div>
          <div className="v3-more-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default ReadMore;
