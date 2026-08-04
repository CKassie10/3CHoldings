import { cn } from '@/lib/utils';

/**
 * The site's signature visual: a wireframe sphere lit from behind, echoing the
 * logo's backlit globe. Used full-bleed in the hero and quietly, at reduced
 * opacity, as a section divider throughout the site.
 */
export function GlobeMotif({
  className,
  spin = 120,
  showGlow = true,
  intensity = 1,
}: {
  className?: string;
  /** Seconds for a full rotation. Deliberately slow enough to be subliminal. */
  spin?: number;
  showGlow?: boolean;
  intensity?: number;
}) {
  const meridians = [0, 1, 2, 3, 4, 5];
  const parallels = [
    { cy: 100, rx: 99, ry: 22 },
    { cy: 62, rx: 78, ry: 17 },
    { cy: 138, rx: 78, ry: 17 },
    { cy: 34, rx: 46, ry: 10 },
    { cy: 166, rx: 46, ry: 10 },
  ];

  return (
    <div className={cn('pointer-events-none relative', className)} aria-hidden>
      {showGlow ? (
        <div
          className="absolute inset-0 animate-glow-breathe bg-ember-glow blur-2xl"
          style={{ opacity: 0.55 * intensity }}
        />
      ) : null}
      <svg
        viewBox="0 0 200 200"
        className="relative h-full w-full"
        fill="none"
        role="presentation"
      >
        <defs>
          <radialGradient id="gm-body" cx="42%" cy="34%" r="78%">
            <stop offset="0%" stopColor="#2A2A2C" />
            <stop offset="62%" stopColor="#121214" />
            <stop offset="100%" stopColor="#08080A" />
          </radialGradient>
          <radialGradient id="gm-rim" cx="50%" cy="50%" r="50%">
            <stop offset="82%" stopColor="rgba(232,114,12,0)" />
            <stop offset="94%" stopColor="rgba(232,114,12,0.75)" />
            <stop offset="100%" stopColor="rgba(245,166,35,0.15)" />
          </radialGradient>
          <linearGradient id="gm-wire" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(245,166,35,0.42)" />
            <stop offset="55%" stopColor="rgba(232,114,12,0.22)" />
            <stop offset="100%" stopColor="rgba(201,150,44,0.08)" />
          </linearGradient>
        </defs>

        <circle cx="100" cy="100" r="99" fill="url(#gm-body)" />
        <circle cx="100" cy="100" r="99" fill="url(#gm-rim)" />

        <g stroke="url(#gm-wire)" strokeWidth="0.6">
          {parallels.map((p) => (
            <ellipse key={p.cy} cx="100" cy={p.cy} rx={p.rx} ry={p.ry} />
          ))}
          {meridians.map((i) => (
            <ellipse
              key={i}
              className="meridian"
              cx="100"
              cy="100"
              rx="99"
              ry="99"
              style={
                {
                  '--spin': `${spin}s`,
                  '--spin-delay': `-${(spin / meridians.length) * i}s`,
                } as React.CSSProperties
              }
            />
          ))}
          <circle cx="100" cy="100" r="99" strokeWidth="0.8" />
        </g>

        {/* Backlight catching the lower-left limb, as in the logo artwork. */}
        <circle
          cx="100"
          cy="100"
          r="99"
          stroke="rgba(232,114,12,0.55)"
          strokeWidth="1.2"
          strokeDasharray="150 470"
          strokeDashoffset="120"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Quiet echo of the hero motif, used to separate major sections. */
export function GlobeDivider({
  className,
  dark = true,
}: {
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn('relative flex items-center justify-center py-14', className)}
      aria-hidden
    >
      <div
        className={cn(
          'h-px flex-1',
          dark
            ? 'bg-gradient-to-r from-transparent to-white/10'
            : 'bg-gradient-to-r from-transparent to-black/10',
        )}
      />
      <GlobeMotif className="mx-6 h-9 w-9 opacity-70" spin={200} intensity={0.6} />
      <div
        className={cn(
          'h-px flex-1',
          dark
            ? 'bg-gradient-to-l from-transparent to-white/10'
            : 'bg-gradient-to-l from-transparent to-black/10',
        )}
      />
    </div>
  );
}
