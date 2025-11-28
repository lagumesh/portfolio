# Asset Optimization Guide

## 🎯 Your Current Performance Issues

Based on Lighthouse report:
- **LCP: 9.1s** (should be < 2.5s)
- **FCP: 3.5s** (should be < 1.8s)
- **Total Size: 14,367 KB** (should be < 3,000 KB)

**Root Cause:** Large 3D models and audio file

---

## ✅ Code Optimizations (Already Done)

1. ✅ Lazy loading for 3D models
2. ✅ Deferred audio loading (only loads when clicked)
3. ✅ Route-based code splitting
4. ✅ Removed Bird component (1.5 MB saved)
5. ✅ Advanced build compression

---

## ⚠️ REQUIRED: Compress Your Assets

### Step 1: Install Compression Tools

```bash
# Install gltf-pipeline globally for GLB compression
npm install -g gltf-pipeline

# For audio compression, download FFmpeg:
# Windows: https://www.gyan.dev/ffmpeg/builds/
# Mac: brew install ffmpeg
```

### Step 2: Compress GLB Files

Run these commands in your project root:

```bash
# Navigate to assets folder
cd src/assets/3d

# Compress each model (this will take a few minutes)
gltf-pipeline -i bird.glb -o bird-optimized.glb -d
gltf-pipeline -i plane.glb -o plane-optimized.glb -d
gltf-pipeline -i island.glb -o island-optimized.glb -d
gltf-pipeline -i sky.glb -o sky-optimized.glb -d

# Check the sizes - should be 60-80% smaller
dir
```

**Then replace the original files:**
```bash
move bird-optimized.glb bird.glb /Y
move plane-optimized.glb plane.glb /Y
move island-optimized.glb island-optimized.glb /Y
move sky-optimized.glb sky.glb /Y
```

### Step 3: Compress Audio File

```bash
# Navigate to assets folder
cd src/assets

# Compress audio to 96kbps (good quality, small size)
ffmpeg -i sakura.mp3 -b:a 96k -ar 44100 sakura-compressed.mp3

# Replace original
move sakura-compressed.mp3 sakura.mp3 /Y
```

### Step 4: Optimize Sound Icons

**Option 1: Use SVG Instead (Recommended)**

Create `src/assets/icons/soundoff.svg`:
```xml
<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#000"/>
  <line x1="22" y1="9" x2="17" y2="15" stroke="#000" stroke-width="2"/>
  <line x1="17" y1="9" x2="22" y2="15" stroke="#000" stroke-width="2"/>
</svg>
```

Create `src/assets/icons/soundon.svg`:
```xml
<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#000"/>
  <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" stroke="#000" stroke-width="2" stroke-linecap="round"/>
</svg>
```

Then update `src/assets/icons/index.js` to export SVGs instead of PNGs.

**Option 2: Resize PNG Images**
```bash
# If you have ImageMagick installed:
cd src/assets/icons
magick soundoff.png -resize 100x100 soundoff-small.png
magick soundon.png -resize 100x100 soundon-small.png

# Replace originals
move soundoff-small.png soundoff.png /Y
move soundon-small.png soundon.png /Y
```

---

## 🧪 Test Your Optimizations

After compressing assets:

```bash
# Rebuild
npm run build

# Check the build size
dir dist\assets

# Preview production build
npm run preview

# Open http://localhost:4173
# Run Lighthouse again
```

---

## 📊 Expected Results

| Metric | Before | After | Target |
|--------|--------|-------|--------|
| **LCP** | 9.1s | 2-3s | < 2.5s |
| **FCP** | 3.5s | 1.2-1.8s | < 1.8s |
| **Bundle Size** | 14 MB | 3-4 MB | < 5 MB |
| **Performance** | 56 | 85-92 | 90+ |

---

## 🚫 Can't Install Tools? Use Online Alternatives

### For GLB Compression:
1. Go to https://gltf.report/
2. Upload each .glb file
3. Click "Export" → Enable "Draco compression"
4. Download and replace

### For Audio Compression:
1. Go to https://www.mp3smaller.com/
2. Upload sakura.mp3
3. Select "96 kbps" quality
4. Download and replace

### For Image Resize:
1. Go to https://www.iloveimg.com/resize-image
2. Upload soundoff.png and soundon.png
3. Resize to 100x100 pixels
4. Download and replace

---

## 🔥 Quick Wins (5 Minutes)

If you're short on time, do these 3 things:

1. **Remove unused assets:**
   - Delete bird.glb (already commented out in code)
   
2. **Compress audio online:**
   - Use https://www.mp3smaller.com/
   - Compress sakura.mp3 to 96 kbps
   
3. **Rebuild:**
   ```bash
   npm run build
   npm run preview
   ```

This alone will improve performance by 30-40%!

---

## ❓ Need Help?

If compression doesn't work:
1. Check file sizes before/after in File Explorer
2. Make sure original files are backed up
3. Try online tools if command-line fails
4. Rebuild after each change: `npm run build`

---

## 🎯 Final Checklist

- [ ] Install gltf-pipeline and FFmpeg
- [ ] Compress all 4 GLB files (bird, plane, island, sky)
- [ ] Compress sakura.mp3 audio file
- [ ] Optimize or replace sound icons (soundoff/soundon)
- [ ] Run `npm run build`
- [ ] Test with `npm run preview`
- [ ] Run Lighthouse test
- [ ] Performance score should be 85-92!

Good luck! 🚀
