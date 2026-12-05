'use client';

import { useEffect, useRef, useState } from 'react';

/* Count-up — animates from 0 to the target when it scrolls into view.
   SSR + first paint render the REAL number, so visitors with JS disabled,
   search-engine crawlers, and anyone who doesn't scroll always see the true
   value — never "0". If the number is already on screen at load it is left
   alone (no reset-to-0 flash). One rAF loop, no React re-render per frame
   beyond the value itself. */
export function CountUp({
  to,
  suffix = '',
  prefix = '',
  duration = 1400,
  startDelay = 0,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  startDelay?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    let rafId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const startCount = () => {
      const start = performance.now();
      setVal(0);
      const tick = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / duration);
        setVal(Math.round((1 - Math.pow(1 - t, 3)) * to));
        if (t < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          timer = setTimeout(startCount, startDelay);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (timer) clearTimeout(timer);
      cancelAnimationFrame(rafId);
    };
  }, [to, duration, startDelay]);

  return <span ref={ref}>{prefix}{val}{suffix}</span>;
}

export default CountUp;
