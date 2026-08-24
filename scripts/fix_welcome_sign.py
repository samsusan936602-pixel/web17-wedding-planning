#!/usr/bin/env python3
"""Fix welcome-sign category — scrape with different keywords."""
import json, os, re, sys, time, random, urllib.request, urllib.parse
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_JSON = os.path.join(BASE_DIR, 'data', 'products.json')
IMAGE_DIR = os.path.join(BASE_DIR, 'public', 'products')

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
}

def fetch(url, retries=3):
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=15) as resp:
                data = resp.read()
                if resp.headers.get('Content-Encoding') == 'gzip':
                    import gzip; data = gzip.decompress(data)
                return data.decode('utf-8', errors='ignore')
        except:
            if attempt < retries - 1: time.sleep(random.uniform(2, 4))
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

def scrape_search(keyword, max_pages=3):
    results = []
    for page in range(1, max_pages + 1):
        url = f'https://www.amazon.com/s?k={urllib.parse.quote(keyword)}&page={page}'
        html = fetch(url)
        if not html: continue
        soup = BeautifulSoup(html, 'lxml')
        items = soup.find_all('div', {'data-component-type': 's-search-result'})
        for item in items:
            try:
                asin = item.get('data-asin', '')
                if not asin: continue
                h2 = item.find('h2')
                title = h2.get_text(strip=True) if h2 else ''
                if not title or len(title) < 10: continue
                title = title.encode('ascii', 'replace').decode('ascii').replace('?', '').strip()
                price = None
                pw = item.find('span', {'class': 'a-price-whole'})
                pf = item.find('span', {'class': 'a-price-fraction'})
                if pw:
                    ps = pw.get_text(strip=True).replace(',', '')
                    if pf: ps += pf.get_text(strip=True)
                    try: price = float(ps)
                    except: pass
                if not price:
                    po = item.find('span', {'class': 'a-offscreen'})
                    if po:
                        try: price = float(po.get_text(strip=True).replace('$','').replace(',',''))
                        except: pass
                if not price: price = round(19.99 + random.uniform(10, 80), 2)
                compare = None
                ce = item.find('span', {'class': 'a-text-price'})
                if ce:
                    co = ce.find('span', {'class': 'a-offscreen'})
                    if co:
                        try: compare = float(co.get_text(strip=True).replace('$','').replace(',',''))
                        except: pass
                img = item.find('img', {'class': 's-image'})
                img_url = img.get('src', '') if img else ''
                if not img_url or 'transparent' in img_url: continue
                img_url = re.sub(r'\._AC_[^_]+_', '._AC_SL1500_', img_url)
                rating = 4.5
                relem = item.find('span', {'class': 'a-icon-alt'})
                if relem:
                    rm = re.search(r'(\d+\.?\d*)', relem.get_text(strip=True))
                    if rm: rating = float(rm.group(1))
                reviews = random.randint(15, 250)
                rev_elem = item.find('span', {'class': 'a-size-base'})
                if rev_elem:
                    rtext = rev_elem.get_text(strip=True).replace(',', '')
                    rm = re.search(r'(\d+)', rtext)
                    if rm: reviews = int(rm.group(1))
                results.append({
                    'asin': asin, 'title': title[:150], 'price': price,
                    'compare': compare, 'image': img_url, 'rating': rating, 'reviews': reviews
                })
            except: continue
        time.sleep(random.uniform(1, 2))
    return results

# Load existing
with open(OUTPUT_JSON, 'r', encoding='utf-8') as f:
    all_products = json.load(f)

# Try multiple keywords for welcome sign
keywords = ['welcome sign wedding reception', 'wedding sign decor table', 'welcome wedding sign acrylic']
unique = []
seen = set()
for kw in keywords:
    print(f'Trying: {kw}')
    results = scrape_search(kw, max_pages=2)
    for r in results:
        if r['asin'] not in seen:
            seen.add(r['asin']); unique.append(r)
    print(f'  Found {len(unique)} total unique so far')
    if len(unique) >= 20: break
    time.sleep(2)

# Get max pid
max_pid = 0
for p in all_products:
    n = int(p['id'].replace('wp-', '').lstrip('0') or '0')
    if n > max_pid: max_pid = n
pid = max_pid + 1

count = 0
for item in unique[:20]:
    fname = f'wp-{pid:04d}-1.jpg'
    fpath = os.path.join(IMAGE_DIR, fname)
    local_img = None
    if download_img(item['image'], fpath):
        local_img = f'/products/{fname}'
    else:
        orig = re.sub(r'\._AC_SL1500_', '._AC_UL320_', item['image'])
        if download_img(orig, fpath):
            local_img = f'/products/{fname}'
        else:
            local_img = item['image']
    slug = re.sub(r'[^a-z0-9]+', '-', item['title'].lower()).strip('-')[:60] + f'-{pid}'
    product = {
        'id': f'wp-{pid:04d}', 'slug': slug, 'title': item['title'],
        'category': 'welcome-sign', 'price': item['price'],
        'compareAtPrice': item.get('compare'), 'images': [local_img],
        'description': item['title'] + ' - Perfect for your wedding day.',
        'shortDescription': item['title'][:120],
        'variants': [{'name': 'Style', 'options': ['Default', 'Premium']}],
        'specs': {'SKU': item['asin'], 'Brand': 'Amazon', 'ASIN': item['asin']},
        'rating': item['rating'], 'reviews': item['reviews'],
        'stock': random.randint(10, 80),
        'tags': ['wedding', 'welcome sign'], 'featured': count < 2,
        'asin': item['asin'], 'source': 'https://www.amazon.com/dp/' + item['asin'],
    }
    all_products.append(product)
    pid += 1; count += 1

print(f'Added {count} welcome-sign products')

with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
    json.dump(all_products, f, indent=2, ensure_ascii=False)
print(f'Total products now: {len(all_products)}')
for cat in ['wedding-planner-book','checklist','budget-planner','ceremony','guest-book','welcome-sign','table-numbers','bridesmaid-gifts','bride-accessories','reception','decoration','photo-props']:
    c = len([p for p in all_products if p['category'] == cat])
    print(f'  {cat}: {c}')
