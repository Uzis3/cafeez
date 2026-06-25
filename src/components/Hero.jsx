import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

const STAGGER = 0.08;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : STAGGER } },
  };
  const item = reduce ? {} : fadeUp;

  const lines = brandDNA.copy.hero.headline.split('\n');

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Blurred background photo */}
      <img
        src="https://png.pngtree.com/background/20230217/original/pngtree-empty-interior-of-delicatessen-picture-image_2031611.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'blur(14px)', transform: 'scale(1.08)' }}
        loading="eager"
        aria-hidden="true"
      />

      {/* Dark vignette */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(26,20,16,0.7) 0%, rgba(26,20,16,0.3) 50%, transparent 100%)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-4"
        >
          {brandDNA.copy.hero.eyebrow}
        </motion.p>

        <motion.h1
          variants={item}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-5xl sm:text-6xl lg:text-7xl leading-none text-white mb-6"
        >
          {lines.map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </motion.h1>

        <motion.p
          variants={item}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-xl mx-auto"
        >
          {brandDNA.copy.hero.subheadline}
        </motion.p>

        {/* Trust chips */}
        <motion.ul
          variants={item}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          aria-label="Highlights"
        >
          {brandDNA.trustChips.map((chip) => (
            <li
              key={chip}
              className="font-body text-xs font-medium text-white/90 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full"
            >
              {chip}
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={item}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="bg-accent hover:bg-accent-dark text-white font-body text-base font-semibold px-7 py-3.5 rounded-md transition-all duration-150 hover:scale-[1.02] active:scale-[0.99] w-full sm:w-auto text-center"
          >
            {brandDNA.copy.hero.cta1}
          </a>
          <a
            href={brandDNA.contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold text-white/80 hover:text-white border border-white/30 hover:border-white/60 px-7 py-3.5 rounded-md transition-all duration-150 w-full sm:w-auto text-center"
          >
            {brandDNA.copy.hero.cta2}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden="true"
      >
        <div className="w-6 h-9 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
          <motion.div
            className="w-1 h-2 bg-white/50 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
