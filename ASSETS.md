# Required Assets Guide

This document lists all media assets needed for the Quiero Bailar Sola website.

## Required Assets

### 1. Hero Video Banner

**Location**: `/public/hero.mp4`

**Requirements**:
- Format: MP4 (H.264 codec recommended for best browser support)
- Resolution: 1920x1080 (Full HD) or higher
- Duration: 10-30 seconds (will loop automatically)
- File size: Keep under 5MB for optimal performance
- Content: High-energy dance footage showcasing the brand
- Style: Bold, dynamic, premium quality

**Poster Image**: `/public/hero-poster.jpg`
- Same aspect ratio as video (16:9 recommended)
- High-quality still frame from the video or a styled image
- Used as fallback if video doesn't autoplay
- Resolution: 1920x1080 or higher
- Format: JPG (optimized)

### 2. Favicon

**Location**: `/public/favicon.svg`
- ✅ Already included (placeholder SVG)
- Replace with your brand logo/favicon
- SVG format recommended for scalability

### 3. Reviews Page Gallery (Optional)

**Location**: `/public/impressions/`

**Files**: `1.jpg`, `2.jpg`, `3.jpg`, etc.

**Requirements**:
- Format: JPG or WebP (WebP preferred for performance)
- Resolution: Minimum 800x800px (square recommended)
- Quantity: 4-12 images for best visual impact
- Content: Dance moments, class photos, community highlights
- File size: Keep under 500KB per image

**Naming Convention**: 
- `impressions/1.jpg`
- `impressions/2.jpg`
- `impressions/3.jpg`
- etc.

## Asset Optimization Tips

1. **Video Optimization**:
   - Use HandBrake or FFmpeg to compress video
   - Target: 2-5MB file size
   - Consider creating a WebM version for better compression (optional)

2. **Image Optimization**:
   - Use tools like ImageOptim, TinyPNG, or Squoosh
   - Convert to WebP for modern browsers
   - Keep originals in a backup folder

3. **Performance**:
   - All assets should be optimized for web
   - Test load times on mobile connections
   - Consider lazy loading for gallery images (can be added later)

## Placeholder Status

Currently, the site uses placeholder references. You'll see:
- Video poster fallback if `hero.mp4` is missing
- Gray placeholder boxes for impressions gallery if images are missing

The site will function without these assets, but they are essential for the full visual experience.

## Next Steps

1. Create or source the hero video and poster image
2. Add favicon (replace existing placeholder)
3. (Optional) Add impressions gallery images
4. Update payment links in `/src/pages/selling.astro`
5. Replace placeholder content with actual copy
6. Test locally with `npm run dev`
7. Deploy to Cloudflare Pages, Netlify, or Vercel
