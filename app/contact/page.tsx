import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHero } from '@/components/layout/page-hero';
import { ContactForm } from '@/components/contact/contact-form';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { GlobeDivider } from '@/components/brand/globe-motif';
import { img } from '@/lib/images';
import { offices, processSteps, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Apply for Funding',
  description:
    'Apply for funding or book a free consultation at our Durban, Johannesburg, Cape Town or Mauritius offices. Financing from R250,000 to R50,000,000.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact · Apply for funding"
        title="Tell us what you need"
        accent="to build."
        lede="Send through the requirement and one of our specialists will come back within one business day with the routes worth considering."
        image={img.meetingWide}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />

      <section className="bg-paper py-section" aria-labelledby="apply-heading">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Application</Eyebrow>
              <h2 id="apply-heading" className="mt-7 font-display text-display-md text-ink">
                Start here.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-600/80">
                The more detail you give us up front, the faster we can tell you what is
                realistic. Nothing here commits you to anything.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-14">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse border border-black/10 bg-paper-dim" />
                }
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal delay={0.14}>
              <div className="border border-black/10 bg-paper-dim p-8">
                <Eyebrow>Direct</Eyebrow>
                <ul className="mt-7 space-y-5 text-sm">
                  <li>
                    <p className="text-[0.6rem] uppercase tracking-wider2 text-ink-600/45">
                      Telephone
                    </p>
                    <a
                      href={site.phoneHref}
                      className="mt-1.5 block font-display text-xl text-ink transition-colors duration-400 hover:text-ember"
                    >
                      {site.phone}
                    </a>
                  </li>
                  <li>
                    <p className="text-[0.6rem] uppercase tracking-wider2 text-ink-600/45">
                      Email
                    </p>
                    <a
                      href={site.emailHref}
                      className="mt-1.5 block break-all text-base text-ink transition-colors duration-400 hover:text-ember"
                    >
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <p className="text-[0.6rem] uppercase tracking-wider2 text-ink-600/45">
                      Web
                    </p>
                    <p className="mt-1.5 text-base text-ink">www.3choldings.co.za</p>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border border-black/10 p-8">
                <Eyebrow tone="gold">What happens next</Eyebrow>
                <ol className="mt-7 space-y-4">
                  {processSteps.slice(0, 3).map((s) => (
                    <li key={s.number} className="flex gap-4 text-sm">
                      <span className="font-display text-ember">{s.number}</span>
                      <span className="text-ink-600/75">{s.title}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-xs leading-relaxed text-ink-600/55">
                  Consultations are free and carry no obligation.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>

        <div className="shell">
          <GlobeDivider dark={false} />
        </div>

        <div className="shell">
          <Reveal className="max-w-xl">
            <Eyebrow>Offices</Eyebrow>
            <h2 className="mt-7 font-display text-display-md text-ink">
              Book a free appointment.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-600/80">
              Meet us at any of our offices — or, for international mandates, at the
              Mauritius desk.
            </p>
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
                <p className="mt-6 border-t border-black/10 pt-4 text-xs text-ink-600/45">
                  Street address to be confirmed
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
