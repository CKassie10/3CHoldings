import Image from 'next/image';
import { Eyebrow } from '@/components/ui/eyebrow';
import { QuietLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { img, unsplash } from '@/lib/images';
import { pillars } from '@/lib/site';

/**
 * About teaser. The pillar panel is a frosted slab that overlaps the photograph
 * and breaks the grid — the flyer's dark-card treatment, translated.
 */
export function StrategicCapital() {
  return (
    <section
      className="relative overflow-hidden bg-paper py-section"
      aria-labelledby="strategic-capital-heading"
    >
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>About 3C Holdings</Eyebrow>
            <h2
              id="strategic-capital-heading"
              className="mt-7 font-display text-display-lg text-ink"
            >
              Strategic capital.
              <span className="block text-ink/45">Real impact.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink-600/80">
              We are an alternative finance and capital consultancy firm that partners
              with businesses across South Africa. Our network of partners and financial
              expertise allows us to structure solutions that create long-term value.
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-600/70">
              An Alt-Fin specialist consulting firm partnered with some of South
              Africa&rsquo;s best-in-class lenders — which is what lets us offer finance
              that is genuinely fit for purpose, rather than whatever product happens to
              be on the shelf.
            </p>
            <div className="mt-10">
              <QuietLink href="/about">Learn more about us</QuietLink>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-[16/11]">
                <Image
                  src={unsplash(img.towerDusk, 1400, 72)}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-ink/85 via-ink/35 to-transparent" />
                <div className="grain absolute inset-0" />
              </div>

              {/* Frosted pillar panel, deliberately overlapping the frame. */}
              <RevealGroup
                as="ul"
                className="relative z-10 -mt-16 ml-auto w-full border border-white/[0.10] bg-ink/80 p-8 backdrop-blur-xl sm:-mt-24 sm:w-[26rem] lg:absolute lg:-right-6 lg:bottom-10 lg:mt-0 lg:w-[24rem] lg:p-9 xl:-right-10"
                stagger={0.12}
              >
                {pillars.map((p, i) => (
                  <RevealItem
                    as="li"
                    key={p.title}
                    className={i === 0 ? '' : 'mt-7 border-t border-white/[0.08] pt-7'}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden
                        className="mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ember/40 text-[0.6rem] text-ember"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                          {p.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-white/50">
                          {p.body}
                        </p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
