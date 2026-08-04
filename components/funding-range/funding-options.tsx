'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { highlightedOptions } from '@/lib/data/solutions';
import { fundingRange } from '@/lib/site';
import { EASE_EXPO } from '@/lib/utils';

const STEPS = 1000;
const { min, max } = fundingRange;

/** Log scale — the useful resolution is at the lower end of the range. */
const toAmount = (t: number) => min * Math.pow(max / min, t / STEPS);
const toPosition = (amount: number) =>
  (Math.log(amount / min) / Math.log(max / min)) * STEPS;

function roundAmount(v: number) {
  if (v >= 10_000_000) return Math.round(v / 1_000_000) * 1_000_000;
  if (v >= 1_000_000) return Math.round(v / 250_000) * 250_000;
  return Math.round(v / 50_000) * 50_000;
}

// Comma grouping, to match the figures on the client's printed collateral.
const rand = (v: number) => `R${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

const ticks = [250_000, 1_000_000, 5_000_000, 10_000_000, 25_000_000, 50_000_000];

export function FundingOptions() {
  const [pos, setPos] = useState(Math.round(toPosition(2_500_000)));
  const reduced = useReducedMotion();

  const amount = useMemo(() => roundAmount(toAmount(pos)), [pos]);
  const pct = (pos / STEPS) * 100;

  return (
    <section
      className="grain grain-strong relative overflow-hidden bg-ink py-section"
      aria-labelledby="funding-options-heading"
    >
      <div className="topo-grid absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-ember-glow opacity-25 blur-3xl"
        aria-hidden
      />

      <div className="shell relative z-10">
        <Reveal className="max-w-2xl">
          <Eyebrow>Explore our</Eyebrow>
          <h2
            id="funding-options-heading"
            className="mt-7 font-display text-display-lg text-white"
          >
            Funding <span className="text-ember-gradient">options.</span>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/55">
            Four of the fastest routes to capital. Each one turns something you already
            hold — an asset, an order, a sale, an invoice — into working capital.
          </p>
        </Reveal>

        <RevealGroup
          as="ul"
          className="mt-16 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {highlightedOptions.map((opt, i) => (
            <RevealItem as="li" key={opt.title} className="bg-ink">
              <Link
                href={opt.href}
                className="group relative flex h-full flex-col justify-between overflow-hidden p-8 transition-colors duration-600 ease-expo hover:bg-ink-700 lg:p-9"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-ember-gradient transition-transform duration-600 ease-expo group-hover:scale-x-100"
                  style={{ transformOrigin: 'left' }}
                />
                <span className="text-[0.65rem] uppercase tracking-wider2 text-ember/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="mt-14">
                  <h3 className="font-display text-2xl text-white">{opt.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/50">{opt.body}</p>
                  <span className="mt-7 flex items-center gap-2 text-[0.65rem] uppercase tracking-wider2 text-white/35 transition-colors duration-600 ease-expo group-hover:text-ember">
                    Learn more
                    <svg
                      width="16"
                      height="10"
                      viewBox="0 0 16 10"
                      fill="none"
                      aria-hidden
                      className="transition-transform duration-600 ease-expo group-hover:translate-x-1"
                    >
                      <path
                        d="M0 5h14M10 1l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Funding range dial */}
        <Reveal className="mt-20 border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8 sm:p-12 lg:mt-24 lg:p-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="lg:max-w-xs">
              <Eyebrow tone="gold">Financing from</Eyebrow>
              <p className="mt-6 font-display text-display-sm text-white">
                {fundingRange.minLabel}
                <span className="mx-3 text-white/25">—</span>
                <span className="text-ember-gradient">{fundingRange.maxLabel}</span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-white/45">
                Move the dial to the amount you are looking for. We structure facilities
                across the full range, and the right lender changes with the number.
              </p>
            </div>

            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-wider2 text-white/40">
                    Indicative facility
                  </p>
                  <motion.p
                    key={amount}
                    initial={reduced ? undefined : { opacity: 0.35, y: 6 }}
                    animate={reduced ? undefined : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_EXPO }}
                    className="mt-3 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none text-white tabular-nums"
                  >
                    {rand(amount)}
                  </motion.p>
                </div>
                <p className="text-right text-[0.65rem] uppercase tracking-wider2 text-white/35">
                  Approvals in
                  <span className="mt-2 block font-display text-xl normal-case tracking-normal text-ember">
                    24 hours
                  </span>
                </p>
              </div>

              <div className="relative mt-12">
                {/* Track */}
                <div className="relative h-px w-full bg-white/12">
                  <div
                    className="absolute inset-y-0 left-0 bg-ember-gradient"
                    style={{ width: `${pct}%` }}
                  />
                  {ticks.map((t) => {
                    const p = (toPosition(t) / STEPS) * 100;
                    return (
                      <span
                        key={t}
                        aria-hidden
                        className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-white/15"
                        style={{ left: `${p}%` }}
                      />
                    );
                  })}
                  {/* Handle */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pct}%` }}
                  >
                    <span className="relative block h-4 w-4 rounded-full bg-ember shadow-ember">
                      <span className="absolute inset-0 animate-glow-breathe rounded-full bg-ember blur-md" />
                    </span>
                  </span>
                </div>

                <label className="sr-only" htmlFor="funding-amount">
                  Funding amount required
                </label>
                <input
                  id="funding-amount"
                  type="range"
                  min={0}
                  max={STEPS}
                  step={1}
                  value={pos}
                  onChange={(e) => setPos(Number(e.target.value))}
                  aria-valuetext={rand(amount)}
                  className="absolute inset-x-0 top-1/2 h-10 w-full -translate-y-1/2 cursor-ew-resize appearance-none bg-transparent opacity-0"
                />

                <div className="mt-6 flex justify-between text-[0.6rem] uppercase tracking-wider2 text-white/30">
                  <span>{fundingRange.minLabel}</span>
                  <span className="hidden sm:inline">R5,000,000</span>
                  <span>{fundingRange.maxLabel}</span>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ActionLink
                  href={`/contact?amount=${amount}`}
                  variant="ember"
                  className="sm:w-auto"
                >
                  Apply for {rand(amount)}
                </ActionLink>
                <p className="text-xs leading-relaxed text-white/35">
                  Indicative only. Final facility size is subject to assessment,
                  security and lender credit approval.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
