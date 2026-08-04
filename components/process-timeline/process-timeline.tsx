'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Reveal } from '@/components/ui/reveal';
import { processSteps } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * One continuous thread runs through all five steps and fills with ember as the
 * section scrolls. Nodes light up as the fill passes them — horizontal on
 * desktop, vertical on mobile, but the same single line either way.
 */
export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 78%', 'end 62%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 22,
    restDelta: 0.001,
  });

  const fill = useTransform(smooth, [0, 1], ['0%', '100%']);

  useMotionValueEvent(smooth, 'change', (v) => {
    const next = Math.min(processSteps.length, Math.floor(v * processSteps.length + 0.35));
    setActive(next);
  });

  const isLit = (i: number) => (reduced ? true : i < active);

  return (
    <section
      className="relative overflow-hidden bg-paper-dim py-section"
      aria-labelledby="process-heading"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="process-heading" className="mt-7 font-display text-display-lg text-ink">
              A simple process.
              <span className="block text-ink/45">Powerful outcomes.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7 lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-ink-600/80">
              Five steps from first conversation to funds drawn. We stay on the deal the
              whole way — you are never handed to a call centre.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20 lg:mt-28">
          {/* The thread — runs down the page on mobile, across it on desktop. */}
          <div
            aria-hidden
            className="absolute left-[1.4rem] top-2 h-[calc(100%-1rem)] w-px overflow-hidden bg-black/10 lg:hidden"
          >
            <motion.div
              className="w-full bg-gradient-to-b from-ember to-ember-bright"
              style={reduced ? { height: '100%' } : { height: fill }}
            />
          </div>
          <div
            aria-hidden
            className="absolute left-0 top-[1.4rem] hidden h-px w-full bg-black/10 lg:block"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-ember to-ember-bright"
              style={reduced ? { width: '100%' } : { width: fill }}
            />
            <motion.span
              className="absolute top-1/2 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-bright shadow-[0_0_18px_4px_rgba(245,166,35,0.6)]"
              style={reduced ? { left: '100%' } : { left: fill }}
            />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
            {processSteps.map((step, i) => (
              <li key={step.number} className="relative pl-14 lg:pl-0">
                <span
                  className={cn(
                    'absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border bg-paper-dim transition-all duration-600 ease-expo lg:relative lg:mb-8',
                    isLit(i)
                      ? 'border-ember bg-ember text-ink shadow-[0_0_0_6px_rgba(232,114,12,0.12)]'
                      : 'border-black/15 text-ink/40',
                  )}
                >
                  <span className="text-[0.7rem] font-semibold tabular-nums">
                    {step.number}
                  </span>
                </span>

                <h3
                  className={cn(
                    'font-display text-xl transition-colors duration-600 ease-expo lg:text-2xl',
                    isLit(i) ? 'text-ink' : 'text-ink/55',
                  )}
                >
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-600/70 lg:pr-6">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
