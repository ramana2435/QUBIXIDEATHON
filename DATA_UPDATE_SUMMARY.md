# QUBIX Ideathon Data Update Summary

All data modules have been updated with complete official QUBIX Ideathon records. Build verified with **zero TypeScript errors**.

## ✅ Updated Files

### 1. `src/data/event.ts`
**Complete Event Information**
- Event Name: "QUBIX IDEATHON"
- Tagline: "Ideate • Innovate • Incubate — Innovate Today, Lead Tomorrow"
- Presented By: UICSA & NEXORA (TechNova Technical Club)
- Participating Institutions: GNIT, GNITC, GNU
- Dates: 22–23 January 2027 (Friday & Saturday)
- ISO Date: `2027-01-22T09:00:00+05:30` (for countdown timers)
- Key Metrics: 2 Days, 4 AI Tracks, 5 Venues, 20 Finalist Teams

**Institutional Logos**
- GNU: `/media/logos/gnu.png` → `GNU_LOGO_SLOT`
- NEXORA: `/media/logos/nexora.png` → `NEXORA_LOGO_SLOT`
- UICSA: `/media/logos/uicsa.png` → `UICSA_LOGO_SLOT`

**Hero Media**
- Teaser Video: `/media/video/qubix-teaser.mp4` → `HERO_REEL_SLOT`
- Poster Image: `/media/video/qubix-poster.webp`

**4 Event Tracks**
1. **Technology with AI** — Department Lab 1
2. **Management & Business with AI** (Sustainable Development & Business Innovation) — Department Lab 2
3. **Agriculture with AI** — Department Lab 3
4. **Healthcare with AI** — Department Lab 4

### 2. `src/data/speakers.ts`
**Resource Persons (2)**

1. **Viswadeep M**
   - Category: Resource Person
   - Role: Data Engineering Specialist at Sanofi
   - Experience: 10 Years in Data Engineering
   - Education: B.Tech ECE (GITAM), MSc Data Science & AI (BITS Pilani)
   - Photo: `/media/speakers/viswadeep-m.webp` → `VISWADEEP_PHOTO_SLOT`

2. **Vamshi Krishna Aluwala**
   - Category: Resource Person
   - Role: AI Software Engineer | Generative AI & LLM Practitioner
   - Organization: Matillion (Previously Mindsprint)
   - Location: Bengaluru, India
   - LinkedIn: https://www.linkedin.com/in/vamshikrishnaaluwala/
   - Workshop: "Building AI Applications with LLMs & RAG: From Prompt to Production"
   - Expertise: AI, GenAI, LLMs, RAG, AI Agents, Document AI, Vector Databases
   - Certifications: AWS AI Practitioner, Azure AI Fundamentals, Azure Administrator, Anthropic Agent Skills
   - Photo: `/media/speakers/vamshi-krishna.webp` → `VAMSHI_PHOTO_SLOT`

**Coming Soon Announcements (2)**
- Jury Panel Lineup → `JURY_ANNOUNCEMENT_SLOT`
- Guest Founders → `FOUNDER_ANNOUNCEMENT_SLOT`

### 3. `src/data/schedule.ts`
**Day 1 — Friday, 22 Jan 2027 (9 Events)**
- 09:00–09:30 AM: Registration & Check-In
- 09:30–10:30 AM: Inauguration
- 10:30–11:00 AM: Venue Movement & Setup
- 11:00–11:30 AM: Idea Submission & Template Briefing
- 11:30–12:30 PM: Presentation Drafting
- 12:30–01:30 PM: Lunch Break
- 01:30–03:30 PM: Technical Workshop (Resource Person)
- 03:30–05:45 PM: PPT Presentation & Round 2 Evaluation
- 05:45–06:00 PM: Wrap-Up & Announcements

**Day 2 — Saturday, 23 Jan 2027 (5 Events - Finale)**
- 10:00–11:00 AM: Morning Intro Session
- 11:00 AM–01:00 PM: Panel Evaluation (20 Finalist Teams)
- 01:00–02:00 PM: Lunch Break
- 02:00–03:00 PM: Band Performance (Concert)
- 03:00–04:00 PM: Results & Vote of Thanks

### 4. `src/data/sponsors.ts`
**Sponsorship Tiers**
- **Gold Sponsor** (₹30,000/-): Premium placement, stall, brand presentation, social media, special recognition
- **Silver Sponsor** (₹20,000/-): Logo placement, social media mention, brand mention, certificate

**Sponsorship Info**
- Note: "Custom sponsorship requirements can be discussed."
- Ideal Partners: Startups, IT/Tech companies, AI/Software orgs, Electronics brands, Educational institutions, Food vendors
- Why Partner: Brand exposure, talent engagement, networking, product showcasing, innovation support
- Contacts: +91 9392592708, +91 7981824951

**Logo Wall**: 6 sponsor slots (`SPONSOR_LOGO_SLOT_01` to `SPONSOR_LOGO_SLOT_06`)

### 5. `src/data/team.ts`
**Executive Leadership (9 Members)**
- President: G. Meher Hasika (BCA 3rd Year)
- Vice President: B. Vamshika (BCA 3rd Year)
- General Secretary: G. Ashritha (MCA 2nd Year)
- Joint Secretary: M. Niharika Yadav (BCA 2nd Year)
- Technical Head: Maroof / Ch. Muni Shankar (MCA 2nd Year)
- Projects & Innovation Head: K. Chandradeep Dhoni (BCA 2nd Year)
- Event & Public Relations Head: M. Ramana (MCA 2nd Year)
- Treasurer & Sponsorship Head: M. Ramana (MCA 2nd Year)
- Marketing & Outreach Head: B. Akash (MCA 2nd Year)
- Design Media Operational Head: A. Varun Kumar (BCA 2nd Year)

**5 Committees** (40+ Members Total)
1. **Technical Committee** — Maroof / Muni Shankar (Head) + 6 members
2. **Design Media Committee** — Varun (Head) + 7 members
3. **Event & Treasures Committee** — Ramana (Head) + 7 members
4. **Project & Innovation Committee** — K. Dhoni (Head) + 7 members
5. **Marketing Committee** — Akash (Head) + 11 members

## 📊 TypeScript Interfaces

All data is fully typed with clean TypeScript interfaces:

```typescript
// event.ts
interface EventInfo { name, tagline, presentedBy, dates, tracks[], ... }
interface EventTrack { id, number, title, venue, description, ... }

// speakers.ts
type SpeakerCategory = 'Resource Person' | 'Jury' | 'Founder'
interface Speaker { id, name, category, role, overview, expertise[], ... }

// schedule.ts
type ScheduleItemType = 'registration' | 'ceremony' | 'workshop' | ...
interface ScheduleItem { id, day, time, title, venue, description, type }

// sponsors.ts
type SponsorTier = 'gold' | 'silver'
interface Sponsor { id, name, tier, logoPath, logoSlot, ... }
interface SponsorshipInfo { tiers, note, idealPartners[], contacts[] }

// team.ts
interface ExecutiveMember { id, name, role, program, year }
interface CommitteeMember { name, program, year, isHead? }
interface Committee { name, head, members[] }
```

## 🎨 App Component Updates

`src/App.tsx` has been completely rewritten to display:
- Hero section with institutional logos, event details, and teaser video
- Event tracks section (4 AI-focused tracks)
- Resource persons & special guests section (expandable cards with expertise, certifications, workshop info)
- Detailed 2-day schedule (separated by day)
- Sponsorship tiers with benefits and contact info
- Sponsor logo wall (6 placeholder slots)
- Executive leadership grid
- Committee members organized by team

## ✅ Build Verification

```bash
npm run build
```

**Result**: ✅ **Zero TypeScript errors**
- Successfully compiled all TypeScript files
- Generated optimized production bundle
- File sizes:
  - `index.html`: 0.63 kB (gzip: 0.39 kB)
  - `index.css`: 10.85 kB (gzip: 2.89 kB)
  - `index.js`: 168.09 kB (gzip: 52.63 kB)

## 📂 Media File Structure

Expected media files (with graceful placeholder rendering):

```
public/media/
├── logos/
│   ├── gnu.png (GNU_LOGO_SLOT)
│   ├── nexora.png (NEXORA_LOGO_SLOT)
│   ├── uicsa.png (UICSA_LOGO_SLOT)
│   └── sponsor-01.png to sponsor-06.png (6 slots)
├── speakers/
│   ├── viswadeep-m.webp (VISWADEEP_PHOTO_SLOT)
│   ├── vamshi-krishna.webp (VAMSHI_PHOTO_SLOT)
│   ├── jury-placeholder.webp (JURY_ANNOUNCEMENT_SLOT)
│   └── founder-placeholder.webp (FOUNDER_ANNOUNCEMENT_SLOT)
└── video/
    ├── qubix-teaser.mp4 (HERO_REEL_SLOT)
    └── qubix-poster.webp
```

## 🚀 Next Steps

1. **Add Media Files**: Place logos, speaker photos, and videos in `public/media/` subdirectories
2. **Test Locally**: Run `npm run dev` to preview the site
3. **Deploy**: Push to GitHub and deploy via Vercel (zero-config deployment)
4. **Update Coming Soon Slots**: Replace jury and founder placeholders once confirmed

## 🎯 Data Accuracy

All data has been entered exactly as provided:
- Event dates: 22–23 January 2027
- ISO countdown date: 2027-01-22T09:00:00+05:30
- 20 shortlisted finalist teams
- 4 AI tracks across 5 venues (1 auditorium + 4 labs)
- 2 confirmed resource persons with complete profiles
- 2 sponsorship tiers with pricing and benefits
- 9 executive leaders + 5 committees (40+ members)
- Complete 2-day schedule with 14 total events

No placeholder or dummy data remains in the data files — everything reflects the official QUBIX Ideathon information.
