import Image from 'next/image';
import { ActionLink } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { GlobeMotif } from '@/components/brand/globe-motif';
import { img, unsplash } from '@/lib/images';
import { site } from '@/lib/site';

export function CtaBanner({
  eyebrow = 'Ready when you are',
  heading = 'Ready to unlock your next stage of',
  accent = 'growth?',
  body = 'Let our specialists help you access the capital solutions your business needs — from a single invoice to a cross-border facility.',
  primaryLabel = 'Get started today',
  primaryHref = '/contact',
}: {
  eyebrow?: string;
  heading?: string;
  accent?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
}) {
  return (
    <section className="grain grain-strong relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={unsplash(img.towerAbstract, 1800, 68)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/50" />
      </div>

      <GlobeMotif
        className="pointer-events-none absolute -right-24 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 opacity-40 lg:right-[8%] lg:h-[22rem] lg:w-[22rem]"
        spin={220}
        intensity={0.75}
      />

      <div className="shell relative z-10 py-24 lg:py-32">
        <Reveal className="max-w-2xl">
          <p className="text-eyebrow uppercase tracking-eyebrow text-ember">{eyebrow}</p>
          <h2 className="mt-7 font-display text-display-lg text-white">
            {heading} <span className="text-ember-gradient">{accent}</span>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/55">{body}</p>

          <div className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ActionLink href={primaryHref} variant="ember">
              {primaryLabel}
            </ActionLink>
            <a
              href={site.phoneHref}
              className="group inline-flex items-center gap-3 px-1 py-4 text-sm text-white/55 transition-colors duration-400 ease-expo hover:text-white"
            >
              <span className="h-px w-6 bg-ember transition-all duration-400 ease-expo group-hover:w-10" />
              {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
