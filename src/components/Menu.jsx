import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

function MenuItem({ item, index, reduce }) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: reduce ? 0 : index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-start justify-between gap-4 py-4 border-b border-neutral-dim last:border-0"
    >
      <div className="flex-1">
        <h4 className="font-heading text-base font-semibold text-ink">{item.name}</h4>
        <p className="font-body text-sm text-silver mt-0.5 leading-snug">{item.desc}</p>
      </div>
      <span className="font-heading text-base font-semibold text-accent shrink-0">{item.price}</span>
    </motion.div>
  );
}

export default function Menu() {
  const reduce   = useReducedMotion();
  const cats     = brandDNA.menu.categories;
  const [active, setActive] = useState(cats[0].name);

  const currentCat = cats.find((c) => c.name === active);

  return (
    <section id="menu" className="bg-neutral py-section-gap lg:py-section-gap-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            {brandDNA.menu.label}
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl text-ink mb-4">
            {brandDNA.menu.heading}
          </h2>
          <p className="font-body text-lg text-silver max-w-xl mx-auto">
            {brandDNA.menu.body}
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Category tabs */}
          <div className="flex gap-2 mb-8 bg-white p-1.5 rounded-xl shadow-card" role="tablist">
            {cats.map((cat) => (
              <button
                key={cat.name}
                role="tab"
                aria-selected={active === cat.name}
                onClick={() => setActive(cat.name)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg font-body text-sm font-semibold transition-all duration-150 ${
                  active === cat.name
                    ? 'bg-primary text-white shadow-card'
                    : 'text-silver hover:text-ink'
                }`}
              >
                <span aria-hidden="true">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Menu items */}
          <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? {} : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? {} : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {currentCat.items.map((item, i) => (
                  <MenuItem key={item.name} item={item} index={i} reduce={reduce} />
                ))}
              </motion.div>
            </AnimatePresence>

            <p className="font-body text-xs text-silver mt-6 text-center">
              Menu and pricing subject to change. Ask your server about daily specials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
