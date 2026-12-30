# Video Not Showing on Vercel - Fix Guide

## Issue

The video files exist locally but the fallback card shows on the deployed Vercel site because the video files (13.8 MB total) may be:
1. Too large for Git/GitHub (GitHub has 100MB file limit, but recommends <50MB)
2. Not properly pushed to the remote repository
3. Being blocked by Vercel's deployment

## ✅ Solution Options

### Option 1: Use Git LFS (Recommended for Large Files)

**Step 1 - Install Git LFS:**
```bash
# Download from: https://git-lfs.com/
# Or install via package manager:
# Windows: Use the installer from git-lfs.com
```

**Step 2 - Setup Git LFS in your repo:**
```bash
cd "c:\Users\maddili ramana\Desktop\QUBIX Ideathon website"

# Initialize Git LFS
git lfs install

# Track MP4 files
git lfs track "*.mp4"

# Add .gitattributes
git add .gitattributes

# Remove old files from Git history (they're already committed)
git rm --cached public/media/video/*.mp4

# Re-add them with LFS
git add public/media/video/*.mp4

# Commit
git commit -m "Track video files with Git LFS"

# Push
git push origin main
```

---

### Option 2: Host Videos on CDN (Best Performance)

Host your videos on a free CDN service and reference them by URL:

**Free CDN Options:**
1. **Cloudinary** (free tier: 25 GB storage, 25 GB bandwidth/month)
2. **Bunny CDN** (pay-as-you-go, very cheap)
3. **GitHub Releases** (up to 2GB per file)
4. **Vercel Blob Storage** (built-in, paid)

**Using Cloudinary (Easiest):**

1. Sign up: https://cloudinary.com/users/register/free
2. Upload your videos
3. Get the URLs
4. Update `src/data/event.ts`:

```typescript
export const event: EventInfo = {
  // ... other fields
  heroMedia: {
    teaserVideo: {
      path: 'https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/v1234567890/qubix-teaser.mp4',
      slot: 'HERO_REEL_SLOT',
    },
    posterImage: 'https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1234567890/qubix-poster.webp',
  },
};
```

5. Remove local video files from public folder
6. Commit and push

**Benefits:**
- ✅ Faster loading (CDN optimization)
- ✅ No git repository bloat
- ✅ Better video streaming
- ✅ Automatic format conversion
- ✅ No deployment size limits

---

### Option 3: Compress Videos (Quick Fix)

Reduce video file sizes to under 5MB each:

**Using FFmpeg (free):**

```bash
# Install FFmpeg: https://ffmpeg.org/download.html

# Compress qubix-teaser.mp4 (target: ~4MB)
ffmpeg -i public/media/video/qubix-teaser.mp4 \
  -vcodec h264 -crf 28 -preset slow \
  -vf scale=1280:720 \
  public/media/video/qubix-teaser-compressed.mp4

# Compress founder-journey-bg.mp4 (target: ~3MB)
ffmpeg -i public/media/video/founder-journey-bg.mp4 \
  -vcodec h264 -crf 30 -preset slow \
  -vf scale=1280:720 \
  public/media/video/founder-journey-bg-compressed.mp4
```

**Using Online Tools:**
- https://www.freeconvert.com/video-compressor
- https://www.media.io/video-compressor.html
- https://clideo.com/compress-video

**Then:**
1. Replace original files with compressed versions
2. Commit and push to git

---

### Option 4: Check GitHub Push Status

The files might not have actually pushed to GitHub:

```bash
cd "c:\Users\maddili ramana\Desktop\QUBIX Ideathon website"

# Check remote status
git remote -v

# Check if there were push errors
git push origin main --verbose

# If push fails due to file size:
# "remote: error: File ... is 123.45 MB; this exceeds GitHub's file size limit of 100.00 MB"
# Use Option 1 (Git LFS) or Option 2 (CDN)
```

---

## 🎯 Recommended Solution: CDN (Option 2)

For production websites, **hosting videos on a CDN is best practice**:

### Why CDN is Best:
1. ✅ **Faster loading** - Videos served from nearest edge location
2. ✅ **Lower costs** - Vercel bandwidth is expensive, CDN is cheap/free
3. ✅ **Better streaming** - Adaptive bitrate, HLS support
4. ✅ **No repo bloat** - Keep your git repository clean
5. ✅ **Easy updates** - Change videos without redeploying

### Quick Cloudinary Setup (5 minutes):

1. **Sign up:** https://cloudinary.com/users/register/free
2. **Upload videos:**
   - Go to Media Library
   - Click "Upload"
   - Upload both MP4 files
3. **Get URLs:**
   - Click on uploaded video
   - Copy "Secure URL"
4. **Update code:**
   ```typescript
   // src/data/event.ts
   heroMedia: {
     teaserVideo: {
       path: 'YOUR_CLOUDINARY_URL_HERE',
       slot: 'HERO_REEL_SLOT',
     },
     posterImage: '/media/video/qubix-poster.webp', // Keep poster local (small file)
   },
   ```
5. **Remove local videos from public folder** (optional)
6. **Commit and deploy**

---

## Verifying the Fix

After implementing any solution:

1. **Push to GitHub:**
   ```bash
   git push origin main
   ```

2. **Wait for Vercel deployment** (~1-2 minutes)

3. **Test on mobile:**
   - Open your Vercel URL on mobile
   - Video should autoplay and loop
   - No fallback card should show

4. **Check browser console:**
   - Right-click → Inspect → Console
   - Should see no video loading errors

---

## Current Status

**Local files:**
- ✅ `qubix-teaser.mp4` (7.3 MB) - exists
- ✅ `founder-journey-bg.mp4` (6.5 MB) - exists
- ✅ Total: 13.8 MB

**Git status:**
- ✅ Files are tracked by git
- ❓ May not have pushed successfully to GitHub
- ❓ Or GitHub/Vercel is rejecting large files

**Next step:** Choose one of the 4 options above and implement it!

---

**My Recommendation:** Use **Option 2 (Cloudinary CDN)** - it's free, fast, and professional! 🚀
