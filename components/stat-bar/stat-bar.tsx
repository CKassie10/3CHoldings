import { Counter } from '@/components/ui/counter';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { stats } from '@/lib/site';

/**
 * Dark measure strip: numbers tick up on entry against a faint survey grid,
 * with an ember wash bleeding in from the left edge.
 */
export function StatBar() {
  return (
    <section
      aria-label="3C Holdings by the numbers"
      className="grain relative overflow-hidden border-y border-white/[0.08] bg-ink-800"
    >
      <div className="topo-grid absolute inset-0 opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-ember-glow opacity-25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px rule-ember opacity-50"
        aria-hidden
      />

      <RevealGroup
        as="ul"
        className="shell relative z-10 grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4 lg:gap-y-0 lg:py-16"
        stagger={0.1}
      >
        {stats.map((stat, i) => (
          <RevealItem
            as="li"
            key={stat.label}
            className={
              'relative px-2 lg:px-10' +
              (i % 2 === 1 ? ' border-l border-white/[0.08] lg:border-l' : '') +
              (i === 0 ? '' : ' lg:border-l lg:border-white/[0.08]')
            }
          >
            <p className="font-display text-[clamp(2.25rem,4.4vw,3.4rem)] leading-none text-white">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </p>
            <p className="mt-4 text-[0.68rem] uppercase tracking-wider2 text-white/40">
              {stat.label}
            </p>
            <span
              aria-hidden
              className="mt-5 block h-px w-10 bg-gradient-to-r from-ember to-transparent"
            />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
