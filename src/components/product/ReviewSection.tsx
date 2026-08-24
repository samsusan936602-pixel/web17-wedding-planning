'use client';

import { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product, Review } from '@/lib/types';

export default function ReviewSection({ product }: { product: Product }) {
  const reviews = product.reviewList || [];
  const [visibleCount, setVisibleCount] = useState(3);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submittedReviews, setSubmittedReviews] = useState<Review[]>([]);

  const allReviews = [...submittedReviews, ...reviews];
  const avgRating = allReviews.length > 0
    ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
    : product.rating;

  // Rating distribution
  const distribution = [5, 4, 3, 2, 1].map(star => {
    const count = allReviews.filter(r => r.rating === star).length;
    return { star, count, percentage: allReviews.length > 0 ? (count / allReviews.length) * 100 : 0 };
  });

  const totalReviews = allReviews.length + product.reviews;

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newReview: Review = {
      id: `${product.id}-user-${Date.now()}`,
      author: formData.get('name') as string || 'Anonymous',
      date: new Date().toISOString().split('T')[0],
      rating: parseInt(formData.get('rating') as string) || 5,
      title: formData.get('title') as string || 'Great product!',
      text: formData.get('text') as string || '',
      verified: false,
    };
    setSubmittedReviews([newReview, ...submittedReviews]);
    setShowReviewForm(false);
  };

  return (
    <section className="mt-16">
      <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-dark text-center mb-3">
        Customer Reviews
      </h2>
      <div className="gold-divider w-32 mx-auto mb-10" />

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Overall score */}
        <div className="flex flex-col items-center justify-center bg-blush/20 rounded-xl p-6">
          <div className="text-5xl font-bold text-primary-dark mb-2">{avgRating.toFixed(1)}</div>
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className={i < Math.floor(avgRating) ? 'text-gold fill-gold' : 'text-blush'} />
            ))}
          </div>
          <p className="text-sm text-charcoal/60">{totalReviews} reviews</p>
        </div>

        {/* Distribution */}
        <div className="space-y-2">
          {distribution.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-16">
                <span className="text-sm text-charcoal/60">{star}</span>
                <Star size={12} className="text-gold fill-gold" />
              </div>
              <div className="flex-1 h-2 bg-blush rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: star * 0.1 }}
                  className="h-full bg-gold rounded-full"
                />
              </div>
              <span className="text-sm text-charcoal/50 w-8 text-right">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write review button */}
      <div className="text-center mb-8">
        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="inline-flex items-center gap-2 px-6 py-2.5 border border-primary/30 text-primary-dark rounded-full hover:bg-blush transition-colors text-sm font-medium"
        >
          <MessageSquare size={16} />
          Write a Review
        </button>
      </div>

      {/* Review form */}
      {showReviewForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          onSubmit={handleReviewSubmit}
          className="bg-white rounded-xl shadow-sm p-6 mb-8 space-y-4"
        >
          <h3 className="font-serif text-lg font-semibold text-primary-dark">Share Your Experience</h3>
          <div className="grid grid-cols-2 gap-4">
            <input name="name" required placeholder="Your Name" className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
            <select name="rating" className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm">
              <option value="5">★★★★★ (5 Stars)</option>
              <option value="4">★★★★☆ (4 Stars)</option>
              <option value="3">★★★☆☆ (3 Stars)</option>
              <option value="2">★★☆☆☆ (2 Stars)</option>
              <option value="1">★☆☆☆☆ (1 Star)</option>
            </select>
          </div>
          <input name="title" required placeholder="Review Title" className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
          <textarea name="text" required rows={4} placeholder="Tell us about your experience..." className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm resize-none" />
          <button type="submit" className="px-6 py-2.5 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">
            Submit Review
          </button>
        </motion.form>
      )}

      {/* Review list */}
      <div className="space-y-6">
        {allReviews.slice(0, visibleCount).map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-charcoal">{review.author}</span>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-xs text-sage">
                        <CheckCircle2 size={12} /> Verified Purchase
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-charcoal/40">{formatDate(review.date)}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? 'text-gold fill-gold' : 'text-blush'} />
                ))}
              </div>
            </div>
            <h4 className="font-serif text-sm font-semibold text-charcoal mb-2">{review.title}</h4>
            <p className="text-sm text-charcoal/70 leading-relaxed mb-3">{review.text}</p>
            <div className="flex items-center gap-4 text-xs text-charcoal/40">
              <button className="flex items-center gap-1 hover:text-primary transition-colors">
                <ThumbsUp size={12} /> Helpful
              </button>
              <span>{Math.floor(Math.random() * 20)} people found this helpful</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load more */}
      {allReviews.length > visibleCount && (
        <div className="text-center mt-8">
          <button
            onClick={() => setVisibleCount(visibleCount + 3)}
            className="px-6 py-2.5 border border-copper/30 text-primary-dark rounded-full hover:bg-blush transition-colors text-sm font-medium"
          >
            Load More Reviews ({allReviews.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </section>
  );
}
