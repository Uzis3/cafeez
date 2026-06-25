import brandDNA from '../config/brand-dna';

const NAV_LINKS = [
  { label: 'Menu',     href: '#menu' },
  { label: 'About',   href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location',href: '#location' },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center mb-4" aria-label="Cafe EZ Home">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-accent shrink-0">
                <img
                  src="https://i.postimg.cc/tTmkGXx5/298921668-619857279844917-4292523681447477258-n.png"
                  alt="Cafe EZ logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </a>
            <p className="font-body text-sm text-white/60 mb-3 leading-relaxed max-w-xs">
              {brandDNA.company.tagline}
            </p>
            <p className="font-body text-sm text-white/40 leading-relaxed max-w-xs">
              {brandDNA.company.description}
            </p>

            {/* Social */}
            <div className="flex items-center gap-2 mt-5">
              {brandDNA.social.facebook && (
                <a
                  href={brandDNA.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-all duration-150"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-widest text-white/40 mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-widest text-white/40 mb-4">Visit Us</h3>
            <ul className="space-y-3">
              <li className="font-body text-sm text-white/60">
                {brandDNA.address.city}, {brandDNA.address.state}
              </li>
              <li>
                <a
                  href={brandDNA.contact.phoneTelLink}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
                    <path d="M2.5 1a1 1 0 0 0-1 1c0 5.523 4.477 10 10 10a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1 5.99 5.99 0 0 1-1.879-.3 1 1 0 0 0-1.03.243l-1.22 1.22a8.025 8.025 0 0 1-3.034-3.034l1.22-1.22a1 1 0 0 0 .243-1.03A5.99 5.99 0 0 1 5.5 3a1 1 0 0 0-1-1H2.5z" />
                  </svg>
                  {brandDNA.contact.phone}
                </a>
              </li>
              {brandDNA.hours.display.map(({ label, value }) => (
                <li key={label} className="font-body text-xs text-white/50">
                  {label}: {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/40">{brandDNA.copy.copyright}</p>
          <p className="font-body text-xs text-white/30">
            Site by <span className="text-white/40">Cortex Labs</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
