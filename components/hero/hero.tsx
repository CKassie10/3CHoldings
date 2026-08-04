'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ActionLink } from '@/components/ui/button';
import { Eyebrow } from '@/components/ui/eyebrow';
import { GlobeMotif } from '@/components/brand/globe-motif';
import { GlobeArt } from '@/components/brand/globe-logo';
import { img, unsplash } from '@/lib/images';
import { EASE_EXPO } from '@/lib/utils';

const headline = ['Capital That', 'Moves Business'];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="grain grain-strong relative isolate flex min-h-[92svh] items-center overflow-hidden bg-ink pb-28 pt-36 lg:min-h-screen lg:pb-40 lg:pt-32"
    >
      {/* Skyline, held right back — atmosphere rather than subject. */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={unsplash(img.heroSkyline, 2000, 65)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/70" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* The globe: bleeding off the right edge, screen-blended so the artwork's
          black field drops out and only the lit sphere remains. The wrapper owns
          the placement (including the -50% centring) because Framer writes its
          own inline transform on the animated child, which would overwrite it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[42%] top-[42%] -z-[5] w-[95vw] max-w-[46rem] -translate-y-1/2 opacity-90 sm:-right-[26%] sm:w-[72vw] lg:-right-[7%] lg:top-1/2 lg:w-[44vw] lg:opacity-100"
      >
        <motion.div
          className="relative aspect-square"
          style={reduced ? undefined : { y: globeY, scale: globeScale }}
        >
          <div className="absolute inset-[16%] animate-glow-breathe rounded-full bg-ember-glow blur-3xl" />
          <GlobeArt className="mix-blend-screen" />
          <GlobeMotif
            className="absolute inset-[2%] opacity-25 mix-blend-screen"
            spin={160}
            showGlow={false}
          />
        </motion.div>
      </div>

      {/* Below lg the globe sits under the copy rather than beside it, so it
          needs a scrim to keep the headline and lede legible over it. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-[4] bg-gradient-to-r from-ink via-ink/95 to-ink/55 lg:hidden"
      />

      <motion.div
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        className="shell relative z-10"
      >
        <div className="max-w-3xl lg:max-w-[46rem]">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.1 }}
          >
            <Eyebrow>
              Alt-Fin Capital Consultancy
              <span className="hidden sm:inline"> · South Africa</span>
            </Eyebrow>
          </motion.div>

          <h1 className="mt-8 font-display text-display-xl font-normal text-white">
            {headline.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={reduced ? undefined : { opacity: 0, y: 34 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 1.05, ease: EASE_EXPO, delay: 0.16 + i * 0.1 }}
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              className="block text-ember-gradient"
              initial={reduced ? undefined : { opacity: 0, y: 34 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 1.05, ease: EASE_EXPO, delay: 0.36 }}
            >
              Forward.
            </motion.span>
          </h1>

          <motion.p
            className="mt-9 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE_EXPO, delay: 0.5 }}
          >
            3C Holdings provides tailored funding solutions that empower businesses to
            start, grow, acquire and succeed — backed by 100+ funding partners and an
            international desk spanning 90+ countries.
          </motion.p>

          <motion.div
            className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: EASE_EXPO, delay: 0.6 }}
          >
            <ActionLink href="/solutions" variant="ember">
              Explore solutions
            </ActionLink>
            <ActionLink href="/contact" variant="ghost-dark" withArrow={false}>
              Speak to an advisor
            </ActionLink>
          </motion.div>

          <motion.p
            className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.7rem] uppercase tracking-wider2 text-white/35"
            initial={reduced ? undefined : { opacity: 0 }}
            animate={reduced ? undefined : { opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE_EXPO, delay: 0.8 }}
          >
            <span>Fast approvals</span>
            <span className="text-ember/60">·</span>
            <span>Expert support</span>
            <span className="text-ember/60">·</span>
            <span>Flexible solutions</span>
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-8 z-10 hidden justify-center lg:flex"
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_EXPO, delay: 1.1 }}
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[0.55rem] uppercase tracking-wider2 text-white/30">
            Scroll
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-white/12">
            <motion.span
              className="absolute inset-x-0 top-0 block h-4 bg-ember"
              animate={{ y: [-16, 48] }}
              transition={{ duration: 2.6, ease: EASE_EXPO, repeat: Infinity }}
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
