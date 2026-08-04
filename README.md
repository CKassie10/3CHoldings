# 3C Holdings

Marketing site for **3C Holdings** — Creative · Capital · Consultancy. An alternative
finance and capital consultancy operating from Durban, Johannesburg, Cape Town and
Mauritius, with international offerings across 90+ countries.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.
Deploy-ready for Vercel.

---

## Running it

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

```bash
npm run build   # production build
npm start       # serve the production build
```

Copy `.env.example` to `.env.local` before deploying.

---

## Design system

All design decisions live in two files — change them there, not in components.

**`tailwind.config.ts`**

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0E0E10` | Primary dark surface |
| `ink-800` | `#161618` | Raised dark surface (stat bar) |
| `ink-600` | `#2A2A2C` | Body text on light surfaces |
| `ember` | `#E8720C` | Signature orange |
| `ember-bright` | `#F5A623` | Gold-shifted end of the ember gradient |
| `gold` | `#C9962C` | Secondary metallic accent |
| `paper` | `#F7F5F2` | Off-white page (never pure white) |
| `paper-dim` | `#EFEBE5` | Subtle light band |

- **Display type** — Fraunces (serif, editorial weight), via `font-display`.
- **UI type** — Inter, via `font-sans`.
- **Type scale** — `display-xl` → `display-sm` are fluid `clamp()` steps; `eyebrow` is
  the small uppercase label with `0.18em` tracking.
- **Easing** — everything uses `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-expo` in Tailwind,
  `EASE_EXPO` in `lib/utils.ts`). Nothing bounces.

**`app/globals.css`** holds the composed utilities: `.shell` (page gutter), `.grain`
(print-like noise overlay for dark sections), `.topo-grid` (survey grid), `.rule-ember`,
and the `meridian-spin` keyframes that drive the wireframe globe.

### The globe motif

The logo's backlit globe is the site's signature and appears at three volumes:

1. **`GlobeArt`** (`components/brand/globe-logo.tsx`) — the real artwork, circularly
   masked and screen-blended so it sits on dark surfaces with no visible plate. Used at
   hero scale.
2. **`GlobeMark` / `GlobeLogo`** — the same crop at header/footer size.
3. **`GlobeMotif` / `GlobeDivider`** (`components/brand/globe-motif.tsx`) — a pure-SVG
   wireframe sphere with slowly rotating meridians, used for section dividers and inner
   page mastheads.

The crop maths is centralised at the top of `globe-logo.tsx`. If the logo artwork is
re-exported at a different size, update `SRC_W`, `SRC_H`, `GLOBE_SPAN`, `GLOBE_CX` and
`GLOBE_CY` and every appearance follows.

---

## Content

Copy and data are separated from components so the client can edit without touching JSX.

| File | Holds |
| --- | --- |
| `lib/site.ts` | Contact details, offices, stats, funding range, process steps, pillars |
| `lib/data/solutions.ts` | The 12 core facilities, the 4 highlighted options, the full grouped service library |
| `lib/data/international.ts` | Bank instruments, international service lines, map pins |
| `lib/data/industries.ts` | Sector cards |
| `lib/images.ts` | Every photograph on the site, in one manifest |

### Photography

`lib/images.ts` is a manifest of placeholder Unsplash frames chosen for a warm,
dusk, glass-and-skyline register. **Swap the ids there for licensed or client
photography and the whole site updates** — no component edits needed. Remote hosts are
allow-listed in `next.config.mjs`.

---

## Pages

| Route | Status |
| --- | --- |
| `/` | Complete — hero, stat bar, funding rail, funding options + range dial, strategic capital, process timeline, global reach, CTA |
| `/solutions` | Complete — 12 core facilities plus the full grouped library |
| `/international` | Complete — coverage map, bank instruments, service lines, mandate process, offices |
| `/about` | Complete — story, stats, pillars, offices. **Leadership portraits pending client supply** |
| `/profile` | **Scaffolded, awaiting client copy** — four labelled slots (overview, leadership, credentials, track record) |
| `/industries` | Complete — 8 sectors |
| `/insights` | Article listing template, currently in its empty state |
| `/contact` | Complete — working application form, offices |
| `/privacy`, `/terms` | Structural placeholders — **clauses need legal sign-off** |

### Publishing the Profile page

Open `app/profile/page.tsx`. Each entry in `sections` is one block. Replace the `hint`
with real copy, delete the `<PendingBlock />` call for that section, and remove the
"Copy pending" chip. No layout work required.

### Adding an article

Push entries into the `articles` array in `app/insights/page.tsx` (or point it at a CMS).
The empty state disappears automatically once the array is non-empty.

---

## The contact form

`components/contact/contact-form.tsx` posts to `app/api/contact/route.ts`, which
validates the submission, drops honeypot spam, and logs the enquiry server-side.

**It does not yet email anyone.** Wire a provider in at the marked `TODO(integration)`
in `app/api/contact/route.ts` and set `CONTACT_INBOX` plus your provider key in the
environment.

The homepage funding dial deep-links into this form: `/contact?amount=2500000`
preselects the matching amount band.

---

## Accessibility & motion

- Semantic landmarks, a skip link, and a single `h1` per page.
- Bright ember is reserved for large text, accents and rules. Small body copy on dark
  uses `white/55`–`white/70`; on light it uses `ink-600`.
- Every animation is suppressed under `prefers-reduced-motion`, including the counters,
  the timeline fill, the map arcs and the custom cursor (which is also fine-pointer only).
- The funding dial is a real `<input type="range">` with `aria-valuetext`, so it works
  from the keyboard.

---

## Known follow-ups

- **Photography** is placeholder — see `lib/images.ts`.
- **Leadership portraits and bios** pending from the client.
- **Company profile copy** pending from the client.
- **Privacy and terms wording** needs attorney review.
- **Office street addresses** shown as "to be confirmed" on `/contact` and
  `/international`.
- **Social links** in the footer point at `#` until the client supplies handles.
- The **world map** is a stylised graticule rather than a literal projection. To make the
  geography literal, drop a licensed vector world map behind the `<g id="graticule">`
  group in `components/global-reach/world-map.tsx` — the pin layer sits on top and needs
  no changes.

---

## Reference assets

The client-supplied source material is committed under `reference/`:

| File | What it is |
| --- | --- |
| `logo-3c-globe.jpeg` | Master logo artwork — the backlit globe the whole design system is derived from |
| `flyer-funding-options.jpeg` | The four highlighted funding options and the R250,000–R50,000,000 range |
| `flyer-services.jpeg` | Full service taxonomy and contact details |
| `flyer-international.jpeg` | International offerings, SPV/banking and bank instruments |
| `draft-homepage.png` | Earlier draft homepage, kept as an IA reference only |

Nothing in `reference/` is served or imported. The only brand asset the site actually
requires is `public/brand/3c-globe.jpg` — every appearance of the globe (header, footer,
hero, dividers) is derived from that one file.
