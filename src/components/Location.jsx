import { motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

export default function Location() {
  const reduce = useReducedMotion();

  return (
    <section id="location" className="bg-neutral py-section-gap lg:py-section-gap-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-accent mb-3">Find Us</p>
          <h2 className="font-heading text-4xl lg:text-5xl text-ink mb-4">Hours &amp; Location</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-8 shadow-card space-y-8"
          >
            {/* Hours */}
            <div>
              <h3 className="font-heading text-xl text-ink mb-4 flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 22 22" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M11 7v4l2.5 2.5" />
                </svg>
                Hours
              </h3>
              <ul className="space-y-2">
                {brandDNA.hours.display.map(({ label, value }) => (
                  <li key={label} className="flex items-center justify-between font-body text-sm">
                    <span className="font-semibold text-ink">{label}</span>
                    <span className="text-silver">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="border-neutral-dim" />

            {/* Address */}
            <div>
              <h3 className="font-heading text-xl text-ink mb-4 flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 22 22" fill="none" stroke="rgb(var(--accent))" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M11 2C7.13 2 4 5.13 4 9c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7z" />
                  <circle cx="11" cy="9" r="2.5" />
                </svg>
                Address
              </h3>
              <p className="font-body text-sm text-silver leading-relaxed">{brandDNA.address.full}</p>
              <a
                href={brandDNA.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 font-body text-sm font-semibold text-primary hover:text-accent transition-colors"
              >
                Get Directions
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <hr className="border-neutral-dim" />

            {/* Contact */}
            <div>
              <h3 className="font-heading text-xl text-ink mb-4 flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 14 14" fill="rgb(var(--accent))" aria-hidden="true">
                  <path d="M2.5 1a1 1 0 0 0-1 1c0 5.523 4.477 10 10 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 5.99 5.99 0 0 1-1.879-.3 1 1 0 0 0-1.03.243l-1.22 1.22a8.025 8.025 0 0 1-3.034-3.034l1.22-1.22a1 1 0 0 0 .243-1.03A5.99 5.99 0 0 1 5.5 3a1 1 0 0 0-1-1H2.5z" />
                </svg>
                Contact
              </h3>
              <ul className="space-y-2 font-body text-sm">
                <li>
                  <a href={brandDNA.contact.phoneTelLink} className="text-silver hover:text-ink transition-colors">
                    {brandDNA.contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${brandDNA.contact.email}`} className="text-silver hover:text-ink transition-colors">
                    {brandDNA.contact.email}
                  </a>
                </li>
                {brandDNA.social.facebook && (
                  <li>
                    <a
                      href={brandDNA.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-silver hover:text-ink transition-colors flex items-center gap-1.5"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                      Facebook
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </motion.div>

          {/* Map embed */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden shadow-card-lg h-80 lg:h-full min-h-[360px] bg-neutral-dim relative"
          >
            {/* Google Maps embed — replace src with actual embed URL */}
            <iframe
              title="Cafe EZ location map"
              src="https://maps.google.com/maps?q=Ellicott+City+MD&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-label="Google Map showing Cafe EZ location"
            />
            {/* Overlay prompt while map loads */}
            <div className="absolute inset-0 flex items-center justify-center bg-neutral pointer-events-none opacity-0">
              <p className="font-body text-sm text-silver">Loading map...</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
