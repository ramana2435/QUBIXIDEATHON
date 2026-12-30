# QUBIX Ideathon Website

A static front-end website for the QUBIX Ideathon event, built with Vite + React + TypeScript + Tailwind CSS.

## Features

- **Cosmic Dark Theme**: Custom design inspired by the QUBIX poster with electric violet and acid lime accents
- **Static Deployment**: Optimized for Vercel with SPA routing and cache headers
- **Performance-First**: CSS-only animations, lazy loading, and no heavy runtime libraries
- **Media Slot System**: Graceful placeholder rendering for missing images/videos
- **Type-Safe Data**: All event content managed in structured TypeScript files

## Tech Stack

- **Vite** - Fast build tool
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## Project Structure

```
├── public/
│   └── media/
│       ├── logos/        # Sponsor and partner logos
│       ├── speakers/     # Speaker portraits
│       └── video/        # Teaser videos and reels
├── src/
│   ├── components/       # Reusable UI components
│   │   └── MediaSlot.tsx # Image placeholder component
│   ├── data/             # Event content (TypeScript)
│   │   ├── event.ts      # General event info
│   │   ├── speakers.ts   # Speaker profiles
│   │   ├── schedule.ts   # Event timeline
│   │   ├── sponsors.ts   # Sponsor information
│   │   └── team.ts       # Organizing team
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles with Tailwind
├── .kiro/
│   └── steering/
│       └── vercel-qubix.md  # Design rules and guidelines
├── vercel.json           # Vercel deployment config
└── tailwind.config.js    # Tailwind configuration
```

## Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Deployment to Vercel

1. Connect your repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with zero configuration needed

The `vercel.json` file configures:
- SPA fallback routing (all routes → `/index.html`)
- Long-term caching for `/assets/*` and `/media/*`
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`)

## Adding Content

### Event Information
Edit `src/data/event.ts` to update dates, venue, and descriptions.

### Speakers
Add speaker profiles in `src/data/speakers.ts` and place portraits in `public/media/speakers/`.

### Schedule
Update the event timeline in `src/data/schedule.ts`.

### Sponsors
Add sponsors in `src/data/sponsors.ts` and place logos in `public/media/logos/`.

### Team Members
Manage the organizing team in `src/data/team.ts`.

## Media Placeholders

If media files are missing, the site renders labeled placeholder frames:
- `GNU_LOGO_SLOT`
- `NEXORA_LOGO_SLOT`
- `UICSA_LOGO_SLOT`
- `SPONSOR_LOGO_SLOT`
- `HERO_REEL_SLOT`
- `SPEAKER_*_SLOT`

This ensures the site works gracefully even with missing assets.

## Design Guidelines

See `.kiro/steering/vercel-qubix.md` for detailed visual theme, performance rules, and best practices.

## License

MIT
# Build cache cleared - Thu, Dec 31, 2026  1:23:06 AM
# Updated Thu, Dec 31, 2026  1:24:19 AM
