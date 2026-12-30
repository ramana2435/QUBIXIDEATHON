# QUBIX Ideathon - Quick Start Guide

Get the QUBIX Ideathon website running locally in under 5 minutes.

## 📋 Prerequisites

- **Node.js**: v20.18.1 or higher (check: `node --version`)
- **npm**: v10.8.2 or higher (check: `npm --version`)
- **Git**: For cloning and version control

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

**Expected output:**
```
added 134 packages in ~30s
```

### 2. Start Development Server

```bash
npm run dev
```

**Expected output:**
```
  VITE v5.4.21  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 3. Open in Browser

Visit: **http://localhost:5173**

You should see the QUBIX Ideathon landing page with cosmic dark theme! 🌌

---

## 📂 Project Structure

```
qubix-ideathon-website/
├── public/
│   └── media/              # Media assets (logos, speakers, videos)
│       ├── logos/          # Institutional & sponsor logos
│       ├── speakers/       # Speaker portraits
│       └── video/          # Teaser videos
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.tsx      # Sticky navigation bar
│   │   ├── Hero.tsx        # Hero with countdown & video
│   │   ├── TracksSection.tsx
│   │   ├── SpeakersSection.tsx
│   │   ├── ScheduleSection.tsx
│   │   ├── SponsorsSection.tsx
│   │   ├── TeamSection.tsx
│   │   └── MediaSlot.tsx   # Image placeholder component
│   ├── data/               # Event data (TypeScript)
│   │   ├── event.ts        # Event info & tracks
│   │   ├── speakers.ts     # Speaker profiles
│   │   ├── schedule.ts     # Schedule timeline
│   │   ├── sponsors.ts     # Sponsorship info
│   │   └── team.ts         # Organizing team
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles (Tailwind)
├── .kiro/
│   └── steering/
│       └── vercel-qubix.md # Design guidelines
├── vercel.json             # Vercel deployment config
├── tailwind.config.js      # Tailwind configuration
└── package.json            # Dependencies & scripts
```

---

## 🎨 Adding Content

### Update Event Information

Edit `src/data/event.ts`:

```typescript
export const event: EventInfo = {
  name: 'QUBIX IDEATHON',
  tagline: 'Ideate • Innovate • Incubate — Innovate Today, Lead Tomorrow',
  dates: '22–23 January 2027',
  // ... more fields
};
```

### Add Speaker Profile

Edit `src/data/speakers.ts`:

```typescript
{
  id: 'new-speaker',
  name: 'Speaker Name',
  category: 'Resource Person',
  role: 'Job Title',
  organization: 'Company Name',
  overview: 'Bio text...',
  imagePath: 'speaker-name.webp',  // Place in public/media/speakers/
  imageSlot: 'SPEAKER_NAME_SLOT',
}
```

### Update Schedule

Edit `src/data/schedule.ts`:

```typescript
{
  id: 'day1-new-event',
  day: 1,
  time: '10:00–11:00 AM',
  title: 'Event Name',
  venue: 'Auditorium',
  description: 'Event description...',
  type: 'workshop',
}
```

### Add Media Files

Place files in `public/media/` subdirectories:

```bash
public/media/
├── logos/
│   ├── gnu.png
│   ├── nexora.png
│   └── uicsa.png
├── speakers/
│   ├── viswadeep-m.webp
│   └── vamshi-krishna.webp
└── video/
    ├── qubix-teaser.mp4
    └── qubix-poster.webp
```

**Note:** If a file is missing, a labeled placeholder will render automatically!

---

## 🛠️ Available Commands

### Development

```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build locally
```

### Type Checking

```bash
npx tsc --noEmit     # Check TypeScript without building
```

---

## 🎯 Key Features

### Interactive Components

1. **Navbar**
   - Sticky with glassmorphic blur
   - Mobile hamburger menu
   - Smooth scroll navigation

2. **Hero**
   - Live countdown timer (updates every second)
   - Video lazy-loading (mounts on play button click)
   - Kinetic marquee strip (pauses on hover)

3. **Speakers**
   - Category filters (All, Resource Person, Jury, Founder)
   - Modal system for full profiles
   - Keyboard accessible (Esc to close)

4. **Schedule**
   - Day 1 / Day 2 tab switching
   - Type-based color coding
   - Staggered fade-in animations

5. **Sponsors**
   - Click-to-copy contact numbers
   - "Copied!" feedback tooltip
   - Sponsorship tier comparison

6. **Team**
   - Collapsible committee sections
   - Head members highlighted
   - Smooth expand/collapse animations

---

## 🎨 Customizing Theme

### Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      cosmic: {
        dark: '#0D061A',    // Main background
        surface: '#170C2E', // Card background
        border: '#261447',  // Hairline borders
      },
      electric: {
        violet: '#7C3AED',  // Primary interactive
      },
      acid: {
        lime: '#C6F639',    // High-contrast accent
      },
    },
  },
}
```

### Typography

Tailwind uses system fonts by default. To add custom fonts:

1. Add font files to `public/fonts/`
2. Import in `src/index.css`:
   ```css
   @font-face {
     font-family: 'CustomFont';
     src: url('/fonts/CustomFont.woff2') format('woff2');
   }
   ```
3. Update `tailwind.config.js`:
   ```javascript
   fontFamily: {
     sans: ['CustomFont', 'system-ui', 'sans-serif'],
   }
   ```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5173
npx kill-port 5173
# Or use a different port
npm run dev -- --port 3000
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### TypeScript Errors

```bash
# Run type check to see all errors
npx tsc --noEmit
```

### Images Not Loading

1. Check file path matches data file (case-sensitive)
2. Ensure file is in correct `public/media/` subdirectory
3. Reload page (Ctrl/Cmd + Shift + R for hard refresh)
4. If placeholder shows, file path or file is missing

### Modal Won't Close

- Try pressing **Escape** key
- Click the backdrop (dark area outside modal)
- Click the **X** button in top-right
- Check browser console for errors

---

## 📦 Production Build

### Build & Deploy

```bash
# 1. Build production bundle
npm run build

# 2. Preview locally (optional)
npm run preview

# 3. Deploy to Vercel
# Option A: Connect GitHub repo to Vercel (auto-deploys)
# Option B: Use Vercel CLI
npm i -g vercel
vercel --prod
```

### Build Output

After `npm run build`, check `dist/` folder:

```
dist/
├── index.html          # Main HTML (0.63 kB gzipped)
└── assets/
    ├── index-*.css     # Styles (~4-5 kB gzipped)
    └── index-*.js      # Scripts (~55-60 kB gzipped)
```

**Total size: ~65 kB gzipped** ✨

---

## 🔥 Hot Tips

### Fast Reload

Changes to these files trigger instant hot reload:
- `src/**/*.tsx` (components)
- `src/**/*.ts` (data files)
- `src/index.css` (styles)

### Component Isolation

Test a single component by temporarily modifying `src/App.tsx`:

```tsx
function App() {
  return <SpeakersSection />; // Test just this component
}
```

### Media Placeholder Testing

Remove a file from `public/media/` to see placeholder slots in action!

### Performance Profiling

```bash
# Build with source maps
npm run build -- --sourcemap

# Analyze bundle size
npx vite-bundle-visualizer
```

---

## 📚 Documentation

- **Full Testing Guide**: `TESTING_CHECKLIST.md`
- **Deployment Guide**: `DEPLOYMENT.md`
- **UI Upgrade Details**: `UI_UPGRADE_SUMMARY.md`
- **Data Update Log**: `DATA_UPDATE_SUMMARY.md`
- **Design Guidelines**: `.kiro/steering/vercel-qubix.md`

---

## 🆘 Need Help?

### Check Logs

```bash
# Development server logs
npm run dev

# Build logs
npm run build

# Browser console
F12 → Console tab (Chrome/Firefox/Edge)
```

### Common Questions

**Q: Can I add more tracks?**  
A: Yes! Edit `src/data/event.ts` and add to the `tracks` array. Component updates automatically.

**Q: How do I add a new committee?**  
A: Edit `src/data/team.ts` and add to the `committees` array.

**Q: Can I change the countdown target date?**  
A: Yes! Edit `event.isoDate` in `src/data/event.ts`. Use ISO 8601 format with timezone.

**Q: How do I add more sponsor slots?**  
A: Edit `src/data/sponsors.ts` and add to the `sponsors` array. Recommended max: 6-9 slots.

**Q: Why are there placeholder images?**  
A: Intentional! Site gracefully handles missing media with labeled placeholders. Add actual files to `public/media/` to replace them.

---

## 🎉 You're Ready!

The QUBIX Ideathon website is now running locally. Make changes to data files or components and see them update instantly with hot reload.

**Next Steps:**
1. Add your media files to `public/media/`
2. Customize data in `src/data/`
3. Test all interactive features
4. Build for production
5. Deploy to Vercel

Happy coding! 🚀✨
