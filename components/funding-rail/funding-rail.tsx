'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Eyebrow } from '@/components/ui/eyebrow';
import { QuietLink } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { solutions } from '@/lib/data/solutions';
import { img, unsplash } from '@/lib/images';
import { cn } from '@/lib/utils';

/**
 * Snap-scrolling rail of funding solutions. Desktop gets arrow controls and a
 * progress rule; touch devices simply swipe. Cards lift and reveal their
 * description under an ember wash on hover/focus.
 */
export function FundingRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setProgress(p);
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector('[data-card]') as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-paper py-section"
      aria-labelledby="funding-rail-heading"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Our solutions</Eyebrow>
            <h2
              id="funding-rail-heading"
              className="mt-7 font-display text-display-lg text-ink"
            >
              Funding solutions.
              <span className="block text-ink/45">Built around your business.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-base leading-relaxed text-ink-600/80">
              From startup funding to expansion, asset finance and cross-border trade,
              our capital solutions are structured around what the business actually
              needs — not what a product sheet allows.
            </p>
            <div className="mt-7 flex items-center gap-8">
              <QuietLink href="/solutions">All solutions</QuietLink>
              <span className="text-[0.7rem] uppercase tracking-wider2 text-ink-600/45">
                {solutions.length} facilities
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Rail is deliberately full-bleed to the right so it reads as continuing
          past the viewport edge rather than sitting inside a box. */}
      <div className="relative mt-16 lg:mt-20">
        <div
          ref={railRef}
          className="rail-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-gutter pb-4"
          role="region"
          aria-label="Funding solutions carousel"
          tabIndex={0}
        >
          {solutions.map((s, i) => (
            <Link
              key={s.slug}
              data-card
              href={`/solutions#${s.slug}`}
              className="group relative aspect-[3/4] w-[76vw] shrink-0 snap-start overflow-hidden bg-ink transition-transform duration-600 ease-expo hover:-translate-y-2 focus-visible:-translate-y-2 sm:w-[42vw] lg:aspect-[4/5] lg:w-[22.5rem]"
            >
              <Image
                src={unsplash(img[s.image], 900, 70)}
                alt=""
                fill
                sizes="(max-width: 640px) 76vw, (max-width: 1024px) 42vw, 22.5rem"
                className="object-cover transition-transform duration-900 ease-expo group-hover:scale-[1.06]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-ember/85 via-ember/20 to-transparent opacity-0 transition-opacity duration-600 ease-expo group-hover:opacity-100 group-focus-visible:opacity-100" />
              <div className="grain absolute inset-0" />

              <div className="relative z-10 flex h-full flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <span className="text-[0.65rem] uppercase tracking-wider2 text-white/50 transition-colors duration-600 group-hover:text-ink/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px w-8 bg-white/25 transition-all duration-600 ease-expo group-hover:w-14 group-hover:bg-ink/50" />
                </div>

                <div>
                  <h3 className="font-display text-2xl leading-tight text-white transition-colors duration-600 group-hover:text-ink">
                    {s.title}
                  </h3>

                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-600 ease-expo group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-4 text-sm leading-relaxed text-white/75 transition-colors duration-600 group-hover:text-ink/80">
                        {s.short}
                      </p>
                    </div>
                  </div>

                  <span className="mt-5 flex items-center gap-2 text-[0.65rem] uppercase tracking-wider2 text-ember transition-colors duration-600 group-hover:text-ink">
                    Explore
                    <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
                      <path
                        d="M0 5h14M10 1l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}

          <div className="shrink-0 pr-gutter" aria-hidden />
        </div>

        <div className="shell mt-10 flex items-center gap-8">
          <div className="relative h-px flex-1 bg-black/10">
            <span
              className="absolute inset-y-0 left-0 block bg-ember transition-[width] duration-300 ease-expo"
              style={{ width: `${Math.max(progress * 100, 6)}%` }}
            />
          </div>

          <div className="flex items-center gap-3">
            <RailButton
              label="Previous solutions"
              disabled={atStart}
              onClick={() => nudge(-1)}
              direction="left"
            />
            <RailButton
              label="Next solutions"
              disabled={atEnd}
              onClick={() => nudge(1)}
              direction="right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function RailButton({
  label,
  onClick,
  disabled,
  direction,
}: {
  label: string;
  onClick: () => void;
  disabled: boolean;
  direction: 'left' | 'right';
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className={cn(
        'flex h-12 w-12 items-center justify-center border transition-all duration-400 ease-expo',
        disabled
          ? 'cursor-not-allowed border-black/10 text-ink/20'
          : 'border-black/15 text-ink hover:border-ember hover:bg-ember hover:text-ink',
      )}
    >
      <svg
        width="17"
        height="10"
        viewBox="0 0 16 10"
        fill="none"
        aria-hidden
        className={direction === 'left' ? 'rotate-180' : undefined}
      >
        <path
          d="M0 5h14M10 1l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}
