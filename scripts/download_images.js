const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, '..', 'public', 'products');
if (!fs.existsSync(imgDir)) fs.mkdirSync(imgDir, { recursive: true });

const products = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'products.json'), 'utf8'));

const cats = [
  { slug: 'wedding-planner-book', kw: 'wedding+book' },
  { slug: 'checklist', kw: 'wedding+checklist' },
  { slug: 'budget-planner', kw: 'wedding+budget' },
  { slug: 'ceremony', kw: 'wedding+ceremony' },
  { slug: 'guest-book', kw: 'wedding+guestbook' },
  { slug: 'welcome-sign', kw: 'wedding+sign' },
  { slug: 'table-numbers', kw: 'wedding+table+number' },
  { slug: 'bridesmaid-gifts', kw: 'bridesmaid+gift' },
  { slug: 'bride-accessories', kw: 'bridal+accessories' },
  { slug: 'reception', kw: 'wedding+reception' },
  { slug: 'decoration', kw: 'wedding+decoration' },
  { slug: 'photo-props', kw: 'wedding+photo+booth' },
];

function download(url, dest) {
  return new Promise((resolve) => {
    const file = fs.createWriteStream(dest);
    const mod = url.startsWith('https') ? https : http;
    const req = mod.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        const newUrl = res.headers.location;
        if (!newUrl || (!newUrl.startsWith('http://') && !newUrl.startsWith('https://'))) {
          resolve(false);
          return;
        }
        download(newUrl, dest).then(resolve);
        return;
      }
      if (res.statusCode !== 200) {
        file.close();
        try { fs.unlinkSync(dest); } catch {}
        resolve(false);
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        const stat = fs.statSync(dest);
        resolve(stat.size > 3000);
      });
    });
    req.on('error', () => {
      file.close();
      try { fs.unlinkSync(dest); } catch {}
      resolve(false);
    });
    req.setTimeout(8000, () => {
      req.destroy();
      file.close();
      try { fs.unlinkSync(dest); } catch {}
      resolve(false);
    });
  });
}

async function downloadOne(product, imgIndex, kw) {
  const fname = `${product.id}-${imgIndex + 1}.jpg`;
  const fpath = path.join(imgDir, fname);
  if (fs.existsSync(fpath) && fs.statSync(fpath).size > 5000) {
    product.images[imgIndex] = '/products/' + fname;
    return true;
  }
  const seed = product.id.replace(/\D/g, '') + '-' + (imgIndex + 1);
  // Use picsum.photos with seed - reliable and always works
  const url = `https://picsum.photos/seed/${seed}/800/800`;
  const ok = await download(url, fpath);
  if (ok) {
    product.images[imgIndex] = '/products/' + fname;
    return true;
  }
  // Fallback: keep remote URL
  product.images[imgIndex] = `https://picsum.photos/seed/${seed}/800/800`;
  return false;
}

async function run() {
  console.log(`Downloading images for ${products.length} products...`);
  let ok = 0, fail = 0;
  // Process in batches of 10
  const batchSize = 10;
  for (let i = 0; i < products.length; i += batchSize) {
    const batch = products.slice(i, i + batchSize);
    const promises = [];
    for (const product of batch) {
      const cat = cats.find(c => c.slug === product.category);
      const kw = cat ? cat.kw : 'wedding';
      for (let j = 0; j < 3; j++) {
        promises.push(
          downloadOne(product, j, kw).then(r => r ? ok++ : fail++)
        );
      }
    }
    await Promise.all(promises);
    if ((i + batchSize) % 60 === 0 || i + batchSize >= products.length) {
      console.log(`Progress: ${Math.min(i + batchSize, products.length)}/${products.length} products, ${ok} images OK, ${fail} failed`);
    }
  }
  // Save updated JSON
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'products.json'), JSON.stringify(products, null, 2));
  console.log(`Done! OK: ${ok}, Failed: ${fail}`);
}

run().catch(e => { console.error(e); process.exit(1); });
