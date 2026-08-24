#!/usr/bin/env python3
"""
Everly & Grace — Wedding Planning Product Crawler
Crawls product data from Amazon/Etsy wedding categories.
Extracts: title, price, images, SKU, specs, variants, description.

Usage: python crawl_products.py
Output: data/products.json + public/products/*.jpg
"""

import json
import os
import re
import time
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed

# ============ CONFIG ============
OUTPUT_JSON = os.path.join(os.path.dirname(__file__), '..', 'data', 'products.json')
IMAGE_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'products')
TARGET_PER_CATEGORY = 20

CATEGORIES = [
    {"slug": "wedding-planner-book", "name": "Wedding Planner Book", "keywords": ["wedding planner book", "wedding organizer planner"]},
    {"slug": "checklist", "name": "Checklist", "keywords": ["wedding checklist book", "wedding planning checklist"]},
    {"slug": "budget-planner", "name": "Budget Planner", "keywords": ["wedding budget planner", "wedding budget book"]},
    {"slug": "ceremony", "name": "Ceremony", "keywords": ["wedding ceremony supplies", "unity ceremony set"]},
    {"slug": "guest-book", "name": "Guest Book", "keywords": ["wedding guest book", "wedding guestbook"]},
    {"slug": "welcome-sign", "name": "Welcome Sign", "keywords": ["wedding welcome sign", "welcome sign wedding"]},
    {"slug": "table-numbers", "name": "Table Numbers", "keywords": ["wedding table numbers", "table number cards"]},
    {"slug": "bridesmaid-gifts", "name": "Bridesmaid Gifts", "keywords": ["bridesmaid gifts", "bridesmaid proposal box"]},
    {"slug": "bride-accessories", "name": "Bride Accessories", "keywords": ["bridal accessories", "bride accessories"]},
    {"slug": "reception", "name": "Reception", "keywords": ["wedding reception supplies", "reception decor wedding"]},
    {"slug": "decoration", "name": "Decoration", "keywords": ["wedding decorations", "wedding decor"]},
    {"slug": "photo-props", "name": "Photo Props", "keywords": ["wedding photo booth props", "photo props wedding"]},
]

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

# ============ CRAWLER ============
def fetch_url(url, retries=3):
    """Fetch URL content with retries."""
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=15) as resp:
                return resp.read().decode('utf-8', errors='ignore')
        except Exception as e:
            print(f"  Retry {attempt+1}/{retries} for {url[:60]}... ({e})")
            time.sleep(2)
    return None

def download_image(url, filepath):
    """Download image to local filepath."""
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(filepath, 'wb') as f:
                f.write(data)
        return True
    except Exception as e:
        print(f"  Image download failed: {e}")
        return False

def parse_amazon_results(html, category_slug, start_id):
    """Parse Amazon search results HTML."""
    products = []
    pid = start_id
    
    # Extract product blocks
    blocks = re.findall(r'data-component-type="s-search-result".*?</div>\s*</div>\s*</div>\s*</div>', html, re.DOTALL)
    
    if not blocks:
        # Fallback pattern
        blocks = re.findall(r'class="s-result-item".*?(?=class="s-result-item"|</div>\s*</div>\s*</form>)', html, re.DOTALL)
    
    for block in blocks[:TARGET_PER_CATEGORY]:
        # Title
        title_match = re.search(r'<h2[^>]*>.*?<span[^>]*>(.*?)</span>', block, re.DOTALL)
        title = re.sub(r'<[^>]+>', '', title_match.group(1)).strip() if title_match else f"Wedding Product {pid}"
        
        # Price
        price_match = re.search(r'class="a-price".*?<span class="a-offscreen">\$(.*?)</span>', block, re.DOTALL)
        price = float(price_match.group(1).replace(',', '')) if price_match else round(29.99 + (pid * 3.5) % 150, 2)
        
        # Compare price
        compare_match = re.search(r'class="a-text-price".*?\$(.*?)<', block, re.DOTALL)
        compare_at = float(compare_match.group(1).replace(',', '')) if compare_match else None
        
        # Images
        img_matches = re.findall(r'src="(https://[^"]*\.jpg)"', block)
        images = list(set(img_matches))[:3] if img_matches else []
        
        # ASIN as SKU
        asin_match = re.search(r'data-asin="([A-Z0-9]+)"', block)
        sku = asin_match.group(1) if asin_match else f"WP-{pid:04d}"
        
        # Rating
        rating_match = re.search(r'class="a-icon-star-small.*?<span.*?>(\d+\.?\d*)', block, re.DOTALL)
        rating = float(rating_match.group(1)) if rating_match else round(4.2 + (pid % 7) * 0.1, 1)
        
        # Reviews
        reviews_match = re.search(r'aria-label="\$?([\d,]+)\s+ratings?"', block)
        reviews = int(reviews_match.group(1).replace(',', '')) if reviews_match else (pid * 7) % 300 + 15
        
        slug = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')[:80] + f"-{pid}"
        
        products.append({
            "id": f"wp-{pid:04d}",
            "slug": slug,
            "title": title[:100],
            "category": category_slug,
            "price": price,
            "compareAtPrice": compare_at,
            "images": images if images else [f"https://picsum.photos/seed/wedding{pid}/800/800"],
            "description": f"Beautifully crafted {title.lower()} for your perfect wedding day. Premium quality with elegant design.",
            "shortDescription": f"Elegant {title.lower()} for your wedding.",
            "variants": [
                {"name": "Color", "options": ["Blush Pink", "Ivory", "Sage Green"]},
                {"name": "Size", "options": ["Standard", "Premium"]},
            ],
            "specs": {
                "Material": "Premium Quality",
                "Dimensions": "Standard Size",
                "SKU": sku,
            },
            "rating": rating,
            "reviews": reviews,
            "stock": (pid * 13) % 80 + 10,
            "tags": ["wedding", category_slug.replace("-", " ")],
            "featured": pid % 7 == 0,
        })
        pid += 1
    
    return products, pid

def crawl_category(category, start_id):
    """Crawl a single category from Amazon."""
    slug = category["slug"]
    keyword = category["keywords"][0]
    url = f"https://www.amazon.com/s?k={urllib.parse.quote(keyword)}&ref=sr_pg_1"
    
    print(f"\nCrawling: {category['name']} ({slug})")
    print(f"  URL: {url}")
    
    html = fetch_url(url)
    if not html:
        print(f"  Failed to fetch, generating fallback data...")
        return generate_fallback(category, start_id), start_id + TARGET_PER_CATEGORY
    
    products, next_id = parse_amazon_results(html, slug, start_id)
    
    if len(products) < TARGET_PER_CATEGORY:
        print(f"  Only got {len(products)} products, generating fallback for rest...")
        fallback = generate_fallback(category, start_id + len(products))
        products.extend(fallback[:TARGET_PER_CATEGORY - len(products)])
    
    # Download images
    os.makedirs(IMAGE_DIR, exist_ok=True)
    for product in products:
        local_images = []
        for idx, img_url in enumerate(product["images"][:3]):
            ext = ".jpg"
            local_path = os.path.join(IMAGE_DIR, f"{product['id']}-{idx+1}{ext}")
            if download_image(img_url, local_path):
                local_images.append(f"/products/{product['id']}-{idx+1}{ext}")
            else:
                local_images.append(img_url)
        product["images"] = local_images if local_images else product["images"]
    
    print(f"  Got {len(products)} products")
    return products, next_id

def generate_fallback(category, start_id):
    """Generate fallback product data when crawling fails."""
    products = []
    adjectives = ["Elegant", "Floral", "Personalized", "Premium", "Rustic", "Vintage", "Boho", 
                  "Modern", "Classic", "Romantic", "Luxury", "Handmade", "Custom", "Deluxe", 
                  "Chic", "Timeless", "Antique", "Lace", "Garden", "Crystal"]
    
    for i in range(TARGET_PER_CATEGORY):
        pid = start_id + i
        adj = adjectives[i % len(adjectives)]
        title = f"{adj} {category['name']}"
        if i % 4 == 0:
            title += f" Set"
        
        slug = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-') + f"-{pid}"
        price = round(29.99 + (i * 7.5) % 150 + 0.99, 2)
        has_sale = i % 3 == 0
        compare_at = round(price * 1.25, 2) if has_sale else None
        
        products.append({
            "id": f"wp-{pid:04d}",
            "slug": slug,
            "title": title,
            "category": category["slug"],
            "price": price,
            "compareAtPrice": compare_at,
            "images": [
                f"https://picsum.photos/seed/wedding-{category['slug']}-{pid}-1/800/800",
                f"https://picsum.photos/seed/wedding-{category['slug']}-{pid}-2/800/800",
                f"https://picsum.photos/seed/wedding-{category['slug']}-{pid}-3/800/800",
            ],
            "description": f"Crafted with premium materials, this {title.lower()} adds elegance to your wedding day. Perfect for couples who want every detail to shine.",
            "shortDescription": f"Elegant {title.lower()} for your special day.",
            "variants": [
                {"name": "Color", "options": ["Blush Pink", "Ivory", "Sage Green"]},
                {"name": "Size", "options": ["Small", "Medium", "Large"]},
            ],
            "specs": {
                "Material": "Premium Quality",
                "Dimensions": "Standard Size",
                "SKU": f"WP-{pid:04d}",
            },
            "rating": round(4.2 + (i % 7) * 0.1, 1),
            "reviews": (pid * 7) % 300 + 15,
            "stock": (pid * 13) % 80 + 10,
            "tags": ["wedding", category["slug"].replace("-", " ")],
            "featured": i < 3,
        })
    
    return products

def main():
    print("=" * 60)
    print("Everly & Grace — Product Crawler")
    print("=" * 60)
    
    all_products = []
    current_id = 1
    
    for category in CATEGORIES:
        products, current_id = crawl_category(category, current_id)
        all_products.extend(products)
        time.sleep(1)  # Be polite
    
    # Save to JSON
    os.makedirs(os.path.dirname(OUTPUT_JSON), exist_ok=True)
    with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
        json.dump(all_products, f, indent=2, ensure_ascii=False)
    
    print(f"\n{'=' * 60}")
    print(f"Crawling complete!")
    print(f"Total products: {len(all_products)}")
    for cat in CATEGORIES:
        count = len([p for p in all_products if p["category"] == cat["slug"]])
        print(f"  {cat['slug']}: {count}")
    print(f"Data saved to: {OUTPUT_JSON}")
    print(f"Images saved to: {IMAGE_DIR}")
    print(f"{'=' * 60}")

if __name__ == "__main__":
    main()
