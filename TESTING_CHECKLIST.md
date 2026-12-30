# QUBIX Ideathon - Testing Checklist

Complete testing guide for all interactive features before deployment.

## 🏗️ Build & Development

### Local Development
```bash
npm run dev
# Server starts at http://localhost:5173
```

### Production Build
```bash
npm run build
# Output: dist/ folder ready for deployment
```

### Preview Production Build
```bash
npm run preview
# Test production build locally
```

---

## ✅ Component Testing Checklist

### 1. Navbar Component

**Desktop View:**
- [ ] Three institutional logos (GNU, UICSA, NEXORA) render correctly
- [ ] Logo placeholders appear if images missing
- [ ] Nav links are visible: Tracks, Speakers, Schedule, Sponsors, Team
- [ ] "Register / Pitch" CTA button is acid lime (#C6F639) with high contrast
- [ ] Navbar becomes translucent with backdrop blur on scroll
- [ ] Clicking nav links smooth-scrolls to corresponding sections
- [ ] Active section highlighting works (optional enhancement)

**Mobile View (< 768px):**
- [ ] Hamburger menu icon appears on small screens
- [ ] Logos stack or hide appropriately
- [ ] Clicking hamburger opens mobile drawer from top
- [ ] Mobile drawer has backdrop overlay
- [ ] Clicking backdrop closes drawer
- [ ] Clicking nav link in drawer navigates and closes drawer
- [ ] "Register / Pitch" button visible in mobile drawer

**Keyboard Navigation:**
- [ ] Tab key focuses nav links in order
- [ ] Enter/Space activates focused links
- [ ] Escape key closes mobile menu (if applicable)

---

### 2. Hero Component

**Visual Elements:**
- [ ] "UICSA & NEXORA PRESENTS" pill badge displays correctly
- [ ] "QUBIX IDEATHON" title is acid lime and prominent
- [ ] Tagline displays: "Ideate • Innovate • Incubate — Innovate Today, Lead Tomorrow"
- [ ] Event details show: dates, venue, finalist team count
- [ ] Campus pills (GNIT, GNITC, GNU) render in row

**Live Countdown Timer:**
- [ ] Countdown displays four values: Days, Hours, Mins, Secs
- [ ] Values update every second
- [ ] Numbers are zero-padded (e.g., "09" not "9")
- [ ] Countdown counts down to: **2027-01-22T09:00:00+05:30**
- [ ] No console errors from countdown logic

**Video/Poster Stage:**
- [ ] Poster image (`/media/video/qubix-poster.webp`) loads initially
- [ ] Play button overlay appears centered on poster
- [ ] Hovering play button scales it slightly
- [ ] Clicking play button:
  - [ ] Removes poster and play button
  - [ ] Mounts video element
  - [ ] Video auto-plays
  - [ ] Video controls are visible
- [ ] If video file missing, placeholder slot appears
- [ ] Glow effect visible behind video card

**Kinetic Marquee:**
- [ ] Marquee displays: "IDEATE ✦ INNOVATE ✦ INCUBATE" repeating
- [ ] Text scrolls continuously from right to left
- [ ] Hovering marquee pauses animation
- [ ] Animation respects `prefers-reduced-motion` (disable in OS settings to test)

**Responsive:**
- [ ] Hero switches to single column on mobile
- [ ] Video/poster maintains aspect ratio on all screens
- [ ] Countdown grid stays readable (2x2 on small screens)

---

### 3. Tracks Section

**Visual & Content:**
- [ ] Section header: "Event Tracks"
- [ ] Subtitle shows: "4 AI-focused tracks across 5 venues"
- [ ] Four track cards display with numbers 01, 02, 03, 04
- [ ] Each track shows: title, venue badge, description
- [ ] Track 02 (Management & Business) shows subtitle in italics
- [ ] Key metrics banner at bottom: Days, AI Tracks, Venues, Finalist Teams

**Interactions:**
- [ ] Cards fade in with staggered animation on page load
- [ ] Hovering card:
  - [ ] Border glows electric violet
  - [ ] Shadow appears
  - [ ] Card translates up slightly
  - [ ] Track number badge scales up
- [ ] Animations disabled with `prefers-reduced-motion`

---

### 4. Speakers Section

**Visual & Content:**
- [ ] Section header: "Resource Persons & Special Guests"
- [ ] Four category filter pills: All, Resource Person, Jury, Founder
- [ ] "All" is selected by default (electric violet background)
- [ ] Two confirmed speakers display: Viswadeep M, Vamshi Krishna Aluwala
- [ ] Two "Coming Soon" placeholders: Jury Panel, Guest Founders
- [ ] Each card shows: photo (or placeholder), category badge, name, role, organization
- [ ] Vamshi Krishna card shows workshop session box

**Category Filtering:**
- [ ] Clicking "Resource Person" shows only 2 confirmed speakers
- [ ] Clicking "Jury" shows only jury placeholder
- [ ] Clicking "Founder" shows only founder placeholder
- [ ] Clicking "All" shows all 4 cards
- [ ] Active filter has electric violet background and scale effect

**Speaker Cards:**
- [ ] Hovering confirmed speaker card:
  - [ ] Border glows electric violet
  - [ ] Shadow appears
  - [ ] Card translates up
  - [ ] Cursor becomes pointer
  - [ ] "Click to view full profile →" text visible
- [ ] Hovering "Coming Soon" cards:
  - [ ] No hover effect (cursor: not-allowed)
  - [ ] Card stays at 75% opacity

**Modal System:**
- [ ] Clicking Viswadeep M card opens modal with his full profile
- [ ] Clicking Vamshi Krishna card opens modal with his full profile
- [ ] Clicking "Coming Soon" cards does NOT open modal
- [ ] Modal displays:
  - [ ] Profile photo (or placeholder)
  - [ ] Category badge
  - [ ] Full name, role, organization
  - [ ] Overview paragraph
  - [ ] Experience (Viswadeep only)
  - [ ] Education list (Viswadeep only)
  - [ ] Workshop session (Vamshi only)
  - [ ] Key takeaways list (Vamshi only)
  - [ ] Expertise tags (Vamshi only)
  - [ ] Certifications with trophy icons (Vamshi only)
  - [ ] LinkedIn button with external link icon (Vamshi only)
- [ ] Close button (X) in top-right of modal
- [ ] Clicking close button closes modal
- [ ] Clicking backdrop (outside modal) closes modal
- [ ] Pressing Escape key closes modal
- [ ] Body scroll locks when modal open
- [ ] Body scroll resumes when modal closes
- [ ] Modal content is scrollable if content overflows

**Keyboard Navigation:**
- [ ] Tab through speaker cards
- [ ] Enter/Space opens modal
- [ ] Escape closes modal
- [ ] Tab stays trapped inside modal when open

---

### 5. Schedule Section

**Visual & Content:**
- [ ] Section header: "Event Schedule"
- [ ] Two tab buttons: "Day 1" and "Day 2"
- [ ] "Day 1" is selected by default
- [ ] Active tab has electric violet background + acid lime underline
- [ ] Day 1 subtitle: "Friday, 22 Jan 2027"
- [ ] Day 2 subtitle: "Saturday, 23 Jan 2027 (Finale)"

**Tab Switching:**
- [ ] Clicking "Day 1" tab:
  - [ ] Shows 9 Day 1 events
  - [ ] Tab gets active styling
  - [ ] Day 2 tab loses active styling
- [ ] Clicking "Day 2" tab:
  - [ ] Shows 5 Day 2 events
  - [ ] Tab gets active styling
  - [ ] Day 1 tab loses active styling
- [ ] Tab switch is smooth (no jarring layout shift)

**Schedule Items:**
- [ ] Each item shows: time badge, title, venue, description
- [ ] Time badge is electric violet with monospace font
- [ ] Type badge shows and color-codes correctly:
  - Registration: Violet
  - Ceremony: Lime
  - Workshop: Blue
  - Evaluation: Orange
  - Break: Slate
  - Concert: Pink
  - Results: Green
- [ ] Items fade in with staggered animation when tab switches
- [ ] Hovering item adds electric violet border glow

**Content Verification:**
- [ ] Day 1 schedule starts at 09:00 AM and ends at 06:00 PM
- [ ] Day 2 schedule starts at 10:00 AM and ends at 04:00 PM
- [ ] All 14 events are present (9 on Day 1, 5 on Day 2)

---

### 6. Sponsors Section

**Visual & Content:**
- [ ] Section header: "Partner With Us"
- [ ] Two sponsorship tier cards: Gold (₹30,000/-), Silver (₹20,000/-)
- [ ] Each tier lists benefits with acid lime checkmarks
- [ ] "Why Partner?" section with 5 reasons in grid
- [ ] "Get in Touch" section with gradient background

**Click-to-Copy Contacts:**
- [ ] Two contact buttons: +91 9392592708, +91 7981824951
- [ ] Each button shows Copy icon initially
- [ ] Clicking first contact button:
  - [ ] Copies "+91 9392592708" to clipboard
  - [ ] Copy icon changes to Check icon (acid lime)
  - [ ] "Copied!" tooltip appears above button
  - [ ] After 2 seconds: Check icon reverts to Copy, tooltip disappears
- [ ] Clicking second contact button:
  - [ ] Copies "+91 7981824951" to clipboard
  - [ ] Same visual feedback as first button
- [ ] Both buttons can be copied independently
- [ ] Clicking while "Copied!" is showing resets timer

**Ideal Partners:**
- [ ] Six partner category tags display in row
- [ ] Hovering tag changes border to electric violet

**Sponsor Logo Wall:**
- [ ] Six sponsor slots display in grid (2x3 on mobile, 3x3 on tablet+)
- [ ] Each slot shows placeholder with label (SPONSOR_LOGO_SLOT_01 to 06)
- [ ] Each slot has tier badge (Gold or Silver)
- [ ] Hovering slot adds electric violet border glow

---

### 7. Team Section

**Visual & Content:**
- [ ] Section header: "Organizing Team"
- [ ] "Executive Leadership" subheader
- [ ] Nine executive cards in grid (3 columns on tablet, 4 on desktop)
- [ ] Each executive card shows:
  - [ ] Avatar circle with first initial
  - [ ] Full name
  - [ ] Role title
  - [ ] Program and year
- [ ] "Committees" subheader

**Committee Collapsibles:**
- [ ] Five committee sections display: Technical, Design Media, Event & Treasures, Project & Innovation, Marketing
- [ ] Each committee header shows:
  - [ ] Member count badge (number)
  - [ ] Committee name
  - [ ] Head name
  - [ ] Chevron down icon
- [ ] All committees are collapsed by default

**Expanding/Collapsing:**
- [ ] Clicking "Technical" committee header:
  - [ ] Expands to show 7 members
  - [ ] Chevron rotates 180° (points up)
  - [ ] Smooth height transition animation
  - [ ] Head member (Maroof / Muni Shankar) has star icon and acid lime text
  - [ ] Other members have bullet points
- [ ] Clicking again collapses committee
- [ ] Each committee can be expanded/collapsed independently
- [ ] Multiple committees can be open simultaneously

**Member Display:**
- [ ] Head members highlighted with:
  - [ ] Star icon (★)
  - [ ] Acid lime text color
  - [ ] Electric violet background
- [ ] Regular members show:
  - [ ] Bullet point (•)
  - [ ] Slate text color
  - [ ] Dark background
- [ ] All members show program and year in parentheses

**Committee Member Counts:**
- [ ] Technical: 7 members
- [ ] Design Media: 8 members
- [ ] Event & Treasures: 8 members
- [ ] Project & Innovation: 8 members
- [ ] Marketing: 12 members

---

### 8. Footer

**Content:**
- [ ] Copyright line: "© 2027 QUBIX IDEATHON. Organized by UICSA & NEXORA (TechNova Technical Club)"
- [ ] Participating institutions: GNIT, GNITC, GNU
- [ ] Cosmic surface background with top border

---

## 🎨 Visual Consistency Checks

### Color Palette
- [ ] Cosmic Dark (#0D061A) used for main background
- [ ] Cosmic Surface (#170C2E) used for card backgrounds
- [ ] Cosmic Border (#261447) used for hairline borders
- [ ] Electric Violet (#7C3AED) used for primary interactive elements
- [ ] Acid Lime (#C6F639) used for high-contrast accents and CTAs
- [ ] Slate shades (50, 300, 400, 500) used for text hierarchy

### Typography
- [ ] Headings use acid lime or slate-50 (high contrast)
- [ ] Body text uses slate-300 or slate-400 (muted)
- [ ] Interactive elements use electric violet
- [ ] Monospace font used for: countdown timer, time badges, contact numbers

### Spacing & Layout
- [ ] Consistent padding in cards (p-6 or p-8)
- [ ] Consistent gaps in grids (gap-6 or gap-8)
- [ ] Sections have py-20 (80px vertical padding)
- [ ] Container max-width constrains content appropriately

---

## 📱 Responsive Design Checks

### Mobile (< 640px)
- [ ] Navbar shows hamburger menu
- [ ] Hero switches to single column
- [ ] Countdown stays 2x2 grid
- [ ] Tracks/Speakers/Team become single column
- [ ] Schedule items stack vertically
- [ ] Sponsor tier cards stack
- [ ] Contact buttons stack vertically
- [ ] Footer info stacks

### Tablet (640px - 1024px)
- [ ] Navbar shows partial nav links or compressed layout
- [ ] Hero may still be single column or starts splitting
- [ ] Tracks/Speakers become 2-column grid
- [ ] Team executives become 3-column grid
- [ ] Schedule tabs are side-by-side

### Desktop (> 1024px)
- [ ] Full navbar with all elements visible
- [ ] Hero is 2-column split layout
- [ ] Tracks/Speakers are 2-column grid
- [ ] Team executives are 4-column grid
- [ ] All sections use optimal spacing

---

## ♿ Accessibility Checks

### Keyboard Navigation
- [ ] Tab key moves through all interactive elements in logical order
- [ ] Enter/Space activates buttons and links
- [ ] Escape closes modals and mobile menu
- [ ] Focus visible on all interactive elements (outline appears)
- [ ] No keyboard traps (can tab out of all sections)

### Screen Readers
- [ ] All images have alt text (via MediaSlot)
- [ ] Icon-only buttons have aria-labels ("Toggle menu", "Close modal", "Play video")
- [ ] Semantic HTML used (`<nav>`, `<section>`, `<button>`, `<header>`, `<footer>`)
- [ ] Headings follow logical hierarchy (h1 → h2 → h3)

### Motion Preferences
- [ ] With `prefers-reduced-motion: reduce` enabled:
  - [ ] Marquee animation stops
  - [ ] Card fade-in animations disabled
  - [ ] Tab switch animations simplified
  - [ ] Hover transitions still work (non-animated)

### Color Contrast
- [ ] All text meets WCAG AA contrast ratio (4.5:1 for normal text, 3:1 for large text)
- [ ] Acid lime on cosmic dark: High contrast ✓
- [ ] Slate-300 on cosmic dark: 4.5:1+ ✓
- [ ] Electric violet on cosmic surface: Verify in browser DevTools

---

## 🚀 Performance Checks

### Initial Load
- [ ] Page renders within 2 seconds on 3G connection
- [ ] No layout shift during load (CLS < 0.1)
- [ ] Poster image loads before video (lazy load working)
- [ ] Fonts load without FOIT (flash of invisible text)

### Runtime Performance
- [ ] Countdown timer doesn't cause visible lag
- [ ] Smooth scroll is smooth (60 FPS)
- [ ] Modal open/close is smooth
- [ ] Tab switching has no jank
- [ ] Hover effects are smooth
- [ ] No memory leaks after repeated interactions

### Bundle Size
- [ ] Total gzipped size < 70 kB
- [ ] CSS: ~4-5 kB gzipped
- [ ] JS: ~55-60 kB gzipped
- [ ] No duplicate dependencies in bundle

### Lighthouse Scores (Target)
- [ ] Performance: 90+
- [ ] Accessibility: 90+
- [ ] Best Practices: 95+
- [ ] SEO: 90+

---

## 🔧 Browser Compatibility

### Modern Browsers (Test On)
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS 14+)
- [ ] Chrome Mobile (Android 10+)

### Features to Verify
- [ ] CSS Grid works
- [ ] Flexbox works
- [ ] CSS Backdrop Blur works (glassmorphism)
- [ ] CSS Transforms work (animations)
- [ ] Clipboard API works (contact copying)
- [ ] Video element works with controls

---

## 🐛 Common Issues & Fixes

### Issue: Navbar not sticky
**Fix:** Ensure `position: fixed` and `top-0` classes applied

### Issue: Modal backdrop click not closing
**Fix:** Verify `onClick={closeModal}` on backdrop div, `onClick={(e) => e.stopPropagation()}` on modal content

### Issue: Countdown not updating
**Fix:** Check date format in `event.isoDate`, ensure interval cleanup in useEffect

### Issue: Video won't play
**Fix:** Check video file path, ensure video codec supported (H.264 MP4), check browser console for errors

### Issue: Smooth scroll not working
**Fix:** Add `scroll-behavior: smooth` to `<html>` in CSS, or use `scrollIntoView({ behavior: 'smooth' })`

### Issue: Copy to clipboard not working
**Fix:** Ensure HTTPS (Clipboard API requires secure context), check browser console for permissions errors

### Issue: Mobile menu not closing
**Fix:** Verify state management in `setIsMobileMenuOpen(false)` after nav link click

---

## ✅ Pre-Deployment Checklist

- [ ] All tests above passed
- [ ] No console errors on any page
- [ ] No console warnings (or acceptable ones documented)
- [ ] All media placeholder slots display correctly when files missing
- [ ] All data reflects official QUBIX information
- [ ] `npm run build` succeeds with zero TypeScript errors
- [ ] Production build tested with `npm run preview`
- [ ] README.md is up to date
- [ ] DEPLOYMENT.md has deployment instructions
- [ ] Environment variables documented (if any)
- [ ] Git repository is clean (no sensitive data committed)

---

## 🎯 Deployment Steps

1. **Build Production Bundle**
   ```bash
   npm run build
   ```

2. **Verify Build Output**
   ```bash
   ls -lh dist/
   # Should see: index.html, assets/ folder
   ```

3. **Preview Locally**
   ```bash
   npm run preview
   # Visit http://localhost:4173
   ```

4. **Deploy to Vercel**
   - Push to GitHub/GitLab
   - Connect repository to Vercel
   - Vercel auto-deploys on push to main branch
   - Or use CLI: `vercel --prod`

5. **Post-Deployment Verification**
   - [ ] Visit production URL
   - [ ] Run through abbreviated test checklist
   - [ ] Check Vercel deployment logs for errors
   - [ ] Test on mobile device
   - [ ] Share link with team for QA

---

## 📊 Monitoring

### After Deployment
- Monitor Vercel Analytics for:
  - Page load times
  - Error rates
  - Traffic sources
  - Device/browser breakdown

### User Feedback
- Set up feedback mechanism (email, form, social media)
- Monitor for:
  - Broken links
  - Missing images
  - Browser-specific issues
  - Mobile usability issues

---

## 🎉 Testing Complete!

Once all checklist items are verified, the site is ready for production deployment. Good luck with QUBIX Ideathon 2027! 🚀
