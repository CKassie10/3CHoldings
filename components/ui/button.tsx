import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'ember' | 'ghost-dark' | 'ghost-light' | 'solid-dark';

const base =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.7rem] font-semibold uppercase tracking-wider2 transition-all duration-400 ease-expo';

const variants: Record<Variant, string> = {
  ember:
    'bg-ember-gradient text-ink shadow-[0_16px_40px_-18px_rgba(232,114,12,0.85)] hover:shadow-[0_22px_54px_-18px_rgba(232,114,12,0.95)] hover:-translate-y-0.5',
  'ghost-dark':
    'border border-white/15 text-white hover:border-ember/60 hover:bg-white/[0.04] hover:-translate-y-0.5',
  'ghost-light':
    'border border-black/15 text-ink hover:border-ember/70 hover:bg-black/[0.03] hover:-translate-y-0.5',
  'solid-dark': 'bg-ink text-white hover:bg-ink-800 hover:-translate-y-0.5',
};

function Arrow() {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden
      className="translate-x-0 transition-transform duration-400 ease-expo group-hover:translate-x-1"
    >
      <path
        d="M0 5h14M10 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ActionLink({
  href,
  children,
  variant = 'ember',
  withArrow = true,
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
} & Omit<React.ComponentProps<typeof Link>, 'href' | 'className' | 'children'>) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      <span className="relative z-10">{children}</span>
      {withArrow ? (
        <span className="relative z-10">
          <Arrow />
        </span>
      ) : null}
    </Link>
  );
}

export function ActionButton({
  children,
  variant = 'ember',
  withArrow = true,
  className,
  ...rest
}: {
  children: React.ReactNode;
  variant?: Variant;
  withArrow?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      <span className="relative z-10">{children}</span>
      {withArrow ? (
        <span className="relative z-10">
          <Arrow />
        </span>
      ) : null}
    </button>
  );
}

/** Understated text link with a rule that draws in on hover. */
export function QuietLink({
  href,
  children,
  className,
  tone = 'dark',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-wider2 transition-colors duration-400 ease-expo',
        tone === 'dark' ? 'text-ink hover:text-ember' : 'text-white hover:text-ember-bright',
        className,
      )}
    >
      {children}
      <Arrow />
    </Link>
  );
}
