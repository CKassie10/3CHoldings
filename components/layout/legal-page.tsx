import { PageHero } from '@/components/layout/page-hero';
import { Reveal } from '@/components/ui/reveal';
import { site } from '@/lib/site';

/**
 * Shared shell for the legal pages. The clauses themselves must be supplied and
 * signed off by the client's attorneys — the placeholders below are structural,
 * not legal advice.
 */
export function LegalPage({
  eyebrow,
  title,
  accent,
  lede,
  sections,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        accent={accent}
        lede={lede}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: eyebrow, href: '#' },
        ]}
      />

      <section className="bg-paper py-section">
        <div className="shell max-w-3xl">
          <Reveal>
            <p className="border-l-2 border-ember pl-5 text-sm leading-relaxed text-ink-600/70">
              This wording is a placeholder pending review by 3C Holdings&rsquo; legal
              advisors. Queries in the interim to{' '}
              <a
                href={site.emailHref}
                className="text-ink underline decoration-ember decoration-2 underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </Reveal>

          {sections.map((s, i) => (
            <Reveal key={s.heading} delay={0.05 * i} className="mt-14">
              <h2 className="font-display text-display-sm text-ink">{s.heading}</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-600/80">{s.body}</p>
            </Reveal>
          ))}

          <Reveal className="mt-16 border-t border-black/10 pt-8">
            <p className="text-xs uppercase tracking-wider2 text-ink-600/45">
              Last updated — pending
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
