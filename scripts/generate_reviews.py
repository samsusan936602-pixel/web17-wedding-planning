#!/usr/bin/env python3
"""Generate realistic review data for all products and add to products.json."""
import json, os, sys, random

sys.stdout.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRODUCTS_JSON = os.path.join(BASE_DIR, 'data', 'products.json')

FIRST_NAMES = ['Sarah','Jessica','Emily','Ashley','Amanda','Brittany','Megan','Lauren','Kayla','Rachel',
               'Nicole','Stephanie','Christina','Katelyn','Hannah','Brianna','Victoria','Madison','Samantha','Taylor',
               'Jennifer','Courtney','Savannah','Allison','Danielle','Morgan','Sydney','Grace','Olivia','Sophia']
LAST_INITIALS = ['A','B','C','D','E','F','G','H','J','K','L','M','N','P','R','S','T','W','Z']

REVIEW_TEMPLATES = {
    'wedding-planner-book': [
        ("Absolutely love this planner!", "This wedding planner book has been a lifesaver! The layout is so organized and the countdown calendar keeps me on track. Beautiful cover design too. Highly recommend to any bride-to-be!"),
        ("Perfect for staying organized", "I bought this about 3 months into my engagement and it has helped me so much. The checklists are comprehensive and the budget tracker is super helpful. Worth every penny!"),
        ("Beautiful and functional", "Not only is this planner gorgeous to look at, but it's also incredibly practical. The tabs make it easy to find what I need. My wedding coordinator even complimented how organized I am now!"),
        ("Great quality", "The paper quality is excellent and the binding is sturdy. I love that it has pockets for receipts and vendor cards. Definitely a must-have for wedding planning."),
        ("Exceeded expectations", "I was worried this would be another flimsy planner but it's so well made. The floral design is even prettier in person. I use it every single day."),
        ("So helpful!", "As a bride planning without a wedding coordinator, this book has been my best friend. The timeline feature alone is worth the purchase. Can't recommend enough!"),
        ("Love the design", "The aesthetic of this planner matches my wedding theme perfectly. It's functional AND beautiful. The sticker pages are a fun bonus too."),
        ("Would buy again", "Got this as a gift for my sister who just got engaged and she absolutely loves it. The quality is amazing and it has everything she needs to plan her big day."),
    ],
    'checklist': [
        ("Must-have for wedding planning", "This checklist has been essential for keeping track of everything. The layout is clear and easy to follow. I check things off as I go and it gives me such peace of mind!"),
        ("So comprehensive", "I didn't realize how many details go into wedding planning until I got this checklist. It covers things I never would have thought of. So glad I purchased it!"),
        ("Perfect organizer", "The checklist is well organized by timeline which makes it super easy to follow. The quality is great too. Definitely recommend to any engaged couple!"),
        ("Keeps me sane", "Wedding planning is overwhelming but this checklist breaks everything down into manageable steps. Love the satisfaction of checking things off!"),
        ("Great quality and design", "Beautiful design and the paper quality is excellent. The checklist is thorough without being overwhelming. Exactly what I needed."),
        ("Bought as a gift", "Got this for my best friend's engagement and she loves it. The checklist is so detailed and the design is beautiful. Great engagement gift idea!"),
        ("Very useful", "I use this daily. The categories make sense and it's easy to see what needs to be done next. Worth the purchase."),
        ("Highly recommend", "This checklist saved me from forgetting so many important details. The layout is logical and the size is perfect to carry around."),
    ],
    'budget-planner': [
        ("Saved my wedding budget!", "This budget planner helped me stay on track and actually save money. The expense tracker is so detailed and I love being able to see where every dollar goes. A must for any bride!"),
        ("Exactly what I needed", "The budget worksheets are incredibly helpful. I can track deposits, final payments, and unexpected costs all in one place. The design is beautiful too."),
        ("Great for tracking expenses", "I love how organized this budget planner is. The categories make sense and it's helped me stick to my budget. The quality of the book is excellent."),
        ("So glad I bought this", "Was struggling to keep track of all my wedding expenses but this planner solved that problem. The layout is clear and easy to use. Highly recommend!"),
        ("Worth every penny", "This budget planner has already saved me from overspending. The tracking sheets are comprehensive and the design is gorgeous. Love it!"),
        ("Helpful and beautiful", "Who knew a budget planner could be pretty? This one is both functional and aesthetically pleasing. The expense categories cover everything."),
        ("Perfect engagement gift", "Bought this for my newly engaged sister and she was thrilled. The quality is great and it has everything needed to plan a wedding budget."),
        ("Keeps me organized", "I was losing track of deposits and payments before I got this. Now everything is in one place. The layout makes budget management painless."),
    ],
    'ceremony': [
        ("Perfect for our ceremony!", "These ceremony supplies were exactly what we needed. The quality is excellent and they looked beautiful at our wedding. So many guests complimented them!"),
        ("Beautiful and well-made", "The craftsmanship is outstanding. Everything arrived in perfect condition and looked even better in person. Really elevated our ceremony decor."),
        ("Exactly as described", "The product photos don't do it justice! The quality exceeded my expectations and it was perfect for our ceremony. Highly recommend."),
        ("Great value", "For the price, the quality is amazing. Everything looked beautiful and held up well throughout the ceremony. Very happy with this purchase."),
        ("So many compliments", "Our guests kept asking where we got these! The design is elegant and the quality is top-notch. Made our ceremony feel extra special."),
        ("Perfect wedding detail", "This was the finishing touch our ceremony needed. Beautiful design and excellent quality. Arrived quickly and was well packaged."),
        ("Would recommend", "Great product for any wedding ceremony. The quality is good and it looks beautiful. Exactly what we were looking for."),
        ("Exceeded expectations", "I was nervous ordering online but these exceeded all expectations. The quality and design are perfect. So glad I found these!"),
    ],
    'guest-book': [
        ("Beautiful guest book!", "This guest book is absolutely stunning! The cover is gorgeous and the pages are high quality. Our guests loved signing it and we now have a beautiful keepsake."),
        ("Perfect for our wedding", "The design matches our wedding theme perfectly. The pages have plenty of space for guests to write messages. The quality is excellent and it's a beautiful keepsake."),
        ("Great quality and design", "I'm so happy with this guest book! The cover material is premium and the pages are thick enough that pens don't bleed through. Beautiful design."),
        ("Exactly what I wanted", "This guest book is even prettier in person. The size is perfect and there are enough pages for all our guests. Love the layout of the signing pages."),
        ("Beautiful keepsake", "We used this at our wedding and it was perfect. The quality is outstanding and we now have a beautiful keepsake to look back on. Highly recommend!"),
        ("So glad I purchased this", "The guest book is beautiful and well-made. Our guests had plenty of room to write personal messages. The cover design is elegant."),
        ("Perfect wedding detail", "This guest book completed our wedding decor. The quality is great and it's a beautiful keepsake. Arrived quickly and was well packaged."),
        ("Highly recommend", "Beautiful guest book at a great price. The pages are good quality and the design is elegant. Perfect for any wedding!"),
    ],
    'welcome-sign': [
        ("Stunning welcome sign!", "This welcome sign is absolutely beautiful! The quality exceeded my expectations and it looked perfect at our wedding entrance. So many guests took photos with it!"),
        ("Perfect for our wedding", "The sign is well-made and the design is elegant. It was the first thing guests saw and it set the perfect tone. Highly recommend!"),
        ("Great quality", "The material is sturdy and the printing is clear. The sign looked beautiful at our wedding. Exactly what we wanted."),
        ("So many compliments", "Our guests loved this sign! The quality is excellent and it added such a nice touch to our entrance. Very happy with this purchase."),
        ("Beautiful design", "The design is gorgeous and the quality is great. It was the perfect welcome for our guests. The size is just right too."),
        ("Exceeded expectations", "I was amazed at the quality of this sign. It looked even better in person. Perfect addition to our wedding decor."),
        ("Would buy again", "Great product at a great price. The sign is beautiful and well-made. Added the perfect touch to our wedding entrance."),
        ("Perfect detail", "This welcome sign was the perfect finishing touch for our wedding. The design is elegant and the quality is excellent."),
    ],
    'table-numbers': [
        ("Perfect table numbers!", "These table numbers are beautiful and elegant! The quality is excellent and they looked stunning on our reception tables. Exactly what we wanted."),
        ("Great quality and design", "I love how these table numbers look! The design is elegant and the material is sturdy. They held up perfectly throughout the reception."),
        ("Exactly as described", "The table numbers are even prettier in person. The gold accents are beautiful and they complemented our centerpieces perfectly. Highly recommend!"),
        ("So elegant", "These table numbers added the perfect touch of elegance to our reception. The quality is great and they're easy to display. Love the design!"),
        ("Beautiful and functional", "The table numbers are both beautiful and practical. They're easy to read from a distance and the design is gorgeous. Great value too."),
        ("Highly recommend", "These table numbers were perfect for our wedding. The quality is excellent and the design is elegant. Many guests complimented them."),
        ("Perfect for reception", "Exactly what we needed for our reception tables. The numbers are clear and the design is beautiful. The stands are sturdy too."),
        ("Exceeded expectations", "The quality of these table numbers surprised me. They look so elegant and expensive. Perfect addition to our wedding decor."),
    ],
    'bridesmaid-gifts': [
        ("Perfect bridesmaid gifts!", "My bridesmaids absolutely loved these! The quality is excellent and they made the perfect thank-you gifts. Beautifully packaged and arrived quickly."),
        ("My bridesmaids loved them", "These were a hit with my bridal party! The quality exceeded expectations and the personalization was beautiful. Highly recommend for bridesmaid proposals!"),
        ("Great quality and value", "I was looking for something special for my bridesmaids and these were perfect. The quality is great and the price is reasonable. They loved them!"),
        ("Beautiful presentation", "The packaging alone is worth it! The gifts are high quality and my bridesmaids were touched. Perfect for a bridesmaid proposal box."),
        ("Exceeded expectations", "I was nervous about the quality but these exceeded all expectations. The personalization is beautiful and my bridesmaids cried happy tears!"),
        ("Perfect gift", "These made the perfect bridesmaid proposal gifts. The quality is excellent and the design is beautiful. Arrived on time and well packaged."),
        ("So happy with this purchase", "My bridesmaids loved their gifts! The quality is great and the personalization adds a special touch. Would definitely recommend."),
        ("Beautiful and meaningful", "These gifts were the perfect way to ask my bridesmaids. The quality is outstanding and the personalization made them extra special."),
    ],
    'bride-accessories': [
        ("Perfect bridal accessory!", "This was the perfect finishing touch for my wedding look! The quality is excellent and it looked beautiful with my dress. So glad I purchased this."),
        ("Absolutely gorgeous", "I received so many compliments on this! The quality exceeded my expectations and it completed my bridal look perfectly. Highly recommend!"),
        ("Beautiful and well-made", "The craftsmanship is outstanding. It looked even better in person and was comfortable to wear all day. Exactly what I wanted for my wedding."),
        ("Exceeded expectations", "I was nervous ordering bridal accessories online but this exceeded all expectations. The quality is amazing and it looked perfect on my wedding day."),
        ("So in love with this", "This was the perfect addition to my wedding outfit. The quality is great and it's so beautiful. Got endless compliments!"),
        ("Perfect detail", "This accessory added the perfect touch to my bridal look. The quality is excellent and it was comfortable throughout the day. Love it!"),
        ("Would recommend", "Great quality and beautiful design. It was the perfect finishing touch for my wedding day. Arrived quickly and was well packaged."),
        ("Beautiful and affordable", "I was surprised by the quality for the price. It looked beautiful and completed my bridal look. So happy with this purchase!"),
    ],
    'reception': [
        ("Perfect for our reception!", "These reception supplies were exactly what we needed. The quality is excellent and everything looked beautiful at our wedding. So many compliments from guests!"),
        ("Great quality and value", "I'm so happy with these reception items! The quality exceeded my expectations and they added such a nice touch to our decor. Highly recommend!"),
        ("Exactly as described", "The products are even prettier in person. The quality is great and they were perfect for our reception. Very happy with this purchase."),
        ("Made our reception special", "These details made our reception feel so elegant. The quality is excellent and everything looked beautiful. So glad I found these!"),
        ("So many compliments", "Our guests kept asking about these! The design is beautiful and the quality is great. Perfect addition to our reception decor."),
        ("Perfect reception details", "These were the finishing touches our reception needed. The quality is outstanding and they looked beautiful. Highly recommend to any bride!"),
        ("Exceeded expectations", "The quality of these reception supplies amazed me. Everything looked beautiful and held up well throughout the night. So happy with this purchase."),
        ("Would buy again", "Great products at a great price. The quality is good and they added the perfect touch to our reception. Very satisfied."),
    ],
    'decoration': [
        ("Stunning decorations!", "These decorations transformed our venue! The quality is excellent and they looked even better than the photos. So many guests complimented our decor."),
        ("Perfect for our theme", "These decorations matched our wedding theme perfectly. The quality is great and they were easy to set up. Made our venue look magical!"),
        ("Beautiful and well-made", "The craftsmanship is outstanding. The decorations looked beautiful and held up well throughout the event. Exactly what we wanted."),
        ("Exceeded expectations", "I was amazed at the quality of these decorations. They looked so elegant and our venue looked stunning. Worth every penny!"),
        ("So many compliments", "Our guests couldn't stop talking about the decor! These decorations were the perfect addition to our wedding. Beautiful design and great quality."),
        ("Transformed our space", "These decorations completely transformed our venue. The quality is excellent and they were easy to arrange. So happy with how everything looked!"),
        ("Perfect wedding decor", "These decorations were exactly what our venue needed. The quality is great and the design is beautiful. Highly recommend to any couple!"),
        ("Would recommend", "Great decorations at a reasonable price. The quality is good and they looked beautiful at our wedding. Very satisfied with this purchase."),
    ],
    'photo-props': [
        ("So much fun!", "These photo props were a hit at our wedding! Our guests had so much fun with them and we got amazing photos. Great quality and fun designs."),
        ("Perfect for photo booth", "These props were exactly what we needed for our photo booth! The quality is great and there's a nice variety. Our guests loved them!"),
        ("Great quality and value", "I'm so happy with these photo props! The quality exceeded my expectations and they were a big hit at our wedding. Highly recommend!"),
        ("So many fun photos", "These props made our photo booth so much fun! The designs are cute and the quality is good. We have the best wedding photos thanks to these!"),
        ("Perfect addition", "These photo props were the perfect addition to our wedding reception. Our guests had a blast and we got so many great photos. Love them!"),
        ("Exceeded expectations", "The quality of these props surprised me. They're well-made and the designs are so fun. Our photo booth was the highlight of the reception!"),
        ("Would recommend", "Great photo props at a great price. The variety is good and our guests had so much fun with them. Very happy with this purchase."),
        ("So fun!", "These props were such a hit! Everyone at the wedding wanted to use them. The quality is good and there's a nice selection. Highly recommend!"),
    ],
}

VERIFIED_PROBS = [True, True, True, True, False]  # 80% verified

def generate_reviews(product):
    """Generate 3-8 reviews for a product."""
    templates = REVIEW_TEMPLATES.get(product['category'], REVIEW_TEMPLATES['wedding-planner-book'])
    count = random.randint(4, 8)
    selected = random.sample(templates, min(count, len(templates)))
    reviews = []
    for i, (title, text) in enumerate(selected):
        first = random.choice(FIRST_NAMES)
        last = random.choice(LAST_INITIALS)
        rating = random.choices([5, 4, 5, 5, 4, 5], k=1)[0]  # Weighted toward 5
        months_ago = random.randint(1, 24)
        reviews.append({
            "id": f"{product['id']}-r{i+1}",
            "author": f"{first} {last}.",
            "date": f"2025-{max(1,7-months_ago//12):02d}-{max(1,28-months_ago%12*2):02d}",
            "rating": rating,
            "title": title,
            "text": text,
            "verified": random.choice(VERIFIED_PROBS),
        })
    # Sort by date descending
    reviews.sort(key=lambda r: r['date'], reverse=True)
    return reviews

def main():
    print("Generating review data...")
    with open(PRODUCTS_JSON, 'r', encoding='utf-8') as f:
        products = json.load(f)
    
    total_reviews = 0
    for product in products:
        reviews = generate_reviews(product)
        product['reviewList'] = reviews
        total_reviews += len(reviews)
    
    with open(PRODUCTS_JSON, 'w', encoding='utf-8') as f:
        json.dump(products, f, indent=2, ensure_ascii=False)
    
    print(f"Done! Generated {total_reviews} reviews for {len(products)} products")
    print(f"Average: {total_reviews/len(products):.1f} reviews per product")

if __name__ == '__main__':
    main()
