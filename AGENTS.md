# AGENTS.md — Everly & Grace Wedding Planning (Web17)

## Project Overview
- **Brand**: Everly & Grace — "Beautiful Details For Your Perfect Wedding"
- **Category**: Wedding Planning supplies (planner books, ceremony, decor, etc.)
- **Type**: Static Next.js 14 frontend with backend API interfaces ready
- **Company**: Everly & Grace LLC, Colorado Springs, CO 80901
- **Port**: Dev server runs on `localhost:8080`

## Tech Stack
- **Framework**: Next.js 14.2.5 (App Router, `output: 'export'`)
- **Language**: TypeScript 5.5.3
- **Styling**: Tailwind CSS 3.4.6 + custom CSS variables
- **Animation**: Framer Motion 11.3.8 + custom Canvas (petal particles)
- **Icons**: Lucide React 0.408.0 + custom SVG (payment icons)
- **State**: React Context (CartContext, AuthContext) + localStorage
- **Image Optimization**: sharp (WebP conversion), WebPImage component with lazy loading

## Design System — "Ethereal Romance"
| Role | Hex | Name |
|---|---|---|
| Primary | #B76E79 | Rose Gold |
| Primary Dark | #8B4458 | Deep Rose |
| Soft Pink | #F4E0E4 | Blush Whisper |
| Cream | #FAF7F2 | Warm Ivory |
| Champagne Gold | #D4AF37 | Accent Gold |
| Sage Green | #6B8E7F | Sage Garden |
| Charcoal | #3A3A3A | Text/Footer |

**Fonts**: Playfair Display (serif headings) + Montserrat (sans body)
**Animations**: Petal canvas, scroll parallax, card lift + shimmer, cart slide drawer, price counter, page transitions

## Project Structure
```
web17/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (fonts, providers, navbar, footer)
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Global styles + animations
│   │   ├── products/
│   │   │   ├── page.tsx            # All products (filter/sort/search) — Suspense wrapped
│   │   │   └── [category]/
│   │   │       ├── page.tsx        # Server wrapper (generateStaticParams)
│   │   │       ├── CategoryView.tsx    # Client component
│   │   │       └── [slug]/
│   │   │           ├── page.tsx        # Server wrapper (generateStaticParams)
│   │   │           └── ProductDetailView.tsx  # Client component
│   │   ├── cart/page.tsx
│   │   ├── checkout/page.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── account/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   └── policies/
│   │       ├── shipping/page.tsx
│   │       ├── returns/page.tsx     # 7-day return (not 30)
│   │       ├── privacy/page.tsx     # CCPA + CPA compliant
│   │       └── terms/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── CartDrawer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx             # Petal canvas + bg image (WebPImage eager)
│   │   │   ├── CategoryShowcase.tsx # Uses real product images per category (3rd product)
│   │   │   ├── FeaturedProducts.tsx
│   │   │   ├── PromoBanner.tsx      # Parallax bg image
│   │   │   └── Newsletter.tsx
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   └── ReviewSection.tsx    # Rating summary + distribution + review list + form
│   │   └── ui/
│   │       ├── PaymentIcons.tsx     # 7 SVG payment icons
│   │       ├── PetalCanvas.tsx      # Canvas particle animation
│   │       └── WebPImage.tsx        # <picture> WebP + JPG fallback + lazy loading
│   └── lib/
│       ├── types/index.ts           # All TypeScript types (Product, Review, CartItem, etc.)
│       ├── api/
│       │   ├── client.ts            # ApiClient (fetch wrapper)
│       │   ├── auth.ts              # Login/register/logout endpoints
│       │   ├── products.ts          # Product/category endpoints
│       │   ├── cart.ts              # Cart CRUD endpoints
│       │   └── checkout.ts          # Order endpoints
│       ├── context/
│       │   ├── CartContext.tsx      # Cart state + localStorage (saves category field)
│       │   └── AuthContext.tsx      # Auth state + localStorage (mock)
│       ├── data/products.ts         # Loads from data/products.json
│       ├── categories.ts            # 12 categories definition
│       └── utils.ts                 # cn(), formatPrice, shipping/tax calc
├── data/
│   └── products.json                # 240 real Amazon-scraped products (with reviewList)
├── public/
│   ├── products/                    # 310 product images (JPG + WebP)
│   ├── images/                      # 16 scene images (JPG + WebP)
│   └── (no icons dir — SVG inline)
├── scripts/
│   ├── scrape_fast.py               # Fast Amazon scraper (search results only) — RECOMMENDED
│   ├── scrape_amazon.py             # Full Amazon scraper (search + detail page)
│   ├── scrape_details.py            # Detail page scraper (multi-image, descriptions, variants, specs)
│   ├── fix_welcome_sign.py          # Patch: scrape welcome-sign category with alt keywords
│   ├── generate_reviews.py          # Generate review data for all products
│   ├── convert_webp.js              # Convert all images to WebP + generate blur placeholders
│   ├── download_images.js           # Image downloader (legacy)
│   ├── assign_images.js             # Image assigner (legacy, replaced)
│   └── crawl_products.py            # Original crawler template
├── next.config.js                   # output: 'export', trailingSlash: true
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── AGENTS.md                        # This file
```

## Product Data
- **Source**: Amazon.com (real scraped data)
- **Total**: 240 products (12 categories × 20 each)
- **Each product has**: id, slug, title, category, price, compareAtPrice, images[] (1-4), description, shortDescription, variants[], specs{}, rating, reviews, stock, tags[], featured, asin, source, reviewList[]
- **Images**: Downloaded locally to `public/products/` from same Amazon listing → 100% match. WebP versions generated.
- **Category images in CategoryShowcase**: Pulled dynamically from each category's 3rd product
- **Reviews**: 1,460 reviews total (4-8 per product), generated by `scripts/generate_reviews.py`
- **Descriptions**: 140/240 products have real Amazon descriptions (rest have generic fallback)
- **Multi-image**: 22/240 products have 2+ images from detail page scraping

### Categories
| Slug | Name | Count |
|---|---|---|
| wedding-planner-book | Wedding Planner Book | 20 |
| checklist | Checklist | 20 |
| budget-planner | Budget Planner | 20 |
| ceremony | Ceremony | 20 |
| guest-book | Guest Book | 20 |
| welcome-sign | Welcome Sign | 20 |
| table-numbers | Table Numbers | 20 |
| bridesmaid-gifts | Bridesmaid Gifts | 20 |
| bride-accessories | Bride Accessories | 20 |
| reception | Reception | 20 |
| decoration | Decoration | 20 |
| photo-props | Photo Props | 20 |

## Important Routing Note
Product links MUST use format: `/products/${product.category}/${product.slug}/`
NOT `/products/${product.slug}/` — this will cause "missing generateStaticParams" errors.

## API Interface Layer
All API calls defined in `src/lib/api/`. Currently returns mock/local data. To connect backend:
1. Set `NEXT_PUBLIC_API_URL` environment variable
2. Replace mock implementations in contexts with real API calls (commented code already in place)

### Endpoints
```
POST   /auth/login          → { email, password } → { token, user }
POST   /auth/register       → { name, email, password } → { token, user }
POST   /auth/logout         → {} → { success }
GET    /auth/me             → → { user }

GET    /products            → ?category=&page=&sort=&minPrice=&maxPrice=&search= → { products, total, page }
GET    /products/:slug      → → { product, related }
GET    /categories          → → { categories }
GET    /products/featured   → → { products }

GET    /cart                → → { items, subtotal, shipping, total }
POST   /cart/items          → { productId, quantity, variants } → { cart }
PUT    /cart/items/:id      → { quantity } → { cart }
DELETE /cart/items/:id      → → { cart }
POST   /cart/apply-coupon   → { code } → { cart }

POST   /checkout            → { shipping, payment, items } → { orderId, order }
GET    /checkout/:orderId   → → { order }
```

## Policies (US Colorado Compliant)
- **Shipping**: Standard $5.99 / Express $12.99 / Overnight $24.99 / Free over $75
- **Returns**: **7-day** return policy (NOT 30 days)
- **Privacy**: CCPA + Colorado Privacy Act compliant
- **Terms**: Colorado state law, El Paso County jurisdiction
- Company: Everly & Grace LLC, 1234 Garden of the Gods Rd, Suite 200, Colorado Springs, CO 80901

## Payment Icons (Pure SVG)
Inline SVG in `src/components/ui/PaymentIcons.tsx`:
Visa, Mastercard, Amex, PayPal, Apple Pay, Google Pay, Shop Pay

## Image Optimization
- `WebPImage` component (`src/components/ui/WebPImage.tsx`) wraps `<picture>` with WebP source + JPG fallback
- All product images have `.webp` versions (310 files, ~17% smaller)
- Scene images also have `.webp` versions (16 files)
- Hero image uses `eager` + `fetchPriority="high"`, all others use `loading="lazy"`
- `scripts/convert_webp.js` handles batch conversion

## How to Run
```bash
cd E:\web\web17
npm install              # Already done
npm run dev              # Dev server
npx next dev -p 8080     # Run on port 8080
npm run build            # Static export → out/
```

## Build Status
- **268 static pages** generated successfully
- 0 TypeScript errors
- 0 build errors
- Static export ready (`output: 'export'`)

## Known Issues / Notes
1. AuthContext uses mock login/register (localStorage only). Real backend needed for production.
2. 218/240 products have only 1 image (from Amazon search results). 22 have 2-4 from detail scraping. Re-run `scrape_details.py` to get more.
3. `welcome-sign` category was scraped with alternate keywords ("welcome sign wedding reception") due to Amazon blocking original query.
4. 100/240 products still have generic descriptions. Re-run `scrape_details.py` to get real descriptions from detail pages.
5. Product variants are mostly "Style: Default/Premium" (fallback). Real variants need detail page scraping.
6. Reviews are generated from templates, not real Amazon reviews.
7. `CartItem` type includes `category` field — required for correct product detail page links.

## Completed Work
- [x] Full Next.js 14 static site (268 pages)
- [x] 240 real Amazon products (title, price, image, ASIN)
- [x] 310 product images downloaded locally + WebP versions
- [x] 16 scene images (hero, promo, about, category covers) + WebP
- [x] Product detail pages with multi-image gallery, price animation, variants, specs
- [x] Review system (1,460 reviews, ReviewSection component with distribution chart + form)
- [x] WebP image optimization + lazy loading (WebPImage component)
- [x] Cart system (drawer + page + coupon code)
- [x] Checkout (3-step flow with payment method selection)
- [x] Auth (login/register/account, mock localStorage)
- [x] All policy pages (7-day returns, CCPA/CPA privacy, CO jurisdiction terms)
- [x] 7 SVG payment icons (Visa/MC/Amex/PayPal/ApplePay/GooglePay/ShopPay)
- [x] Category showcase using real product images
- [x] Crawler scripts (scrape_fast, scrape_details, generate_reviews, convert_webp)

## Pending / Future Work
- [ ] Connect real backend API (set NEXT_PUBLIC_API_URL)
- [ ] Re-run scrape_details.py to get more multi-image products + real descriptions
- [ ] Implement wishlist functionality (Heart icon exists but no logic)
- [ ] Add order history in account page
- [ ] Implement real payment gateway (Stripe/PayPal)
- [ ] Add SEO: sitemap.xml, robots.txt, structured data (JSON-LD)
- [ ] Add cookie consent banner (CCPA/CPA compliance)
- [ ] Add product search autocomplete
- [ ] Add Instagram/Pinterest feed integration
- [ ] Generate responsive srcSet for product images (400w/600w/800w)
- [ ] Add blur placeholder loading effect (blur images already generated)

## Scripts Reference
| Script | Purpose |
|---|---|
| `scripts/scrape_fast.py` | Fast Amazon scraper — search results only (recommended for re-scraping) |
| `scripts/scrape_details.py` | Detail page scraper — multi-image, descriptions, variants, specs |
| `scripts/generate_reviews.py` | Generate review data for all products |
| `scripts/convert_webp.js` | Convert all images to WebP + generate blur placeholders |
| `scripts/fix_welcome_sign.py` | Patch: scrape welcome-sign category with alt keywords |
| `scripts/download_images.js` | Download product images (legacy) |
| `scripts/assign_images.js` | Assign curated images (legacy, replaced by scraping) |

## Environment
- **OS**: Windows (PowerShell 5.1)
- **Node**: v24.16.0 at `D:\Program Files\nodejs\node.exe`
- **Python**: 3.14.5 with beautifulsoup4, requests, lxml
- **Working dir**: `E:\web\web17`
- **Git**: Initialized (no commits yet)
