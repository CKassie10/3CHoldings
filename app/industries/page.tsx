import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { industries } from '@/lib/data/industries';
import { img, unsplash } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Sectors we fund — property and construction, agriculture, manufacturing, logistics, wholesale and retail, energy and solar, professional services, import and export.',
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Capital, framed by the"
        accent="sector."
        lede="The same facilities behave differently depending on what a business does. These are the sectors we underwrite most often, and the structures that tend to fit them."
        image={img.curveFacade}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
        ]}
      />

      <section className="bg-paper py-section" aria-labelledby="industries-heading">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <Eyebrow>Sector coverage</Eyebrow>
            <h2 id="industries-heading" className="mt-7 font-display text-display-md text-ink">
              Eight sectors we know well.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-600/80">
              Not an exhaustive list — it is where our lender relationships are deepest and
              where we can usually tell you within a day whether something is fundable.
            </p>
          </Reveal>

          <RevealGroup
            as="ul"
            className="mt-16 grid gap-px bg-black/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          >
            {industries.map((ind) => (
              <RevealItem as="li" key={ind.slug} className="bg-paper">
                <Link
                  href="/contact"
                  className="group flex h-full flex-col transition-colors duration-600 ease-expo hover:bg-ink"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                    <Image
                      src={unsplash(img[ind.image], 700, 66)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover grayscale transition-all duration-900 ease-expo group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-ink/50 transition-opacity duration-600 ease-expo group-hover:opacity-20" />
                  </div>

                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="font-display text-xl text-ink transition-colors duration-600 ease-expo group-hover:text-white">
                      {ind.title}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600/70 transition-colors duration-600 ease-expo group-hover:text-white/55">
                      {ind.body}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-black/10 pt-5 transition-colors duration-600 group-hover:border-white/10">
                      {ind.facilities.map((f) => (
                        <li
                          key={f}
                          className="text-[0.65rem] uppercase tracking-wider text-ink-600/50 transition-colors duration-600 ease-expo group-hover:text-ember"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-14 border border-black/10 bg-paper-dim p-8 lg:p-10">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-600/70">
              <span className="font-medium text-ink">Sector not listed?</span> We fund
              across the economy — these pages will expand as we publish sector notes and
              case studies. In the meantime, send the requirement through and we will
              route it to the right desk.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Your sector"
        heading="Tell us what the business actually"
        accent="does."
        body="Sector shapes security, tenor and which lender will look at it. Start there and the structure follows."
        primaryLabel="Start a conversation"
      />
    </>
  );
}
