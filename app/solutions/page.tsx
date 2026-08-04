import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { solutions, solutionGroups } from '@/lib/data/solutions';
import { img, unsplash } from '@/lib/images';
import { fundingRange } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Funding Solutions',
  description:
    'The full 3C Holdings funding library — acquisition, startup, expansion, working capital, asset, invoice, trade, bridging, property, commercial and purchase order finance from R250,000 to R50,000,000.',
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our solutions"
        title="Every route to"
        accent="capital."
        lede="Twelve core facilities and a full service library behind them. Whatever shape the requirement takes, there is usually a structure that fits — our job is finding it."
        image={img.officeGlass}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Solutions', href: '/solutions' },
        ]}
      />

      {/* Core facilities */}
      <section className="bg-paper py-section" aria-labelledby="core-facilities">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <Eyebrow>Core facilities</Eyebrow>
            <h2 id="core-facilities" className="mt-7 font-display text-display-md text-ink">
              Twelve ways we fund a business.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-600/80">
              Financing from{' '}
              <span className="font-medium text-ink">{fundingRange.minLabel}</span> up to{' '}
              <span className="font-medium text-ink">{fundingRange.maxLabel}</span>, with
              approvals in as little as 24 hours.
            </p>
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-px bg-black/10 lg:mt-20 lg:grid-cols-2">
            {solutions.map((s, i) => (
              <RevealItem as="li" key={s.slug} id={s.slug} className="scroll-mt-28 bg-paper">
                <article className="group grid h-full gap-6 p-8 transition-colors duration-600 ease-expo hover:bg-paper-dim sm:grid-cols-[9rem_1fr] sm:gap-8 lg:p-10">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-square">
                    <Image
                      src={unsplash(img[s.image], 480, 65)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 9rem"
                      className="object-cover grayscale transition-all duration-900 ease-expo group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-ink/45 transition-opacity duration-600 group-hover:opacity-0" />
                  </div>

                  <div>
                    <span className="text-[0.65rem] uppercase tracking-wider2 text-ember">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 font-display text-2xl text-ink">{s.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-ink-600/75">{s.body}</p>
                    <span
                      aria-hidden
                      className="mt-6 block h-px w-10 bg-ember transition-all duration-600 ease-expo group-hover:w-20"
                    />
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Full service library, grouped as the taxonomy presents it */}
      <section
        className="grain relative overflow-hidden bg-ink py-section"
        aria-labelledby="service-library"
      >
        <div className="topo-grid absolute inset-0 opacity-40" aria-hidden />
        <div className="shell relative z-10">
          <Reveal className="max-w-2xl">
            <Eyebrow>The full library</Eyebrow>
            <h2 id="service-library" className="mt-7 font-display text-display-md text-white">
              What we do, in full.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/55">
              Grouped by the four families our lenders underwrite against. If something
              you need is not listed, it is usually still fundable — ask.
            </p>
          </Reveal>

          <div className="mt-16 space-y-px border border-white/[0.08] lg:mt-20">
            {solutionGroups.map((group, gi) => (
              <Reveal key={group.slug} delay={gi * 0.05}>
                <article
                  id={group.slug}
                  className="grid scroll-mt-28 gap-10 border-b border-white/[0.08] bg-ink p-8 last:border-b-0 lg:grid-cols-12 lg:gap-12 lg:p-12"
                >
                  <div className="lg:col-span-4">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink-800 lg:aspect-[4/3]">
                      <Image
                        src={unsplash(img[group.image], 800, 68)}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 30vw"
                        className="object-cover opacity-70"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                      <span className="absolute bottom-5 left-6 font-display text-4xl text-ember/80">
                        {String(gi + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-display-sm text-white">{group.title}</h3>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
                      {group.lede}
                    </p>
                    <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="group flex items-start gap-3 border-b border-white/[0.06] pb-3 text-sm text-white/65"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember/70"
                          />
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-white/45">
              Not sure which facility fits? Send us the requirement and we will come back
              with the two or three routes worth considering.
            </p>
            <ActionLink href="/contact" variant="ember">
              Apply for funding
            </ActionLink>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Next step"
        heading="Let's find the structure that"
        accent="fits."
        body="Tell us the amount, the purpose and the timeline. We will tell you which facilities are realistic — and which are not."
        primaryLabel="Start an application"
      />
    </>
  );
}
