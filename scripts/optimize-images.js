/**
 * Image Optimization & WebP Generation Script for MA Garments
 * - Generates .webp versions for all factory and product images
 * - Compresses oversized JPG/PNG root social/brand assets without altering filenames or paths
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
sharp.cache(false);

const IMAGES_DIR = path.resolve(process.cwd(), 'images');

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

async function run() {
  const files = walk(IMAGES_DIR);
  let webpCreated = 0;
  let webpBytes = 0;
  let origRasterBytes = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;

    const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
    const origSize = fs.statSync(file).size;
    origRasterBytes += origSize;

    // Optimize og-image.jpg and factory JPGs in-place (preserving dimensions)
    if (rel === 'images/og-image.jpg' || rel.startsWith('images/factory/')) {
      const buf = await sharp(file).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
      if (buf.length < origSize) {
        fs.writeFileSync(file, buf);
        console.log(`Compressed ${rel}: ${Math.round(origSize / 1024)}KB -> ${Math.round(buf.length / 1024)}KB`);
      }
    } else if (rel === 'images/logo.png') {
      const buf = await sharp(file).png({ compressionLevel: 9, palette: true, quality: 88 }).toBuffer();
      if (buf.length < origSize) {
        fs.writeFileSync(file, buf);
        console.log(`Compressed ${rel}: ${Math.round(origSize / 1024)}KB -> ${Math.round(buf.length / 1024)}KB`);
      }
    }

    // Create .webp derivative alongside every raster asset
    const webpPath = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const webpQuality = rel.startsWith('images/products/') ? 82 : 84;
    const webpBuf = await sharp(file).webp({ quality: webpQuality, effort: 5 }).toBuffer();
    fs.writeFileSync(webpPath, webpBuf);
    webpCreated++;
    webpBytes += webpBuf.length;
  }

  console.log(`\nDone! Generated ${webpCreated} WebP files.`);
  console.log(`Total original raster scanned: ${(origRasterBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Total WebP footprint: ${(webpBytes / (1024 * 1024)).toFixed(2)} MB`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
