import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i < rating ? 'rgb(var(--accent))' : 'none'} stroke="rgb(var(--accent))" strokeWidth="1.2" aria-hidden="true">
          <path d="M7 1.5l1.5 3 3.3.48-2.4 2.34.57 3.3L7 9 4.03 10.62l.57-3.3L2.2 4.98 5.5 4.5 7 1.5z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="bg-white rounded-2xl p-6 shadow-card flex flex-col gap-4 h-full">
      <Stars rating={review.rating} />
      <p className="font-body text-base text-ink leading-relaxed flex-1">
        "{review.text}"
      </p>
      <footer className="flex items-center justify-between gap-2">
        <div>
          <p className="font-heading text-sm font-semibold text-ink">{review.author}</p>
          <p className="font-body text-xs text-silver">{review.source}</p>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="rgb(var(--accent))" opacity="0.4" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </footer>
    </article>
  );
}

export default function Reviews() {
  const reduce  = useReducedMotion();
  const reviews = brandDNA.reviews.items;
  const [page, setPage]   = useState(0);
  const perPage = 3;
  const total   = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="bg-white py-section-gap lg:py-section-gap-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">Reviews</p>
          <h2 className="font-heading text-4xl lg:text-5xl text-ink mb-4">What Our Regulars Say</h2>

          {/* Aggregate */}
          <div className="flex items-center justify-center gap-3 mt-2">
            <Stars rating={5} />
            <p className="font-heading text-2xl font-semibold text-ink">{brandDNA.reviews.rating}</p>
            <p className="font-body text-sm text-silver">
              from {brandDNA.reviews.totalReviewCount}+ reviews on {brandDNA.reviews.platformLabel}
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={reduce ? {} : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? {} : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {visible.map((r) => (
              <ReviewCard key={r.author} review={r} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        {total > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Page ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all duration-150 ${
                  i === page ? 'bg-accent w-5' : 'bg-neutral-dim hover:bg-silver'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
