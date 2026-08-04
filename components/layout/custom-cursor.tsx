'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A small ember dot that trails the pointer and swells over interactive
 * elements. Fine-pointer devices only — never shown on touch, and skipped
 * entirely when the visitor prefers reduced motion.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !calm);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const eased = { ...target };
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor="hover"], input, textarea, select, label',
      );
      setActive(Boolean(el));
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      eased.x += (target.x - eased.x) * 0.18;
      eased.y += (target.y - eased.y) * 0.18;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <div
        ref={ring}
        className="fixed left-0 top-0 rounded-full border border-ember/60 transition-[width,height,opacity,background-color] duration-400 ease-expo"
        style={{
          width: active ? 42 : 26,
          height: active ? 42 : 26,
          opacity: visible ? (active ? 1 : 0.55) : 0,
          backgroundColor: active ? 'rgba(232,114,12,0.10)' : 'transparent',
        }}
      />
      <div
        ref={dot}
        className="fixed left-0 top-0 rounded-full bg-ember transition-[width,height,opacity] duration-400 ease-expo"
        style={{
          width: active ? 4 : 6,
          height: active ? 4 : 6,
          opacity: visible ? 1 : 0,
        }}
      />
    </div>
  );
}
