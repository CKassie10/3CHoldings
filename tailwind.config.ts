import type { Config } from 'tailwindcss';

/**
 * 3C Holdings design tokens.
 * Palette is derived from the backlit-globe logo: near-black metal, ember orange
 * rim light, warm gold secondary, warm paper for light surfaces.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E0E10', // primary dark surface
          800: '#161618', // raised dark surface
          700: '#1E1E21', // dark card
          600: '#2A2A2C', // muted graphite (body text on light)
        },
        ember: {
          DEFAULT: '#E8720C', // signature orange
          bright: '#F5A623', // gold-shifted highlight for gradients/glow
          deep: '#B4560A', // pressed / shadowed orange
        },
        gold: {
          DEFAULT: '#C9962C', // secondary metallic accent
          soft: '#E0B65C',
        },
        paper: {
          DEFAULT: '#F7F5F2', // off-white page
          dim: '#EFEBE5', // subtle light band
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Editorial display scale — fluid, confident.
        'display-xl': ['clamp(3rem, 7.2vw, 6.75rem)', { lineHeight: '0.94', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.5rem, 5.4vw, 4.75rem)', { lineHeight: '0.98', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(2rem, 3.8vw, 3.25rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.625rem, 2.6vw, 2.25rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        eyebrow: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.18em' }],
      },
      letterSpacing: {
        eyebrow: '0.18em',
        wider2: '0.24em',
      },
      borderColor: {
        hairline: 'rgba(255,255,255,0.08)',
        'hairline-dark': 'rgba(0,0,0,0.08)',
      },
      maxWidth: {
        shell: '88rem',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 5vw, 5rem)',
        section: 'clamp(5rem, 10vw, 9.5rem)',
      },
      transitionTimingFunction: {
        // Everything eases the same way: slow out, deliberate settle.
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        900: '900ms',
      },
      backgroundImage: {
        'ember-gradient': 'linear-gradient(120deg, #E8720C 0%, #F5A623 100%)',
        'ember-glow':
          'radial-gradient(circle at 50% 50%, rgba(232,114,12,0.55) 0%, rgba(232,114,12,0.18) 38%, rgba(232,114,12,0) 70%)',
        'rim-fade': 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%)',
      },
      boxShadow: {
        lift: '0 32px 80px -32px rgba(0,0,0,0.55)',
        'lift-light': '0 28px 64px -28px rgba(20,16,12,0.28)',
        ember: '0 0 0 1px rgba(232,114,12,0.35), 0 18px 60px -22px rgba(232,114,12,0.55)',
      },
      keyframes: {
        'globe-drift': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'glow-breathe': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
        'rail-hint': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(6px)' },
        },
      },
      animation: {
        'globe-drift': 'globe-drift 140s linear infinite',
        'globe-drift-slow': 'globe-drift 240s linear infinite',
        'glow-breathe': 'glow-breathe 9s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'rail-hint': 'rail-hint 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
