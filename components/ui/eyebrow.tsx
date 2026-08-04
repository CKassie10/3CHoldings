import { cn } from '@/lib/utils';

/** Small uppercase label with generous tracking — the site's section signature. */
export function Eyebrow({
  children,
  className,
  tone = 'ember',
  as: Tag = 'p',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'ember' | 'gold' | 'muted';
  as?: 'p' | 'span' | 'div';
}) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center gap-3 text-eyebrow font-medium uppercase tracking-eyebrow',
        tone === 'ember' && 'text-ember',
        tone === 'gold' && 'text-gold',
        tone === 'muted' && 'text-ink-600/55',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'h-px w-6',
          tone === 'ember' && 'bg-ember/60',
          tone === 'gold' && 'bg-gold/60',
          tone === 'muted' && 'bg-current opacity-40',
        )}
      />
      {children}
    </Tag>
  );
}
