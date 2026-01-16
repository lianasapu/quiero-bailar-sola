/**
 * Script to crop hero poster image to banner format (16:9 aspect ratio)
 * Prioritizes keeping faces visible, crops from floor/wall areas
 * 
 * Usage: node crop-hero-poster.js <input-image-path>
 * Example: node crop-hero-poster.js ./source-image.jpg
 */

import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Target aspect ratio for banner (16:9)
const TARGET_ASPECT_RATIO = 16 / 9;
const TARGET_WIDTH = 1920;
const TARGET_HEIGHT = 1080;

async function cropToBanner(inputPath, outputPath = './public/hero-poster.jpg') {
  try {
    // Check if input file exists
    if (!existsSync(inputPath)) {
      console.error(`Error: Input file not found: ${inputPath}`);
      process.exit(1);
    }

    console.log(`Reading image: ${inputPath}`);
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log(`Original dimensions: ${metadata.width}x${metadata.height}`);
    console.log(`Original aspect ratio: ${(metadata.width / metadata.height).toFixed(2)}`);
    
    const currentAspectRatio = metadata.width / metadata.height;
    
    let cropOptions = {};
    
    if (currentAspectRatio > TARGET_ASPECT_RATIO) {
      // Image is wider than target - need to crop height (from top/bottom)
      // Keep full width, crop height
      // Prioritize faces: crop more from bottom (floor), less from top (wall)
      const targetHeight = Math.round(metadata.width / TARGET_ASPECT_RATIO);
      const excessHeight = metadata.height - targetHeight;
      // Crop 20% from top (wall/background), 80% from bottom (floor)
      // This keeps faces visible in the upper portion
      const cropFromTop = Math.round(excessHeight * 0.2);
      const cropFromBottom = excessHeight - cropFromTop;
      
      console.log(`Image is wider than target. Cropping height:`);
      console.log(`  - Target height: ${targetHeight}`);
      console.log(`  - Cropping ${cropFromTop}px from top (wall/background area)`);
      console.log(`  - Cropping ${cropFromBottom}px from bottom (floor area) - prioritizing faces`);
      
      cropOptions = {
        left: 0,
        top: cropFromTop,
        width: metadata.width,
        height: targetHeight
      };
    } else {
      // Image is taller than target - need to crop height (from top/bottom)
      // Since image is too tall, we crop vertically, prioritizing faces
      const targetHeight = Math.round(metadata.width / TARGET_ASPECT_RATIO);
      const excessHeight = metadata.height - targetHeight;
      // Crop 20% from top (wall/background), 80% from bottom (floor)
      const cropFromTop = Math.round(excessHeight * 0.2);
      
      console.log(`Image is taller than target. Cropping height:`);
      console.log(`  - Target height: ${targetHeight}`);
      console.log(`  - Cropping ${cropFromTop}px from top (wall/background area)`);
      console.log(`  - Cropping ${excessHeight - cropFromTop}px from bottom (floor area) - prioritizing faces`);
      
      cropOptions = {
        left: 0,
        top: cropFromTop,
        width: metadata.width,
        height: targetHeight
      };
    }
    
    // Perform the crop
    console.log(`\nCropping image...`);
    await image
      .extract(cropOptions)
      .resize(TARGET_WIDTH, TARGET_HEIGHT, {
        fit: 'cover',
        position: 'center'
      })
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(outputPath);
    
    console.log(`\n✅ Success! Banner image created: ${outputPath}`);
    console.log(`   Final dimensions: ${TARGET_WIDTH}x${TARGET_HEIGHT}`);
    console.log(`   Aspect ratio: ${(TARGET_WIDTH / TARGET_HEIGHT).toFixed(2)}`);
    
  } catch (error) {
    console.error('Error processing image:', error.message);
    process.exit(1);
  }
}

// Get input path from command line arguments
const inputPath = process.argv[2];

if (!inputPath) {
  console.error('Usage: node crop-hero-poster.js <input-image-path>');
  console.error('Example: node crop-hero-poster.js ./my-image.jpg');
  process.exit(1);
}

cropToBanner(inputPath);
