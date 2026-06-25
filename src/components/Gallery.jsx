import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

const GALLERY_ITEMS = [
  { src: '/gallery/food-1.jpg',  alt: 'Signature breakfast sandwich',   aspect: 'aspect-square' },
  { src: '/gallery/food-2.jpg',  alt: 'Avocado toast with eggs',        aspect: 'aspect-[4/3]' },
  { src: '/gallery/food-3.jpg',  alt: 'Fresh specialty latte',          aspect: 'aspect-square' },
  { src: '/gallery/cafe-1.jpg',  alt: 'Cafe EZ interior seating area',  aspect: 'aspect-[4/3]' },
  { src: '/gallery/food-4.jpg',  alt: 'Grain bowl with tahini',         aspect: 'aspect-square' },
  { src: '/gallery/cafe-2.jpg',  alt: 'Coffee bar counter',             aspect: 'aspect-[4/3]' },
];

const PALETTE = [
  'rgb(var(--primary))',
  'rgb(var(--primary-slate))',
  'rgb(var(--accent-dark))',
  'rgb(var(--primary-dark))',
  'rgb(var(--accent))',
  'rgb(var(--primary-slate))',
];

function PlaceholderCard({ label, color }) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: color }}
    >
      <div className="text-center text-white/60 px-4">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mx-auto mb-2 opacity-50" aria-hidden="true">
          <rect x="3" y="5" width="26" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <circle cx="10" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M3 22l7-5 5 4 4-3 9 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
        <p className="font-body text-xs opacity-70 text-center">{label}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const reduce = useReducedMotion();

  return (
    <section id="gallery" className="bg-neutral py-section-gap lg:py-section-gap-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">Gallery</p>
          <h2 className="font-heading text-4xl lg:text-5xl text-ink mb-4">Fresh from the Kitchen</h2>
          <p className="font-body text-lg text-silver max-w-lg mx-auto">
            A peek at what we're making today.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY_ITEMS.map(({ src, alt, aspect }, i) => (
            <motion.div
              key={src}
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`relative ${aspect} rounded-xl overflow-hidden shadow-card group`}
            >
              <PlaceholderCard label={alt} color={PALETTE[i]} />
              <img
                src={src}
                alt={alt}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center mt-8"
        >
          <a
            href={brandDNA.social.facebook || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold text-primary hover:text-accent transition-colors inline-flex items-center gap-1.5"
          >
            See more on Facebook
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.p>
      </div>
    </section>
  );
}
