import Link from 'next/link';
import { GlobeLogo } from '@/components/brand/globe-logo';
import { ActionLink } from '@/components/ui/button';
import { offices, site } from '@/lib/site';
import { solutions } from '@/lib/data/solutions';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'International', href: '/international' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Company Profile', href: '/profile' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export function SiteFooter() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-white/60">
      <div className="topo-grid absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-ember-glow opacity-20 blur-3xl"
        aria-hidden
      />

      <div className="shell relative z-10 py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <GlobeLogo size={48} />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-white/50">
              Alternative finance and capital consultancy. We structure funding that
              helps businesses start, grow, acquire and succeed — locally and across
              90+ countries.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {['LinkedIn', 'Facebook', 'Instagram', 'Email'].map((label) => (
                <a
                  key={label}
                  href={label === 'Email' ? site.emailHref : '#'}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/[0.08] text-[0.6rem] uppercase tracking-wider text-white/45 transition-all duration-400 ease-expo hover:border-ember/50 hover:text-ember"
                >
                  {label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Quick links">
            <h2 className="text-eyebrow uppercase tracking-eyebrow text-white/40">
              Quick links
            </h2>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/55 transition-colors duration-400 ease-expo hover:text-ember"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Solutions">
            <h2 className="text-eyebrow uppercase tracking-eyebrow text-white/40">
              Solutions
            </h2>
            <ul className="mt-6 space-y-3">
              {solutions.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions#${s.slug}`}
                    className="text-sm text-white/55 transition-colors duration-400 ease-expo hover:text-ember"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/solutions"
                  className="text-sm font-medium text-ember transition-colors duration-400 ease-expo hover:text-ember-bright"
                >
                  View all solutions
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-eyebrow uppercase tracking-eyebrow text-white/40">
              Contact us
            </h2>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="text-white/55 transition-colors duration-400 ease-expo hover:text-ember"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="break-all text-white/55 transition-colors duration-400 ease-expo hover:text-ember"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-white/55">www.3choldings.co.za</li>
              <li className="pt-2 text-white/40">
                {offices.map((o) => o.city).join(' · ')}
              </li>
            </ul>

            <div className="mt-8 border border-white/[0.08] bg-white/[0.02] p-6">
              <h3 className="text-eyebrow uppercase tracking-eyebrow text-white/40">
                Book a consultation
              </h3>
              <p className="mt-3 text-sm text-white/50">
                Schedule a free appointment at any of our offices.
              </p>
              <ActionLink href="/contact" variant="ember" className="mt-5 w-full px-5 py-3.5">
                Book appointment
              </ActionLink>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 3C Holdings. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white/60">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white/60">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
