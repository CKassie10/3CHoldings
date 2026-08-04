'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EXPO } from '@/lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: 'div' | 'section' | 'li' | 'article' | 'span';
};

/** Scroll-triggered entrance. Every reveal on the site runs through here so the
 *  timing language stays identical section to section. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  as = 'div',
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduced ? undefined : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.95, ease: EASE_EXPO, delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Container that staggers its Reveal-like children. */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0.04,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: 'div' | 'ul' | 'section';
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={reduced ? undefined : 'hidden'}
      whileInView={reduced ? undefined : 'show'}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: stagger } },
      }}
    >
      {children}
    </MotionTag>
  );
}

export function RevealItem({
  children,
  className,
  y = 24,
  as = 'div',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  as?: 'div' | 'li' | 'article';
  id?: string;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      id={id}
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_EXPO } },
      }}
    >
      {children}
    </MotionTag>
  );
}
