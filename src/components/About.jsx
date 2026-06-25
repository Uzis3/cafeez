import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="bg-white py-section-gap lg:py-section-gap-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo side */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main image placeholder */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-dim shadow-card-lg">
              <img
                src="/about/cafe-interior.jpg"
                alt="Inside Cafe EZ — warm, welcoming space"
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              {/* Fallback gradient */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgb(var(--primary)) 0%, rgb(var(--primary-slate)) 100%)' }}
              >
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                  <circle cx="40" cy="40" r="36" fill="white" opacity="0.08" />
                  <circle cx="40" cy="32" r="12" fill="white" opacity="0.3" />
                  <path d="M20 60 Q28 46 40 50 Q52 54 60 42" stroke="rgb(var(--accent))" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M33 27 Q36 21 40 23 Q44 21 47 27" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4" />
                </svg>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-accent text-white rounded-xl px-5 py-3 shadow-floating">
              <p className="font-heading text-2xl font-bold leading-none">10+</p>
              <p className="font-body text-xs font-semibold leading-tight mt-0.5">Years Serving<br />Ellicott City</p>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">Our Story</p>
            <h2 className="font-heading text-4xl lg:text-5xl text-ink mb-6 leading-tight">
              A Little Cafe with<br />a Big Heart
            </h2>
            <div className="space-y-4 font-body text-base text-silver leading-relaxed mb-8">
              <p>
                Cafe EZ was born from a simple idea: bring together fresh food, great coffee, and genuine hospitality in the heart of Ellicott City. What started as a neighborhood dream has grown into a beloved gathering spot for locals, families, and the morning commute crowd alike.
              </p>
              <p>
                Everything we serve is made with intention. We source from local farms when we can, we bake our pastries in-house, and we pull every espresso shot with care. We believe that a meal should nourish you, and a great cup of coffee should feel like a moment of peace.
              </p>
            </div>

            {/* Why choose us chips */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {brandDNA.whyUs.map(({ icon, title, body }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">{icon}</span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-ink">{title}</p>
                    <p className="font-body text-xs text-silver mt-0.5 leading-snug">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
