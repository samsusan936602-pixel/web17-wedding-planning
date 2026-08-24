const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');

async function convertDir(dir, label) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg') && !f.includes('-blur'));
  let ok = 0, skip = 0;
  for (const file of files) {
    const src = path.join(dir, file);
    const dest = path.join(dir, file.replace('.jpg', '.webp'));
    if (fs.existsSync(dest)) { skip++; continue; }
    try {
      await sharp(src).webp({ quality: 80 }).toFile(dest);
      ok++;
    } catch (e) {
      console.error('FAIL: ' + file + ' — ' + e.message);
    }
  }
  console.log(`${label}: ${ok} converted, ${skip} skipped`);
  return ok;
}

async function genBlur(dir, label) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg') && !f.includes('-blur'));
  let ok = 0;
  for (const file of files) {
    const src = path.join(dir, file);
    const dest = path.join(dir, file.replace('.jpg', '-blur.jpg'));
    if (fs.existsSync(dest)) { continue; }
    try {
      await sharp(src).resize(20).jpeg({ quality: 30 }).toFile(dest);
      ok++;
    } catch (e) {
      // skip
    }
  }
  console.log(`${label} blur: ${ok} generated`);
}

(async () => {
  console.log('Converting images to WebP...\n');
  const productsDir = path.join(BASE, 'public', 'products');
  const imagesDir = path.join(BASE, 'public', 'images');

  await convertDir(productsDir, 'products');
  await convertDir(imagesDir, 'images');
  await genBlur(productsDir, 'products');
  await genBlur(imagesDir, 'images');

  // Stats
  const productJpgs = fs.readdirSync(productsDir).filter(f => f.endsWith('.jpg') && !f.includes('-blur'));
  const productWebps = fs.readdirSync(productsDir).filter(f => f.endsWith('.webp'));
  let jpgSize = 0, webpSize = 0;
  for (const f of productJpgs) jpgSize += fs.statSync(path.join(productsDir, f)).size;
  for (const f of productWebps) webpSize += fs.statSync(path.join(productsDir, f)).size;
  console.log(`\nProducts: ${productJpgs.length} JPGs (${(jpgSize/1048576).toFixed(1)}MB) → ${productWebps.length} WebPs (${(webpSize/1048576).toFixed(1)}MB)`);
  console.log(`Savings: ${((1 - webpSize/jpgSize) * 100).toFixed(0)}%`);
  console.log('\nDone!');
})();
