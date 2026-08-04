import { cn } from '@/lib/utils';

/**
 * The globe mark is cropped out of the master logo artwork with background
 * positioning, so the single supplied asset serves every size without needing
 * a separate export per breakpoint. The artwork sits on near-black, which is
 * why the mark is only ever placed on dark surfaces.
 */
const SRC_W = 1024;
const SRC_H = 1536;
const GLOBE_SPAN = 620; // source px occupied by the sphere plus its rim glow
const GLOBE_CX = 532.5;
const GLOBE_CY = 605;

/**
 * Percentage form of the same crop, so the artwork can fill any square box.
 * Background-position percentages align image-point p to container-point p,
 * hence the ratio rather than a raw offset.
 */
const bgSizeX = (SRC_W / GLOBE_SPAN) * 100;
const bgSizeY = (SRC_H / GLOBE_SPAN) * 100;
const bgPosX = ((0.5 - GLOBE_CX / GLOBE_SPAN) / (1 - SRC_W / GLOBE_SPAN)) * 100;
const bgPosY = ((0.5 - GLOBE_CY / GLOBE_SPAN) / (1 - SRC_H / GLOBE_SPAN)) * 100;

/* Feathered circular mask drops the artwork's black field while keeping the
   rim glow, so the mark sits on any dark surface without a visible plate. */
const GLOBE_MASK =
  'radial-gradient(circle at 50% 50%, #000 62%, rgba(0,0,0,0.55) 70%, transparent 78%)';

export const globeArtStyle: React.CSSProperties = {
  backgroundImage: 'url(/brand/3c-globe.jpg)',
  backgroundRepeat: 'no-repeat',
  backgroundSize: `${bgSizeX}% ${bgSizeY}%`,
  backgroundPosition: `${bgPosX}% ${bgPosY}%`,
  WebkitMaskImage: GLOBE_MASK,
  maskImage: GLOBE_MASK,
};

export function GlobeMark({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn('block shrink-0', className)}
      style={{ width: size, height: size, ...globeArtStyle }}
    />
  );
}

/** The globe artwork filling its (square) parent — used at hero scale. */
export function GlobeArt({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('absolute inset-0 block', className)}
      style={globeArtStyle}
    />
  );
}

export function GlobeLogo({
  size = 42,
  showTagline = true,
  className,
}: {
  size?: number;
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <GlobeMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-white sm:text-base">
          3C Holdings
        </span>
        {showTagline ? (
          <span className="mt-1.5 text-[0.5rem] uppercase tracking-[0.22em] text-white/45 sm:text-[0.55rem]">
            Creative <span className="text-ember">·</span> Capital{' '}
            <span className="text-ember">·</span> Consultancy
          </span>
        ) : null}
      </span>
      <span className="sr-only">3C Holdings — Creative, Capital, Consultancy</span>
    </span>
  );
}
