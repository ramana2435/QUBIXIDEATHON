# Video Directory

## Required Video Files

Place the following video files here for the animated background:

### 1. Background Video
**Filename:** `founder-journey-bg.mp4`
**Purpose:** Looping background video showing the founder/entrepreneur journey
**Specifications:**
- Format: MP4 (H.264 codec recommended)
- Resolution: 1920x1080 (Full HD) or higher
- Duration: 10-30 seconds (loops seamlessly)
- File size: Keep under 5 MB for fast loading
- Compression: Medium quality (balance between size and visual quality)

### 2. Poster Image
**Filename:** `founder-journey-poster.webp`
**Purpose:** Static fallback image shown before video loads
**Specifications:**
- Format: WebP (or JPG/PNG)
- Resolution: 1920x1080 matching video
- File size: Keep under 200 KB

## Current Status

The video background component is configured and will:
- ✅ Autoplay and loop the background video
- ✅ Show at 35% opacity to not interfere with text
- ✅ Apply a cosmic dark vignette overlay for readability
- ✅ Respect `prefers-reduced-motion` accessibility setting
- ✅ Gracefully fall back to dark gradient if video is missing

## How Video Works

1. **When video exists:** Plays subtly in the background at low opacity
2. **When video is missing:** Shows clean dark cosmic gradient fallback
3. **Motion sensitivity:** Automatically pauses for users who prefer reduced motion
4. **Text protection:** Heavy overlay ensures all text remains readable

## Finding/Creating the Video

**Option 1: Use stock footage**
- Search for: "entrepreneur journey", "startup growth", "business success montage"
- Sites: Pexels, Pixabay, Unsplash (free), or Adobe Stock (paid)

**Option 2: Create custom video**
- Use video editing software (Adobe Premiere, DaVinci Resolve, iMovie)
- Combine clips showing: ideation → collaboration → mentorship → success
- Export as MP4 with H.264 codec, 1080p, 30fps

**Option 3: Animated graphics**
- Use motion graphics tools (After Effects, Canva Pro)
- Create animated timeline or journey visualization
- Keep it abstract and subtle (will be shown at low opacity)

## Video Content Suggestions

Good themes for the background video:
- ✅ People collaborating at laptops
- ✅ Innovation lab or workshop scenes
- ✅ Abstract tech/circuit animations
- ✅ Timelapse of city/campus
- ✅ Code on screens, presentations
- ✅ Growth charts, data visualizations

Avoid:
- ❌ Faces in close-up (too distracting)
- ❌ Text overlays (will conflict with website text)
- ❌ Bright, high-contrast scenes (will reduce text readability)
- ❌ Sudden cuts or jarring transitions (keep it smooth)

## Optimization Tips

Compress your video before uploading:
```bash
# Using FFmpeg (if installed)
ffmpeg -i input.mp4 -vcodec h264 -crf 28 -preset slow -vf scale=1920:1080 founder-journey-bg.mp4
```

Or use online tools:
- HandBrake (desktop app)
- CloudConvert (web-based)
- Clideo Video Compressor (web-based)

## Testing

After adding the video files:
1. Restart dev server: `npm run dev`
2. Open: http://localhost:5173
3. Check that video plays subtly in background
4. Verify text is still clearly readable
5. Test on mobile devices (should work with `playsInline` attribute)

---

**Current fallback:** Clean cosmic dark gradient (no video required to run the site)
