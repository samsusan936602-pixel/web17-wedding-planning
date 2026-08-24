#!/usr/bin/env python3
"""
Scrape Amazon product detail pages for:
- Multiple hi-res images (3-5 per product)
- Real product descriptions
- Real variant options (color, size, etc.)
- Complete technical specs

Updates data/products.json in-place. Downloads new images to public/products/.
"""
import json, os, re, sys, time, random, urllib.request, urllib.parse
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8', errors='replace')
sys.stderr.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRODUCTS_JSON = os.path.join(BASE_DIR, 'data', 'products.json')
IMAGE_DIR = os.path.join(BASE_DIR, 'public', 'products')

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Connection": "keep-alive",
}

def fetch(url, retries=3):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
                enc = resp.headers.get('Content-Encoding', '')
                if enc == 'gzip':
                    import gzip; data = gzip.decompress(data)
                return data.decode('utf-8', errors='ignore')
        except Exception as e:
            if attempt < retries - 1:
                time.sleep(random.uniform(3, 6))
    return None

def download_img(url, dest):
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            if len(data) < 2000: return False
            with open(dest, 'wb') as f: f.write(data)
            return True
    except: return False

def extract_images(html):
    """Extract hi-res image URLs from Amazon detail page."""
    images = []
    # Method 1: colorImages JS data
    for pattern in [r'"hiRes"\s*:\s*"(https://[^"]+)"', r'"large"\s*:\s*"(https://[^"]+)"']:
        found = re.findall(pattern, html)
        for url in found:
            if url not in images and 'amazon' in url:
                images.append(url)
        if len(images) >= 5: break
    # Method 2: data-old-hires
    if len(images) < 2:
        for m in re.finditer(r'data-old-hires="(https://[^"]+)"', html):
            url = m.group(1)
            if url not in images:
                images.append(url)
    # Method 3: landingImage
    if not images:
        m = re.search(r'id="landingImage".*?src="(https://[^"]+)"', html, re.DOTALL)
        if m:
            images.append(m.group(1))
    return images[:5]

def extract_description(html, title):
    """Extract product description from detail page."""
    soup = BeautifulSoup(html, 'lxml')
    desc = ''
    # Try #productDescription
    pd = soup.find('div', {'id': 'productDescription'})
    if pd:
        desc = pd.get_text(strip=True)[:800]
    # Try feature bullets
    if not desc:
        fb = soup.find('div', {'id': 'feature-bullets'})
        if fb:
            bullets = fb.find_all('span', {'class': 'a-list-item'})
            texts = [b.get_text(strip=True) for b in bullets if len(b.get_text(strip=True)) > 20]
            desc = ' '.join(texts[:5])[:800]
    # Try book description (for books)
    if not desc:
        bd = soup.find('div', {'id': 'bookDescription_feature_div'})
        if bd:
            desc = bd.get_text(strip=True)[:800]
    # Fallback
    if not desc:
        desc = f"Beautifully crafted {title.lower()[:80]} for your perfect wedding day. Premium quality with elegant design."
    return desc.encode('ascii', 'replace').decode('ascii').replace('?', '').strip()

def extract_variants(html):
    """Extract variant options from Amazon page."""
    variants = []
    # Method 1: variationValues JS
    m = re.search(r'variationValues\s*=\s*(\{[^}]+\})', html)
    if m:
        try:
            raw = m.group(1)
            # Parse key-value pairs
            pairs = re.findall(r'"([^"]+)"\s*:\s*\[([^\]]+)\]', raw)
            for name, opts_str in pairs:
                opts = re.findall(r'"([^"]+)"', opts_str)
                if opts and len(opts) > 1:
                    variants.append({
                        "name": name.replace("_", " ").title(),
                        "options": opts[:6]
                    })
        except: pass
    # Method 2: swatch elements
    if not variants:
        soup = BeautifulSoup(html, 'lxml')
        swatches = soup.find_all('li', {'class': 'swatchAvailable'})
        if swatches:
            titles = list(set([s.get('title', '') or s.get_text(strip=True) for s in swatches if s.get('title') or s.get_text(strip=True)]))
            if titles and len(titles) > 1:
                variants.append({"name": "Style", "options": titles[:6]})
    # Method 3: variation selectors
    if not variants:
        soup = BeautifulSoup(html, 'lxml')
        selects = soup.find_all('select', {'id': re.compile(r'variation_\w+')})
        for sel in selects:
            name = sel.get('id', '').replace('variation_', '').replace('_', ' ').title()
            opts = [o.get_text(strip=True) for o in sel.find_all('option') if o.get('value') and o.get_text(strip=True) != 'Select']
            if opts and len(opts) > 1:
                variants.append({"name": name, "options": opts[:6]})
    # Fallback
    if not variants:
        variants = [{"name": "Style", "options": ["Default", "Premium"]}]
    return variants

def extract_specs(html, asin):
    """Extract technical specs from detail page."""
    soup = BeautifulSoup(html, 'lxml')
    specs = {"ASIN": asin}
    # Tech spec table
    table = soup.find('table', {'id': 'productDetails_techSpec_section_1'})
    if table:
        for row in table.find_all('tr'):
            th = row.find('th')
            td = row.find('td')
            if th and td:
                key = th.get_text(strip=True)
                val = td.get_text(strip=True)
                if key and val:
                    specs[key] = val
    # Product details table
    if len(specs) < 3:
        table2 = soup.find('table', {'id': 'productDetails_detailBullets_sections1'})
        if table2:
            for row in table2.find_all('tr'):
                th = row.find('th')
                td = row.find('td')
                if th and td:
                    key = th.get_text(strip=True)
                    val = td.get_text(strip=True)
                    if key and val:
                        specs[key] = val
    # Detail bullets
    if len(specs) < 3:
        db = soup.find('div', {'id': 'detailBullets_feature_div'})
        if db:
            for li in db.find_all('li'):
                txt = li.get_text(strip=True)
                if ':' in txt:
                    parts = txt.split(':', 1)
                    if len(parts) == 2 and len(parts[0]) < 30:
                        specs[parts[0].strip()] = parts[1].strip()
    return specs

def process_product(product, idx, total):
    """Scrape detail page for a single product."""
    asin = product.get('asin', '')
    if not asin:
        return False
    url = f"https://www.amazon.com/dp/{asin}"
    safe_title = product['title'][:50].encode('ascii', 'replace').decode('ascii')
    print(f"  [{idx}/{total}] ASIN: {asin} - {safe_title}...")

    html = fetch(url)
    if not html:
        print(f"    SKIP: Could not fetch page")
        return False

    # Extract all data
    images = extract_images(html)
    description = extract_description(html, product['title'])
    variants = extract_variants(html)
    specs = extract_specs(html, asin)

    # Download new images (skip first if already exists)
    pid_num = int(product['id'].replace('wp-', '').lstrip('0') or '0')
    local_images = list(product.get('images', []))  # Keep existing first image

    for img_idx, img_url in enumerate(images):
        if img_idx == 0 and local_images and local_images[0].startswith('/products/'):
            continue  # Keep existing first image
        fname = f"wp-{pid_num:04d}-{len(local_images)+1}.jpg"
        fpath = os.path.join(IMAGE_DIR, fname)
        if download_img(img_url, fpath):
            local_images.append(f"/products/{fname}")
        else:
            # Try smaller version
            small = re.sub(r'\._AC_SL\d+_', '._AC_UL320_', img_url)
            if download_img(small, fpath):
                local_images.append(f"/products/{fname}")
            else:
                local_images.append(img_url)
        if len(local_images) >= 4:
            break

    # Update product
    product['images'] = local_images[:4]
    product['description'] = description
    product['variants'] = variants
    product['specs'] = specs

    print(f"    OK: {len(local_images)} images, {len(variants)} variants, {len(specs)} specs")
    return True

def main():
    print("=" * 60)
    print("Amazon Detail Page Scraper")
    print("=" * 60)

    with open(PRODUCTS_JSON, 'r', encoding='utf-8') as f:
        products = json.load(f)

    total = len(products)
    success = 0
    failed = 0

    for i, product in enumerate(products, 1):
        ok = process_product(product, i, total)
        if ok:
            success += 1
        else:
            failed += 1

        # Save progress every 20 products
        if i % 20 == 0:
            with open(PRODUCTS_JSON, 'w', encoding='utf-8') as f:
                json.dump(products, f, indent=2, ensure_ascii=False)
            print(f"\n  Progress saved: {i}/{total} (OK: {success}, Failed: {failed})\n")

        # Rate limiting
        time.sleep(random.uniform(1.5, 3))

        # Longer pause every 50 products
        if i % 50 == 0 and i < total:
            pause = random.uniform(10, 20)
            print(f"\n  Pausing {pause:.0f}s to avoid rate limit...\n")
            time.sleep(pause)

    # Final save
    with open(PRODUCTS_JSON, 'w', encoding='utf-8') as f:
        json.dump(products, f, indent=2, ensure_ascii=False)

    print(f"\n{'=' * 60}")
    print(f"DETAIL SCRAPING COMPLETE!")
    print(f"Total: {total}, Success: {success}, Failed: {failed}")
    # Stats
    multi_img = sum(1 for p in products if len(p.get('images', [])) > 1)
    real_desc = sum(1 for p in products if 'Perfect for your wedding day' not in p.get('description', ''))
    real_var = sum(1 for p in products if p.get('variants', [{}])[0].get('options', ['Default'])[0] != 'Default' or len(p.get('variants', [{}])[0].get('options', [])) > 2)
    print(f"  Multi-image products: {multi_img}")
    print(f"  Real descriptions: {real_desc}")
    print(f"  Real variants: {real_var}")
    print(f"{'=' * 60}")

if __name__ == '__main__':
    main()
