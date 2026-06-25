import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import brandDNA from '../config/brand-dna';

const NAV_LINKS = [
  { label: 'Menu',     href: '#menu' },
  { label: 'About',    href: '#about' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Reviews',  href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const reduce                  = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const textClass  = scrolled ? 'text-ink' : 'text-white';
  const hoverClass = 'hover:text-accent transition-colors duration-150';

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 h-16 flex items-center transition-all duration-300 ${
          scrolled ? 'bg-white border-b border-neutral-dim shadow-card' : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center shrink-0" aria-label="Cafe EZ Home">
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-accent shrink-0">
              <img
                src="https://i.postimg.cc/tTmkGXx5/298921668-619857279844917-4292523681447477258-n.png"
                alt="Cafe EZ logo"
                className="w-full h-full object-cover"
              />
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`font-body text-sm font-semibold ${textClass} ${hoverClass}`}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={brandDNA.contact.phoneTelLink}
              className={`font-body text-sm font-semibold ${textClass} ${hoverClass} flex items-center gap-1.5`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                <path d="M2.5 1a1 1 0 0 0-1 1c0 5.523 4.477 10 10 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 5.99 5.99 0 0 1-1.879-.3 1 1 0 0 0-1.03.243l-1.22 1.22a8.025 8.025 0 0 1-3.034-3.034l1.22-1.22a1 1 0 0 0 .243-1.03A5.99 5.99 0 0 1 5.5 3a1 1 0 0 0-1-1H2.5z" />
              </svg>
              {brandDNA.contact.phone}
            </a>
            <a
              href="#menu"
              className="bg-accent hover:bg-accent-dark text-white font-body text-sm font-semibold px-4 py-2 rounded-md transition-all duration-150 hover:scale-[1.02] active:scale-[0.99] whitespace-nowrap"
            >
              View Menu
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded-md ${textClass}`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="7"  x2="19" y2="7"  />
              <line x1="3" y1="11" x2="19" y2="11" />
              <line x1="3" y1="15" x2="19" y2="15" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-ink/40 z-50"
              initial={reduce ? {} : { opacity: 0 }}
              animate={reduce ? {} : { opacity: 1 }}
              exit={reduce ? {} : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 flex flex-col shadow-floating"
              initial={reduce ? {} : { x: '100%' }}
              animate={reduce ? {} : { x: 0 }}
              exit={reduce ? {} : { x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-neutral-dim">
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-accent shrink-0">
                  <img
                    src="https://i.postimg.cc/tTmkGXx5/298921668-619857279844917-4292523681447477258-n.png"
                    alt="Cafe EZ logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 text-silver hover:text-ink transition-colors rounded"
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="4" y1="4"  x2="16" y2="16" />
                    <line x1="16" y1="4" x2="4"  y2="16" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-4 px-5">
                <ul className="space-y-1">
                  {NAV_LINKS.map(({ label, href }) => (
                    <li key={href}>
                      <a
                        href={href}
                        className="block px-3 py-2.5 font-body text-base font-medium text-ink hover:text-accent hover:bg-neutral rounded-md transition-colors"
                        onClick={() => setOpen(false)}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="p-5 border-t border-neutral-dim space-y-3">
                <a
                  href={brandDNA.contact.phoneTelLink}
                  className="flex items-center justify-center gap-2 w-full py-2.5 border border-primary text-primary font-body text-sm font-semibold rounded-md hover:bg-neutral transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                    <path d="M2.5 1a1 1 0 0 0-1 1c0 5.523 4.477 10 10 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 5.99 5.99 0 0 1-1.879-.3 1 1 0 0 0-1.03.243l-1.22 1.22a8.025 8.025 0 0 1-3.034-3.034l1.22-1.22a1 1 0 0 0 .243-1.03A5.99 5.99 0 0 1 5.5 3a1 1 0 0 0-1-1H2.5z" />
                  </svg>
                  {brandDNA.contact.phone}
                </a>
                <a
                  href="#menu"
                  className="flex items-center justify-center w-full py-2.5 bg-accent hover:bg-accent-dark text-white font-body text-sm font-semibold rounded-md transition-colors"
                  onClick={() => setOpen(false)}
                >
                  View Menu
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
