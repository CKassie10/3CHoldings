'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GlobeLogo } from '@/components/brand/globe-logo';
import { ActionLink } from '@/components/ui/button';
import { site } from '@/lib/site';
import { cn, EASE_EXPO } from '@/lib/utils';

const primaryNav = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'International', href: '/international' },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Profile', href: '/profile' },
  { label: 'Insights', href: '/insights' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-600 ease-expo',
        scrolled || open
          ? 'border-b border-white/[0.08] bg-ink/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent',
      )}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link href="/" aria-label="3C Holdings home" className="shrink-0">
          <GlobeLogo size={40} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => {
            const activeItem =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={activeItem ? 'page' : undefined}
                className={cn(
                  'relative py-2 text-[0.7rem] font-medium uppercase tracking-wider2 transition-colors duration-400 ease-expo',
                  activeItem ? 'text-white' : 'text-white/55 hover:text-white',
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-ember transition-all duration-600 ease-expo',
                    activeItem ? 'w-full' : 'w-0',
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ActionLink
            href="/contact"
            variant="ember"
            className="hidden px-6 py-3.5 sm:inline-flex"
          >
            Apply for funding
          </ActionLink>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors duration-400 ease-expo hover:border-ember/60 lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-current transition-all duration-400 ease-expo',
                  open ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-current transition-all duration-400 ease-expo',
                  open ? 'top-1.5 -rotate-45' : 'top-3',
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            className="overflow-hidden border-t border-white/[0.08] bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col py-6">
              {primaryNav.concat({ label: 'Contact', href: '/contact' }).map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.04 * i }}
                >
                  <Link
                    href={item.href}
                    className="flex items-center justify-between border-b border-white/[0.06] py-4 font-display text-2xl text-white/85"
                  >
                    {item.label}
                    <span className="text-eyebrow uppercase tracking-eyebrow text-ember">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-7 flex flex-col gap-3">
                <ActionLink href="/contact" variant="ember" className="w-full">
                  Apply for funding
                </ActionLink>
                <a
                  href={site.phoneHref}
                  className="py-2 text-center text-sm text-white/55"
                >
                  {site.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
