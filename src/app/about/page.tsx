import Link from 'next/link';
import { Heart, Sparkles, Award, Leaf } from 'lucide-react';
import WebPImage from '@/components/ui/WebPImage';

export default function AboutPage() {
  return (
    <div>
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <WebPImage src="/images/about-story.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blush/60 to-cream/80" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-dark mb-4">Our Story</h1>
          <div className="gold-divider w-32 mx-auto mb-6" />
          <p className="text-lg text-charcoal/70 leading-relaxed">
            Dustin Velora was born from a simple belief: every wedding deserves beautiful details.
            We craft thoughtful, elegant essentials that help couples plan, celebrate, and remember
            their perfect day.
          </p>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-primary-dark mb-4">Crafted with Love</h2>
              <p className="text-charcoal/70 leading-relaxed mb-4">
                Based in San Jose, California, Dustin Velora started as a small passion project.
                Our founder, a former wedding planner, noticed that couples struggled to find
                high-quality, beautifully designed wedding essentials at accessible prices.
              </p>
              <p className="text-charcoal/70 leading-relaxed">
                Today, we serve thousands of couples across the United States, offering a curated
                collection of wedding planning tools, ceremony items, and reception decor — all
                designed with elegance and crafted to last a lifetime.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Heart, title: 'Passion', text: 'Every detail matters' },
                { icon: Sparkles, title: 'Quality', text: 'Premium materials only' },
                { icon: Award, title: 'Excellence', text: 'Award-winning designs' },
                { icon: Leaf, title: 'Sustainable', text: 'Eco-friendly packaging' },
              ].map(item => (
                <div key={item.title} className="bg-white rounded-xl p-6 text-center shadow-sm card-lift">
                  <item.icon size={28} className="mx-auto text-primary mb-2" />
                  <h3 className="font-serif text-sm font-semibold text-primary-dark">{item.title}</h3>
                  <p className="text-xs text-charcoal/60 mt-1">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-blush/20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-dark mb-6">Our Commitment</h2>
          <p className="text-charcoal/70 leading-relaxed mb-8">
            We're committed to making your wedding planning journey as beautiful as the day itself.
            From our planner books to our ceremony decor, every product is designed with you in mind.
          </p>
          <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">
            Explore Our Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
