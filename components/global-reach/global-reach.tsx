import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { WorldMap } from '@/components/global-reach/world-map';
import { bankInstruments } from '@/lib/data/international';

const capabilities = [
  'Legal entities & SPVs',
  'Corporate bank accounts',
  'Credit ratings',
  'Trade finance certification',
  'Payment services',
  'Monetisation of LCs',
];

/**
 * The international offering gets a full dark stage on the homepage — it is a
 * headline capability, not a footer link.
 */
export function GlobalReach() {
  return (
    <section
      className="grain grain-strong relative overflow-hidden bg-ink py-section"
      aria-labelledby="global-reach-heading"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[36rem] w-[36rem] translate-x-1/3 rounded-full bg-ember-glow opacity-20 blur-3xl"
        aria-hidden
      />

      <div className="shell relative z-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>3CH Global · International</Eyebrow>
            <h2
              id="global-reach-heading"
              className="mt-7 font-display text-display-lg text-white"
            >
              Capital without
              <span className="block text-ember-gradient">borders.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-white/55">
              Facilitation and opening of bank accounts and legal entities (SPVs) in
              over 90 countries, together with the bank instruments that make
              cross-border trade possible.
            </p>

            <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-white/60">
                  <span
                    aria-hidden
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember"
                  />
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-11 flex flex-wrap items-center gap-4">
              <ActionLink href="/international" variant="ember">
                International offerings
              </ActionLink>
              <p className="text-[0.65rem] uppercase tracking-wider2 text-white/35">
                Durban · Mauritius desk
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-7">
            <div className="relative border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8">
              <div className="flex items-center justify-between pb-6 text-[0.6rem] uppercase tracking-wider2 text-white/35">
                <span>Network coverage</span>
                <span className="text-ember">90+ jurisdictions</span>
              </div>
              <WorldMap />
            </div>
          </Reveal>
        </div>

        <RevealGroup
          as="ul"
          className="mt-20 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:mt-28 lg:grid-cols-4"
        >
          {bankInstruments.map((inst) => (
            <RevealItem as="li" key={inst.code} className="group bg-ink p-8 lg:p-9">
              <span className="font-display text-3xl text-ember/70 transition-colors duration-600 ease-expo group-hover:text-ember">
                {inst.code}
              </span>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-white">
                {inst.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{inst.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
