'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { globalPins } from '@/lib/data/international';
import { cn, EASE_EXPO } from '@/lib/utils';

const W = 100;
const H = 100;
const HOME = { x: 53, y: 74 };

/** Gentle arc from the South African desk out to each international pin. */
function arc(to: { x: number; y: number }) {
  const mx = (HOME.x + to.x) / 2;
  const my = (HOME.y + to.y) / 2;
  const lift = Math.hypot(to.x - HOME.x, to.y - HOME.y) * 0.32;
  return `M ${HOME.x} ${HOME.y} Q ${mx} ${my - lift} ${to.x} ${to.y}`;
}

/**
 * A stylised graticule rather than a literal projection — meridians, parallels
 * and glowing nodes for the desks and jurisdictions we transact through.
 * Drop a licensed vector world map behind the <g id="graticule"> group to make
 * the geography literal without touching the pin layer.
 */
export function WorldMap() {
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const meridians = Array.from({ length: 13 }, (_, i) => (i * W) / 12);
  const parallels = Array.from({ length: 9 }, (_, i) => (i * H) / 8);

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Stylised world map showing 3C Holdings desks and international jurisdictions"
      >
        <defs>
          <linearGradient id="wm-grid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.07)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
          <linearGradient id="wm-arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(232,114,12,0.05)" />
            <stop offset="50%" stopColor="rgba(245,166,35,0.55)" />
            <stop offset="100%" stopColor="rgba(232,114,12,0.05)" />
          </linearGradient>
          <radialGradient id="wm-wash" cx="53%" cy="70%" r="60%">
            <stop offset="0%" stopColor="rgba(232,114,12,0.16)" />
            <stop offset="100%" stopColor="rgba(232,114,12,0)" />
          </radialGradient>
        </defs>

        <rect width={W} height={H} fill="url(#wm-wash)" />

        <g id="graticule" stroke="url(#wm-grid)" strokeWidth="0.12" fill="none">
          {meridians.map((x) => (
            <path key={`m${x}`} d={`M ${x} 2 Q ${W / 2} ${H / 2} ${x} ${H - 2}`} />
          ))}
          {parallels.map((y) => (
            <line key={`p${y}`} x1="1" y1={y} x2={W - 1} y2={y} />
          ))}
          <ellipse cx={W / 2} cy={H / 2} rx={W / 2 - 1} ry={H / 2 - 2} strokeWidth="0.2" />
        </g>

        <g fill="none" stroke="url(#wm-arc)" strokeWidth="0.35" strokeLinecap="round">
          {globalPins
            .filter((p) => !p.home)
            .map((p, i) => (
              <motion.path
                key={p.city}
                d={arc(p)}
                initial={reduced ? undefined : { pathLength: 0, opacity: 0 }}
                whileInView={reduced ? undefined : { pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 1.8, ease: EASE_EXPO, delay: 0.25 + i * 0.18 }}
                className={cn(
                  'transition-opacity duration-600',
                  activeCity && activeCity !== p.city ? 'opacity-25' : 'opacity-100',
                )}
              />
            ))}
        </g>

        {globalPins.map((p, i) => {
          const isActive = activeCity === p.city;
          return (
            <g
              key={p.city}
              transform={`translate(${p.x} ${p.y})`}
              onMouseEnter={() => setActiveCity(p.city)}
              onMouseLeave={() => setActiveCity(null)}
              className="cursor-pointer"
            >
              {!reduced ? (
                <motion.circle
                  r={p.home ? 2.6 : 2}
                  fill="rgba(232,114,12,0.28)"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [0.6, 2.1], opacity: [0.55, 0] }}
                  transition={{
                    duration: 3.2,
                    ease: 'easeOut',
                    repeat: Infinity,
                    delay: i * 0.45,
                  }}
                />
              ) : null}
              <circle
                r={p.home ? 1.15 : 0.85}
                fill={p.home ? '#F5A623' : '#E8720C'}
                className="transition-all duration-400"
                style={{ filter: 'drop-shadow(0 0 1.6px rgba(245,166,35,0.9))' }}
              />
              <circle
                r={isActive ? 3.4 : 2.6}
                fill="none"
                stroke="rgba(245,166,35,0.45)"
                strokeWidth="0.18"
                className="transition-all duration-400"
              />
              <text
                x={p.x > 70 ? -3.2 : 3.2}
                y="0.9"
                textAnchor={p.x > 70 ? 'end' : 'start'}
                className="select-none"
                fill={isActive ? '#F5A623' : 'rgba(255,255,255,0.55)'}
                style={{
                  fontSize: '2.1px',
                  letterSpacing: '0.12px',
                  textTransform: 'uppercase',
                  transition: 'fill 400ms',
                }}
              >
                {p.city}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
