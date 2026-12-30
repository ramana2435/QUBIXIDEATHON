# Media Assets

This directory contains all media assets for the QUBIX Ideathon website.

## Directory Structure

- `logos/` — Sponsor and partner logos
- `speakers/` — Speaker portraits
- `video/` — Teaser videos and event reels

## Placeholder System

The website gracefully handles missing media files by rendering labeled placeholder frames. When you add an image or video, the placeholder automatically disappears.

### Expected Files

#### Logos
- `gnu-logo.png` → Renders as `GNU_LOGO_SLOT` placeholder if missing
- `nexora-logo.png` → Renders as `NEXORA_LOGO_SLOT` placeholder if missing
- `uicsa-logo.png` → Renders as `UICSA_LOGO_SLOT` placeholder if missing

#### Speakers
- `sarah-chen.jpg` → Renders as `SPEAKER_SPEAKER-1_SLOT` placeholder if missing
- `james-kumar.jpg` → Renders as `SPEAKER_SPEAKER-2_SLOT` placeholder if missing

#### Video
- `hero-reel.mp4` → Renders as `HERO_REEL_SLOT` placeholder if missing

## Image Guidelines

- **Format**: Use WebP or AVIF with JPEG/PNG fallbacks for best performance
- **Compression**: Compress all images before adding them here
- **Dimensions**: 
  - Logos: 800×450px (16:9 aspect ratio)
  - Speaker portraits: 800×800px (1:1 aspect ratio)
  - Hero reel: 1920×823px (21:9 aspect ratio)
- **Naming**: Use lowercase with hyphens (e.g., `sarah-chen.jpg`)

## Video Guidelines

- **Format**: MP4 (H.264)
- **Duration**: Keep hero reels under 30 seconds
- **Compression**: Balance quality and file size (aim for <5MB)
- **Autoplay**: Hero videos autoplay muted by default

## Adding New Media

1. Place your file in the appropriate subdirectory
2. Update the corresponding data file in `src/data/`
   - Sponsors: `src/data/sponsors.ts`
   - Speakers: `src/data/speakers.ts`
3. The placeholder will automatically be replaced with your media
