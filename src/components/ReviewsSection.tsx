/**
 * Customer Reviews section loading real persisted reviews and providing
 * a simple "Leave a Review" form that saves and immediately refreshes the list.
 */

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { submitReview } from '../lib/api.ts';
import { formatDisplayDate } from '../lib/config.ts';
import type { Review, Tour } from '../types.ts';

interface ReviewsSectionProps {
  reviews: Review[];
  tours: Tour[];
  loading: boolean;
  onReviewAdded: (newReview: Review) => void;
}

export function ReviewsSection({
  reviews,
  tours,
  loading,
  onReviewAdded,
}: ReviewsSectionProps) {
  const [tourId, setTourId] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const selectedTourId = tourId || (tours[0] ? String(tours[0].id) : '');

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '0.0';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!selectedTourId) {
      setError('Please select a tour.');
      return;
    }
    if (customerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 8) {
      setError('Please write at least a short sentence about your trip.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitReview({
        tour_id: Number(selectedTourId),
        customer_name: customerName.trim(),
        rating,
        comment: comment.trim(),
      });
      onReviewAdded(saved);
      setCustomerName('');
      setComment('');
      setRating(5);
      setSuccess('Thank you! Your review has been posted.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to post your review.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="relative z-10 border-t border-white/[0.07] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Reviews List Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f3f5f8] sm:text-3xl">
                  Customer Reviews
                </h2>
                <p className="mt-1.5 text-sm text-[#959fb1]">
                  Feedback shared by travelers from Kalam, Naran, and Galiyat departures.
                </p>
              </div>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-4 w-4 fill-[#e5ad24] text-[#e5ad24]" />
                  <span className="num-clean font-semibold text-white">{averageRating}</span>
                  <span className="text-xs text-[#8993a6]">({reviews.length} reviews)</span>
                </div>
              )}
            </div>

            {loading ? (
              <div className="mt-6 space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="dark-surface h-28 animate-pulse rounded-2xl bg-white/[0.03]" />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="dark-surface mt-6 rounded-2xl p-8 text-center text-sm text-[#959fb1]">
                No reviews yet. Be the first traveler to share your experience.
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {reviews.map((review) => (
                  <article key={review.id} className="dark-surface rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#f3f5f8]">
                          {review.customer_name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#8f99ac]">
                          {review.tour_title || 'Paradise Tour'} · {formatDisplayDate(review.created_at)}
                        </p>
                      </div>

                      <div className="flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            className={`h-3.5 w-3.5 ${
                              index < review.rating
                                ? 'fill-[#e5ad24] text-[#e5ad24]'
                                : 'text-white/15'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#b9c2d1]">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Leave a Review Form Column */}
          <div className="lg:col-span-5">
            <div className="dark-surface rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
              <h3 className="font-display text-xl font-semibold text-white">
                Leave a Review
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#929caf]">
                Travelled with Paradise Tours recently? Share an honest review for future guests.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                {error && (
                  <div className="rounded-lg border border-red-400/30 bg-red-950/40 px-3 py-2.5 text-xs text-red-200">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="flex items-center gap-2 rounded-lg border border-[#6da343]/40 bg-[#6da343]/12 px-3 py-2.5 text-xs text-[#d6e8c8]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86c255]" />
                    <span>{success}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="review-name" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Saad Mehmood"
                    className="w-full rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                  />
                </div>

                <div>
                  <label htmlFor="review-tour" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                    Tour Package
                  </label>
                  <select
                    id="review-tour"
                    value={selectedTourId}
                    onChange={(e) => setTourId(e.target.value)}
                    className="w-full cursor-pointer rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/35"
                  >
                    {tours.map((t) => (
                      <option key={t.id} value={t.id} className="bg-[#0d1118]">
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#c2cad7]">
                    Rating
                  </span>
                  <div className="flex items-center gap-1.5" role="group" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= rating;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          className="cursor-pointer rounded-md border border-white/[0.08] bg-[#080b10] p-2 transition-colors hover:border-white/25"
                          aria-label={`${value} star${value === 1 ? '' : 's'}`}
                          aria-pressed={rating === value}
                        >
                          <Star
                            className={`h-4 w-4 ${
                              active ? 'fill-[#e5ad24] text-[#e5ad24]' : 'text-white/25'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="num-clean ml-2 text-xs text-[#a5aebf]">
                      {rating}/5
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="review-comment" className="mb-1 block text-xs font-medium text-[#c2cad7]">
                    Your Experience
                  </label>
                  <textarea
                    id="review-comment"
                    rows={4}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about the transport, stops, guide, and overall trip..."
                    className="w-full resize-none rounded-lg border border-white/[0.12] bg-[#080b10] px-3.5 py-2.5 text-sm text-white placeholder-[#606a7c] outline-none transition-colors focus:border-white/35"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary-light w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Posting Review...' : 'Post Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
