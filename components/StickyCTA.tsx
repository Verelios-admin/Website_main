'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { trackMetaLead } from '@/components/MetaPixel';
import { trackWhatsAppClick } from '@/lib/gtag';

export function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 700 && !dismissed) setVisible(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  if (!visible) return null;

  return (
    <div
      className="sticky-cta"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 40,
        background: 'rgba(255,255,255,0.96)',
        color: 'var(--v-ink)',
        borderTop: '1px solid var(--v-hair)',
        boxShadow: '0 -12px 30px -24px rgba(29,28,26,0.4)',
        backdropFilter: 'saturate(160%) blur(12px)',
        animation: 'cta-slide 480ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
      }}
    >
      <div
        className="sticky-cta-inner"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '12px 22px',
          maxWidth: 1440,
          margin: '0 auto',
        }}
      >
        <div
          className="sticky-cta-text"
          style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--v-ember)',
              flexShrink: 0,
            }}
          />
          <p
            style={{
              margin: 0,
              fontSize: 14,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minWidth: 0,
            }}
          >
            <strong style={{ fontWeight: 600 }}>Free mockup in 48 hours</strong>{' '}
            <span style={{ color: 'var(--v-meta)' }} className="sticky-cta-tail">
              — no commitment needed.
            </span>
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <button
            onClick={() => {
              trackMetaLead();
              trackWhatsAppClick('Sticky CTA — Get quote');
              window.open(
                'https://wa.me/918471094125?text=Hi%20Verelios%20Labs!%20I%27d%20like%20a%20free%20quote%20for%20my%20project.',
                '_blank'
              );
            }}
            className="btn-pill press"
            style={{ padding: '8px 14px', fontSize: 13, whiteSpace: 'nowrap' }}
          >
            Get quote →
          </button>
          <button
            onClick={() => {
              setDismissed(true);
              setVisible(false);
            }}
            aria-label="Dismiss banner"
            style={{
              // 44x44 is the touch-target floor. The icon stays 16px — the button
              // grows around it, so the look is unchanged and the tap area is not.
              background: 'transparent',
              border: 0,
              color: 'var(--v-meta)',
              width: 44,
              height: 44,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StickyCTA;
