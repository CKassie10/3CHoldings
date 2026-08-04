import { ActionLink } from '@/components/ui/button';
import { GlobeMotif } from '@/components/brand/globe-motif';

export default function NotFound() {
  return (
    <section className="grain grain-strong relative flex min-h-[80svh] items-center overflow-hidden bg-ink py-40">
      <GlobeMotif
        className="pointer-events-none absolute -right-20 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 opacity-40"
        spin={220}
      />
      <div className="shell relative z-10">
        <p className="text-eyebrow uppercase tracking-eyebrow text-ember">Error 404</p>
        <h1 className="mt-7 max-w-2xl font-display text-display-lg text-white">
          This page has been <span className="text-ember-gradient">restructured.</span>
        </h1>
        <p className="mt-7 max-w-md text-base leading-relaxed text-white/55">
          The page you were looking for is not here. The funding, however, still is.
        </p>
        <div className="mt-11 flex flex-col gap-4 sm:flex-row">
          <ActionLink href="/" variant="ember">
            Back to home
          </ActionLink>
          <ActionLink href="/solutions" variant="ghost-dark">
            Browse solutions
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
