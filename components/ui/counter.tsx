'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { EASE_EXPO } from '@/lib/utils';

function easeExpo(t: number) {
  // Mirrors cubic-bezier(0.16, 1, 0.3, 1) closely enough for a numeric ramp.
  return 1 - Math.pow(1 - t, 4);
}

/** Ticks from 0 to `value` the first time it scrolls into view. */
export function Counter({
  value,
  duration = 1900,
  prefix = '',
  suffix = '',
  className,
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(easeExpo(t) * value));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      <span className="tabular-nums">
        {prefix}
        {display.toLocaleString('en-US')}
      </span>
      {suffix}
    </span>
  );
}

export { EASE_EXPO };
