import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Shared motion easing — slow out, deliberate settle. Never bouncy. */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_EXPO },
  },
};

export const stagger = (delayChildren = 0.05, staggerChildren = 0.09) => ({
  hidden: {},
  show: {
    transition: { delayChildren, staggerChildren },
  },
});
