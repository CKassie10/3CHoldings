import Image from 'next/image';
import Link from 'next/link';
import { GlobeMotif } from '@/components/brand/globe-motif';
import { Reveal } from '@/components/ui/reveal';
import { unsplash } from '@/lib/images';

/** Shared masthead for inner pages: dark, quiet, with the globe motif echoed
 *  at reduced volume so every page reads as the same publication. */
export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  image,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: string;
  image?: string;
  breadcrumb?: { label: string; href: string }[];
}) {
  return (
    <section className="grain grain-strong relative isolate overflow-hidden bg-ink pb-20 pt-40 lg:pb-28 lg:pt-52">
      {image ? (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image
            src={unsplash(image, 1800, 66)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-[0.18]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/60" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        </div>
      ) : null}

      <GlobeMotif
        className="pointer-events-none absolute -right-32 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 opacity-30 lg:right-[4%] lg:h-[26rem] lg:w-[26rem] lg:opacity-45"
        spin={200}
        intensity={0.6}
      />

      <div className="shell relative z-10">
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[0.65rem] uppercase tracking-wider2 text-white/35">
              {breadcrumb.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 ? <span aria-hidden className="text-ember/50">/</span> : null}
                  <Link href={c.href} className="transition-colors hover:text-white/70">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Reveal className="max-w-3xl">
          <p className="text-eyebrow uppercase tracking-eyebrow text-ember">{eyebrow}</p>
          <h1 className="mt-7 font-display text-display-lg text-white">
            {title}
            {accent ? (
              <span className="block text-ember-gradient">{accent}</span>
            ) : null}
          </h1>
          {lede ? (
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
              {lede}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
