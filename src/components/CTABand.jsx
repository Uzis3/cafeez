import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

export default function CTABand() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative py-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, rgb(var(--primary-dark)) 0%, rgb(var(--primary)) 100%)' }}
      aria-label="Call to action"
    >
      {/* Warm glow accent */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: 'radial-gradient(ellipse at 70% 50%, rgb(var(--accent)) 0%, transparent 60%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            Come Eat With Us
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-white mb-4">
            {brandDNA.copy.footerCta}
          </h2>
          <p className="font-body text-lg text-white/70 mb-8 max-w-md mx-auto">
            Open Monday through Sunday. No reservations needed — just walk in and we'll take care of the rest.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={brandDNA.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-white font-body font-semibold px-7 py-3.5 rounded-md transition-all duration-150 hover:scale-[1.02] active:scale-[0.99] w-full sm:w-auto text-center"
            >
              Get Directions
            </a>
            <a
              href={brandDNA.contact.phoneTelLink}
              className="font-body text-sm font-semibold text-white/80 hover:text-white border border-white/30 hover:border-white/60 px-7 py-3.5 rounded-md transition-all duration-150 w-full sm:w-auto text-center flex items-center justify-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M2.5 1a1 1 0 0 0-1 1c0 5.523 4.477 10 10 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 5.99 5.99 0 0 1-1.879-.3 1 1 0 0 0-1.03.243l-1.22 1.22a8.025 8.025 0 0 1-3.034-3.034l1.22-1.22a1 1 0 0 0 .243-1.03A5.99 5.99 0 0 1 5.5 3a1 1 0 0 0-1-1H2.5z" />
              </svg>
              {brandDNA.contact.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
