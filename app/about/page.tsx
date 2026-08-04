import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { GlobeDivider } from '@/components/brand/globe-motif';
import { Eyebrow } from '@/components/ui/eyebrow';
import { QuietLink } from '@/components/ui/button';
import { Counter } from '@/components/ui/counter';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { img, unsplash } from '@/lib/images';
import { offices, pillars, stats } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'An Alt-Fin specialist consulting firm partnered with some of South Africa’s best-in-class lenders — structuring finance that is fit for purpose rather than off the shelf.',
};

const leadership = [
  { name: 'Leadership profile', role: 'Founder & Managing Director' },
  { name: 'Leadership profile', role: 'Head of Capital Markets' },
  { name: 'Leadership profile', role: 'Head of International' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About 3C Holdings"
        title="Creative. Capital."
        accent="Consultancy."
        lede="We are an alternative finance and capital consultancy firm that partners with businesses across South Africa — and, increasingly, well beyond it."
        image={img.boardroom}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
      />

      {/* Story */}
      <section className="bg-paper py-section" aria-labelledby="story-heading">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Our story</Eyebrow>
            <h2 id="story-heading" className="mt-7 font-display text-display-md text-ink">
              Corporates, SME, business — and of course you.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-ink-600/85">
              We are an Alt-Fin specialist consulting firm that has partnered with some of
              South Africa&rsquo;s best-in-class lenders. That has given us the ability to
              offer our clients finance solutions that are fit for purpose and cater to
              their individual needs.
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-600/75">
              Most funding conversations fail for the same reason: the business is
              presented to the wrong lender, in the wrong format, at the wrong moment. We
              exist in between — translating a business into something a credit committee
              can say yes to, and translating the market back into options an owner can
              actually choose from.
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-600/75">
              Today that spans twelve core facilities, a full service library across
              property, trade, asset and solar finance, and an international desk covering
              entity formation, banking and trade instruments in over 90 countries.
            </p>
            <div className="mt-10">
              <QuietLink href="/profile">Read the company profile</QuietLink>
            </div>
          </Reveal>
        </div>

        <div className="shell">
          <GlobeDivider dark={false} />
        </div>

        <div className="shell">
          <RevealGroup as="ul" className="grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <RevealItem as="li" key={s.label} className="bg-paper px-2 py-8 sm:px-6">
                <p className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none text-ink">
                  <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-4 text-[0.65rem] uppercase tracking-wider2 text-ink-600/50">
                  {s.label}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Values */}
      <section
        className="grain relative overflow-hidden bg-ink py-section"
        aria-labelledby="values-heading"
      >
        <div className="absolute inset-0" aria-hidden>
          <Image
            src={unsplash(img.facade, 1800, 66)}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/92 to-ink" />
        </div>

        <div className="shell relative z-10">
          <Reveal className="max-w-2xl">
            <Eyebrow>What we stand on</Eyebrow>
            <h2 id="values-heading" className="mt-7 font-display text-display-md text-white">
              Three things we will not trade away.
            </h2>
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-px border border-white/[0.08] bg-white/[0.08] lg:mt-20 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <RevealItem
                as="li"
                key={p.title}
                className="bg-ink/80 p-9 backdrop-blur-xl lg:p-11"
              >
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ember/40 text-[0.65rem] text-ember"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 font-display text-2xl text-white">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/55">{p.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-paper py-section" aria-labelledby="leadership-heading">
        <div className="shell">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <Eyebrow>Leadership</Eyebrow>
              <h2
                id="leadership-heading"
                className="mt-7 font-display text-display-md text-ink"
              >
                The people on your deal.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink-600/60">
              Profiles and photography to be supplied by the client. The layout below is
              live and ready to receive them.
            </p>
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person, i) => (
              <RevealItem as="li" key={i}>
                <div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-paper-dim">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[0.6rem] uppercase tracking-wider2 text-ink-600/30">
                      Portrait pending
                    </span>
                  </div>
                  <div
                    className="absolute inset-x-0 bottom-0 h-1 bg-ember-gradient opacity-60"
                    aria-hidden
                  />
                </div>
                <h3 className="mt-6 font-display text-xl text-ink/45">{person.name}</h3>
                <p className="mt-2 text-[0.65rem] uppercase tracking-wider2 text-ember">
                  {person.role}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-paper-dim py-section" aria-labelledby="about-offices">
        <div className="shell">
          <Reveal className="max-w-xl">
            <Eyebrow>Where to find us</Eyebrow>
            <h2 id="about-offices" className="mt-7 font-display text-display-md text-ink">
              Durban, Joburg, Cape Town — and Mauritius.
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="mt-14 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <RevealItem as="li" key={o.city} className="bg-paper-dim p-8">
                <span className="text-[0.6rem] uppercase tracking-wider2 text-ember">
                  {o.role}
                </span>
                <h3 className="mt-5 font-display text-2xl text-ink">{o.city}</h3>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink-600/45">
                  {o.region}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-600/75">{o.note}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
