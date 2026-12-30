# QUBIX Ideathon Visual & Performance Rules

## Visual Theme (QUBIX Poster Palette)

Use the cosmic dark theme inspired by the QUBIX poster:

**Colors:**
- Cosmic dark background: `#0D061A` (Tailwind: `bg-cosmic-dark`)
- Card surface: `#170C2E` (Tailwind: `bg-cosmic-surface`)
- Hairline borders: `#261447` (Tailwind: `border-cosmic-border`)
- Electric violet: `#7C3AED` (Tailwind: `text-electric-violet`, `bg-electric-violet`)
- Acid lime: `#C6F639` (Tailwind: `text-acid-lime`, `bg-acid-lime`)
- High-contrast text: `#F8FAFC` (Tailwind: `text-slate-50`)

**Typography:**
- Headings: Use acid lime (`text-acid-lime`) or high-contrast white (`text-slate-50`)
- Body text: Use muted slate (`text-slate-300`, `text-slate-400`)
- Accents: Electric violet for interactive elements, CTAs, and highlights

**Layout:**
- Dark cosmic background (`bg-cosmic-dark`) for the entire page
- Card components use `bg-cosmic-surface` with `border-cosmic-border`
- Generous spacing, clean geometric layouts
- Gradient overlays and glow effects using violet/lime with opacity

## Performance Rules

**Animation & Transitions:**
- Use only CSS `transform` and `opacity` for animations (hardware-accelerated)
- Respect `prefers-reduced-motion` media query
- Use `IntersectionObserver` for scroll-triggered reveals and lazy content loading
- Keep transitions under 300ms for interactive feedback
- Avoid layout-shifting animations (`width`, `height`, `top`, `left`)

**Images & Media:**
- Add `loading="lazy"` and `decoding="async"` to all below-the-fold images
- Specify explicit `width` and `height` attributes or use `aspect-ratio` CSS to prevent CLS
- Use modern formats (WebP, AVIF) with fallbacks
- Compress all images before adding to `public/media/`

**JavaScript & Dependencies:**
- Zero heavy runtime libraries beyond React, Tailwind, and `lucide-react`
- No animation libraries (Framer Motion, GSAP, etc.) — use CSS animations only
- No date/time libraries for simple formatting
- No utility libraries (lodash, etc.) — use native JavaScript
- Keep bundle size minimal

## Media Slot Rules

**Media Organization:**
All media files go in `public/media/` with subdirectories:
- `public/media/logos/` — Sponsor and partner logos
- `public/media/speakers/` — Speaker portraits
- `public/media/video/` — Teaser videos and reels

**Placeholder Rendering:**
Every media slot must gracefully handle missing files. When an image or video is not found, render a clean labeled placeholder frame with:
- Border: `border-2 border-dashed border-cosmic-border`
- Background: `bg-cosmic-surface`
- Text label: Slot name in `text-slate-500 text-sm uppercase tracking-wide`
- Appropriate aspect ratio maintained

**Slot Names:**
- `GNU_LOGO_SLOT` — GNU University logo
- `NEXORA_LOGO_SLOT` — Nexora partner logo
- `UICSA_LOGO_SLOT` — UICSA partner logo
- `SPONSOR_LOGO_SLOT` — Sponsor logo placeholder (repeatable)
- `HERO_REEL_SLOT` — Hero section video/animation reel

**Implementation Pattern:**
```tsx
const MediaSlot = ({ src, alt, slot }: { src: string; alt: string; slot: string }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-video">
      {!error ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={loaded ? 'opacity-100' : 'opacity-0'}
        />
      ) : (
        <div className="w-full h-full border-2 border-dashed border-cosmic-border bg-cosmic-surface flex items-center justify-center">
          <span className="text-slate-500 text-sm uppercase tracking-wide">{slot}</span>
        </div>
      )}
    </div>
  );
};
```

## Data Management

**Content Separation:**
Keep all event content, schedules, speaker bios, sponsor lists, and team data in structured TypeScript files under `src/data/`:

- `src/data/speakers.ts` — Speaker profiles with names, titles, bios, image paths
- `src/data/schedule.ts` — Event timeline, workshops, talks
- `src/data/sponsors.ts` — Sponsor tiers, logos, descriptions
- `src/data/team.ts` — Organizing team members
- `src/data/event.ts` — General event metadata (dates, venue, registration links)

**Type Safety:**
Export typed arrays and objects from data files. Never hardcode content in components.

**Example:**
```ts
// src/data/speakers.ts
export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio: string;
  imagePath: string; // relative to public/media/speakers/
}

export const speakers: Speaker[] = [
  {
    id: 'jane-doe',
    name: 'Jane Doe',
    title: 'AI Researcher',
    bio: 'Leading expert in neural networks...',
    imagePath: 'jane-doe.jpg',
  },
];
```

## Accessibility

- Maintain WCAG AA contrast ratios (use high-contrast text on dark backgrounds)
- Provide descriptive `alt` text for all images
- Use semantic HTML (`<header>`, `<nav>`, `<section>`, `<article>`)
- Ensure keyboard navigation works for all interactive elements
- Test with screen readers when possible
