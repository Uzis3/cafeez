import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

const ITEMS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2l2.39 4.84 5.34.78-3.87 3.77.91 5.31L11 14.27l-4.77 2.51.91-5.31L3.27 7.62l5.34-.78L11 2z" fill="rgb(var(--accent))" />
      </svg>
    ),
    value: `${brandDNA.reviews.rating} Stars`,
    label: `${brandDNA.reviews.totalReviewCount}+ Reviews`,
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="rgb(var(--primary))" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M11 2C7.13 2 4 5.13 4 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7z" />
        <circle cx="11" cy="9" r="2.5" />
      </svg>
    ),
    value: 'Ellicott City, MD',
    label: 'Howard County',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="rgb(var(--primary))" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="M11 7v4l2.5 2.5" />
      </svg>
    ),
    value: 'Open Daily',
    label: 'Mon–Fri 7am–3pm · Sat–Sun 8am–3pm',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="rgb(var(--primary))" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <path d="M3 6h16M3 10h16M3 14h10" />
        <rect x="3" y="18" width="6" height="1" rx="0.5" fill="rgb(var(--primary))" />
      </svg>
    ),
    value: 'Full Menu',
    label: 'Breakfast, Lunch & Coffee',
  },
];

export default function TrustBar() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white border-b border-neutral-dim py-6" aria-label="At a glance">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map(({ icon, value, label }, i) => (
            <motion.li
              key={value}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-neutral flex items-center justify-center shrink-0">
                {icon}
              </div>
              <div>
                <p className="font-heading text-base font-semibold text-ink leading-tight">{value}</p>
                <p className="font-body text-xs text-silver leading-tight mt-0.5">{label}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
