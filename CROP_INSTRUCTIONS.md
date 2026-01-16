# Hero Poster Image Cropping Instructions

## Overview
This script crops your hero poster image to a banner format (16:9 aspect ratio, 1920x1080px) suitable for use as a video poster and fallback banner image.

## Features
- ✅ Crops to 16:9 banner format (1920x1080px)
- ✅ Prioritizes keeping faces visible
- ✅ Crops from floor (bottom) and wall/background (top) areas
- ✅ If more cropping is needed, cuts from bottom, not from faces
- ✅ Optimizes output as high-quality JPEG

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Place your source image** in the project directory (or note its path)

## Usage

Run the cropping script with your source image:

```bash
node crop-hero-poster.js <path-to-your-image>
```

### Examples:

```bash
# If your image is in the project root
node crop-hero-poster.js ./my-image.jpg

# If your image is in a different location
node crop-hero-poster.js "C:\Users\liana\Pictures\dance-group.jpg"

# If your image is in the public folder
node crop-hero-poster.js ./public/source-image.jpg
```

## Output

The script will create `./public/hero-poster.jpg` with:
- Dimensions: 1920x1080px
- Format: JPEG (optimized, 90% quality)
- Aspect ratio: 16:9 (banner format)

## How It Works

The script intelligently crops your image:

1. **If image is wider than 16:9:** Crops height, keeping full width
   - Crops 20% from top (wall/background)
   - Crops 80% from bottom (floor)
   - This keeps faces visible in the upper portion

2. **If image is taller than 16:9:** Crops height to match width
   - Crops 20% from top (wall/background)  
   - Crops 80% from bottom (floor)
   - Prioritizes keeping faces visible

3. **Resizes** the cropped image to exactly 1920x1080px

## Notes

- The script preserves the original image - it doesn't modify it
- The output is saved as `hero-poster.jpg` in the `public/` folder
- The website code has been updated to use `hero-poster.jpg` instead of `hero-poster.svg`
- You can delete `hero-poster.svg` after creating the JPG version

## Troubleshooting

**Error: "Input file not found"**
- Check that the path to your image is correct
- Use quotes around paths with spaces
- Use forward slashes or escaped backslashes in Windows paths

**Error: "sharp module not found"**
- Run `npm install` to install dependencies

**Image doesn't look right**
- The script prioritizes faces, but you can manually adjust the cropping percentages in `crop-hero-poster.js` if needed
- Look for the `0.2` value (20% from top) and `0.8` value (80% from bottom) to adjust
