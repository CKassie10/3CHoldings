import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { WorldMap } from '@/components/global-reach/world-map';
import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { bankInstruments, internationalServices } from '@/lib/data/international';
import { img, unsplash } from '@/lib/images';
import { offices } from '@/lib/site';

export const metadata: Metadata = {
  title: 'International Offerings',
  description:
    'SPV and legal entity formation, bank account facilitation in 90+ countries, letters of credit, bank guarantees, SBLCs, preadvise messages, credit ratings, trade finance certification, payment services and LC monetisation.',
};

const process = [
  {
    step: 'Mandate',
    body: 'We scope the transaction, the jurisdictions involved and the instrument or entity actually required.',
  },
  {
    step: 'Structure',
    body: 'Entity type, banking jurisdiction and instrument are selected against the counterparty and the trade.',
  },
  {
    step: 'Onboard',
    body: 'KYC, incorporation and account opening are managed with our correspondent partners.',
  },
  {
    step: 'Issue',
    body: 'Instruments are issued or preadvised via SWIFT, and monetised where the transaction calls for it.',
  },
];

export default function InternationalPage() {
  return (
    <>
      <PageHero
        eyebrow="3CH Global · International offerings"
        title="Structures and instruments"
        accent="across 90+ countries."
        lede="Facilitation and opening of bank accounts and legal entities (SPVs) in over 90 countries, together with the bank instruments that let businesses trade, guarantee and settle across borders."
        image={img.cityNight}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'International', href: '/international' },
        ]}
      />

      {/* Coverage */}
      <section
        className="grain relative overflow-hidden bg-ink-800 py-section"
        aria-labelledby="coverage-heading"
      >
        <div
          className="pointer-events-none absolute left-1/4 top-0 h-[32rem] w-[32rem] -translate-y-1/3 rounded-full bg-ember-glow opacity-20 blur-3xl"
          aria-hidden
        />
        <div className="shell relative z-10 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Coverage</Eyebrow>
            <h2 id="coverage-heading" className="mt-7 font-display text-display-md text-white">
              One desk, many jurisdictions.
            </h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-white/55">
              Our Mauritius desk anchors the offshore offering, working alongside the
              South African teams so a domestic client can transact internationally
              without assembling a new set of advisors.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08]">
              {[
                { k: '90+', v: 'Countries' },
                { k: '4', v: 'Bank instruments' },
                { k: '8', v: 'Service lines' },
                { k: '24h', v: 'Initial response' },
              ].map((s) => (
                <div key={s.v} className="bg-ink-800 p-6">
                  <dt className="font-display text-3xl text-white">{s.k}</dt>
                  <dd className="mt-2 text-[0.65rem] uppercase tracking-wider2 text-white/40">
                    {s.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8">
              <div className="flex items-center justify-between pb-6 text-[0.6rem] uppercase tracking-wider2 text-white/35">
                <span>Network coverage</span>
                <span className="text-ember">Desks &amp; jurisdictions</span>
              </div>
              <WorldMap />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bank instruments */}
      <section className="bg-paper py-section" aria-labelledby="instruments-heading">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <Eyebrow>Bank instruments</Eyebrow>
            <h2
              id="instruments-heading"
              className="mt-7 font-display text-display-md text-ink"
            >
              The paper that makes trade possible.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-600/80">
              Issued and preadvised through our banking partners, and monetised where the
              transaction calls for working capital rather than cover.
            </p>
          </Reveal>

          <RevealGroup as="ul" className="mt-16 grid gap-px bg-black/10 sm:grid-cols-2 lg:mt-20">
            {bankInstruments.map((inst) => (
              <RevealItem as="li" key={inst.code} className="group bg-paper p-9 lg:p-11">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-4xl text-ink/15 transition-colors duration-600 ease-expo group-hover:text-ember/60">
                    {inst.code}
                  </span>
                  <span
                    aria-hidden
                    className="h-px w-10 bg-ember transition-all duration-600 ease-expo group-hover:w-16"
                  />
                </div>
                <h3 className="mt-8 font-display text-2xl text-ink">{inst.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-600/75">
                  {inst.body}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Service lines */}
      <section
        className="grain relative overflow-hidden bg-ink py-section"
        aria-labelledby="services-heading"
      >
        <div className="shell relative z-10">
          <Reveal className="max-w-2xl">
            <Eyebrow>Service lines</Eyebrow>
            <h2 id="services-heading" className="mt-7 font-display text-display-md text-white">
              Everything around the instrument.
            </h2>
          </Reveal>

          <RevealGroup
            as="ul"
            className="mt-16 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          >
            {internationalServices.map((s, i) => (
              <RevealItem as="li" key={s.title} className="group relative bg-ink p-8 lg:p-9">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-ember-gradient transition-transform duration-600 ease-expo group-hover:scale-x-100"
                  style={{ transformOrigin: 'left' }}
                />
                <span className="text-[0.6rem] uppercase tracking-wider2 text-ember/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{s.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* How it runs */}
      <section className="bg-paper-dim py-section" aria-labelledby="intl-process">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>How it runs</Eyebrow>
            <h2 id="intl-process" className="mt-7 font-display text-display-md text-ink">
              Mandate to issue.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-600/80">
              Cross-border work lives or dies on sequencing. We run it in four stages so
              nothing is issued before the structure underneath it is right.
            </p>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden bg-ink">
              <Image
                src={unsplash(img.harbour, 800, 68)}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            </div>
          </Reveal>

          <RevealGroup as="ul" className="lg:col-span-7 lg:col-start-6">
            {process.map((p, i) => (
              <RevealItem
                as="li"
                key={p.step}
                className="flex gap-8 border-b border-black/10 py-8 first:pt-0"
              >
                <span className="font-display text-2xl text-ember">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-ink">{p.step}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-600/75">
                    {p.body}
                  </p>
                </div>
              </RevealItem>
            ))}
            <RevealItem className="pt-10">
              <ActionLink href="/contact" variant="ghost-light">
                Discuss an international mandate
              </ActionLink>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-paper py-section" aria-labelledby="intl-offices">
        <div className="shell">
          <Reveal className="max-w-xl">
            <Eyebrow>Where we sit</Eyebrow>
            <h2 id="intl-offices" className="mt-7 font-display text-display-md text-ink">
              Four offices, one mandate.
            </h2>
          </Reveal>
          <RevealGroup as="ul" className="mt-14 grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <RevealItem as="li" key={o.city} className="bg-paper p-8">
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

      <CtaBanner
        eyebrow="3C Holdings Global"
        heading="Book a free appointment at any of our"
        accent="offices."
        body="We monetise LCs, and buy, sell or borrow on most major cryptocurrencies. Bring us the transaction and we will tell you how it is best structured."
        primaryLabel="Book an appointment"
      />
    </>
  );
}
