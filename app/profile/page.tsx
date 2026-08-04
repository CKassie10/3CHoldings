import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { img } from '@/lib/images';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Company Profile',
  description:
    'The 3C Holdings company profile — overview, leadership, credentials and track record.',
};

/**
 * Content for this page is still pending from the client. The structure below is
 * final; each block is a labelled slot so copy and imagery can be dropped in
 * without redesigning anything.
 *
 * To publish a section, replace `pending` with the supplied copy and delete the
 * `PendingBlock` wrapper.
 */
const sections = [
  {
    id: 'overview',
    eyebrow: 'Section 01',
    title: 'Company overview',
    hint: 'Registered name and number, founding date, mandate, market positioning and the group structure.',
    lines: 5,
  },
  {
    id: 'leadership',
    eyebrow: 'Section 02',
    title: 'Leadership & team',
    hint: 'Directors and senior team — names, roles, background, portrait photography.',
    lines: 4,
  },
  {
    id: 'credentials',
    eyebrow: 'Section 03',
    title: 'Credentials & accreditations',
    hint: 'FSP or NCR registration, memberships, lender accreditations, B-BBEE level, certifications.',
    lines: 3,
  },
  {
    id: 'track-record',
    eyebrow: 'Section 04',
    title: 'Track record',
    hint: 'Representative transactions — sector, facility type, value band, outcome. Named references where permitted.',
    lines: 4,
  },
];

function PendingBlock({ lines }: { lines: number }) {
  return (
    <div className="mt-8 space-y-3" aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 rounded-sm bg-black/[0.055]"
          style={{ width: `${100 - (i % 3) * 11 - (i === lines - 1 ? 34 : 0)}%` }}
        />
      ))}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="Company profile"
        title="The full 3C Holdings"
        accent="profile."
        lede="Our detailed company profile — overview, leadership, credentials and track record — is being finalised. The structure is live; the copy lands shortly."
        image={img.officeFloor}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Profile', href: '/profile' },
        ]}
      />

      <section className="bg-paper py-section" aria-labelledby="profile-sections">
        <div className="shell">
          <Reveal className="flex flex-col gap-8 border-b border-black/10 pb-12 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-xl">
              <Eyebrow>In preparation</Eyebrow>
              <h2
                id="profile-sections"
                className="mt-7 font-display text-display-md text-ink"
              >
                Awaiting final copy.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-600/80">
                Rather than publish a thin version, we have scaffolded the page so the
                finished profile can be dropped straight in. In the meantime, the About
                page covers the firm, and the Solutions pages cover what we fund.
              </p>
            </div>
            <div className="shrink-0 border border-black/10 bg-paper-dim p-6">
              <p className="text-[0.6rem] uppercase tracking-wider2 text-ember">
                Need it now?
              </p>
              <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-ink-600/75">
                We can send the current profile deck on request.
              </p>
              <a
                href={site.emailHref}
                className="mt-4 inline-block break-all text-sm font-medium text-ink underline decoration-ember decoration-2 underline-offset-4"
              >
                {site.email}
              </a>
            </div>
          </Reveal>

          <RevealGroup as="ul" className="mt-16 space-y-px bg-black/10">
            {sections.map((s) => (
              <RevealItem as="li" key={s.id} id={s.id} className="scroll-mt-28 bg-paper">
                <article className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <p className="text-[0.6rem] uppercase tracking-wider2 text-ember">
                      {s.eyebrow}
                    </p>
                    <h3 className="mt-5 font-display text-display-sm text-ink">
                      {s.title}
                    </h3>
                    <span
                      className="mt-6 inline-flex items-center gap-2 border border-black/10 px-3 py-1.5 text-[0.6rem] uppercase tracking-wider2 text-ink-600/45"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                      Copy pending
                    </span>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <p className="text-sm leading-relaxed text-ink-600/60">{s.hint}</p>
                    <PendingBlock lines={s.lines} />
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-relaxed text-ink-600/60">
              Once the profile copy and imagery arrive, this page publishes without any
              further design work.
            </p>
            <ActionLink href="/about" variant="ghost-light">
              Read about the firm
            </ActionLink>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="In the meantime"
        heading="Everything you need to start a"
        accent="conversation."
        body="You do not need the profile to get moving. Send us the requirement and we will come back with the routes worth considering."
        primaryLabel="Speak to an advisor"
      />
    </>
  );
}
