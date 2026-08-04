import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/page-hero';
import { CtaBanner } from '@/components/cta-banner/cta-banner';
import { Eyebrow } from '@/components/ui/eyebrow';
import { ActionLink } from '@/components/ui/button';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/reveal';
import { img } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Notes on alternative finance, capital structuring and cross-border trade from the 3C Holdings team.',
};

/**
 * Article listing template. Drop entries into `articles` (or wire this to a CMS)
 * and the empty state below is replaced automatically.
 */
type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
};

const articles: Article[] = [];

/** Topics already commissioned — shown so the page has substance while empty. */
const upcoming = [
  {
    category: 'Working capital',
    title: 'Invoice discounting vs factoring: which one actually suits your debtors book',
  },
  {
    category: 'Property',
    title: 'What bridging finance really costs once you price in the time saved',
  },
  {
    category: 'International',
    title: 'When an SBLC beats a bank guarantee — and when it does not',
  },
  {
    category: 'Trade',
    title: 'Funding the order that is bigger than your balance sheet',
  },
];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes on capital,"
        accent="structure and trade."
        lede="Practical writing on how alternative finance actually works — what lenders look at, what deals fail on, and where the market is moving."
        image={img.interior}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Insights', href: '/insights' },
        ]}
      />

      <section className="bg-paper py-section" aria-labelledby="insights-heading">
        <div className="shell">
          {articles.length > 0 ? (
            <RevealGroup as="ul" className="grid gap-px bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <RevealItem as="li" key={a.slug} className="bg-paper p-8">
                  <p className="text-[0.6rem] uppercase tracking-wider2 text-ember">
                    {a.category}
                  </p>
                  <h2 className="mt-5 font-display text-2xl text-ink">{a.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink-600/75">{a.excerpt}</p>
                  <p className="mt-6 text-[0.65rem] uppercase tracking-wider text-ink-600/45">
                    {a.date} · {a.readingTime}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <>
              <Reveal className="max-w-2xl">
                <Eyebrow>Coming soon</Eyebrow>
                <h2
                  id="insights-heading"
                  className="mt-7 font-display text-display-md text-ink"
                >
                  The first pieces are being written.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-ink-600/80">
                  We would rather publish four things worth reading than forty that are
                  not. Here is what is in the queue.
                </p>
              </Reveal>

              <RevealGroup as="ul" className="mt-16 space-y-px bg-black/10">
                {upcoming.map((u, i) => (
                  <RevealItem as="li" key={u.title} className="bg-paper">
                    <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-baseline sm:gap-10">
                      <span className="w-24 shrink-0 text-[0.6rem] uppercase tracking-wider2 text-ember">
                        {String(i + 1).padStart(2, '0')} · {u.category}
                      </span>
                      <h3 className="max-w-2xl font-display text-xl leading-snug text-ink/55 sm:text-2xl">
                        {u.title}
                      </h3>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Reveal className="mt-16 border border-black/10 bg-paper-dim p-10 lg:p-14">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-lg">
                    <h3 className="font-display text-display-sm text-ink">
                      Want these when they land?
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-ink-600/75">
                      Tell us you would like the notes and we will add you to the list —
                      no more than one email a month.
                    </p>
                  </div>
                  <ActionLink href="/contact" variant="ember">
                    Join the list
                  </ActionLink>
                </div>
              </Reveal>
            </>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
