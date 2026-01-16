# Video Setup Instructions

## Where to Place Your Videos

Place your banner videos in the `/public/` folder with these exact names:

### Required Files:

1. **Desktop Banner Video**
   - **File name**: `hero-desktop.mp4`
   - **Location**: `/public/hero-desktop.mp4`
   - **Format**: MP4 (H.264 codec)
   - **Recommended resolution**: 1920x1080 or higher
   - **Duration**: 10-30 seconds (will loop)

2. **Mobile Banner Video**
   - **File name**: `hero-mobile.mp4`
   - **Location**: `/public/hero-mobile.mp4`
   - **Format**: MP4 (H.264 codec)
   - **Recommended resolution**: 1080x1920 (portrait) or 1080x1920
   - **Duration**: 10-30 seconds (will loop)

### Optional Poster Images (Fallbacks):

3. **Desktop Poster Image**
   - **File name**: `hero-desktop-poster.jpg`
   - **Location**: `/public/hero-desktop-poster.jpg`
   - **Format**: JPG
   - **Recommended resolution**: 1920x1080

4. **Mobile Poster Image**
   - **File name**: `hero-mobile-poster.jpg`
   - **Location**: `/public/hero-mobile-poster.jpg`
   - **Format**: JPG
   - **Recommended resolution**: 1080x1920

## Quick Steps:

1. **Copy your desktop video** → Rename it to `hero-desktop.mp4` → Put it in `/public/` folder
2. **Copy your mobile video** → Rename it to `hero-mobile.mp4` → Put it in `/public/` folder
3. (Optional) Add poster images with the names above

## File Structure Should Look Like:

```
/public/
  ├── hero-desktop.mp4          ← Your desktop banner video
  ├── hero-mobile.mp4            ← Your mobile banner video
  ├── hero-desktop-poster.jpg    ← Optional: Desktop poster
  ├── hero-mobile-poster.jpg     ← Optional: Mobile poster
  ├── favicon.svg
  └── impressions/
```

## Notes:

- The site will automatically show the desktop video on larger screens and mobile video on phones/tablets
- If videos don't load, the poster images (or a placeholder) will show instead
- Keep video file sizes under 5MB for best performance
- Videos will autoplay, loop, and be muted (as required by browsers)

## Testing:

After adding your videos:
1. Run `npm run dev`
2. Open `http://localhost:4321`
3. Check both desktop and mobile views
4. Verify videos play automatically and loop
