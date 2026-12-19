import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { clamp01 } from '../utils/scrollMath';

const NAV_LINKS = [
  { href: '#couple', label: 'Couple' },
  { href: '#pull-card', label: 'Card' },
  { href: '#venue', label: 'Venue' },
  { href: '#events', label: 'Events' },
  { href: '#gallery', label: 'Gallery' },
];

export function Navbar() {
  const [enteredSite, setEnteredSite] = useState(false);
  const [scrollThread, setScrollThread] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const openingEl = document.getElementById('invitation');
      const revealThreshold = openingEl
        ? Math.max(0, openingEl.offsetHeight - window.innerHeight * 0.92)
        : window.innerHeight;
      const y = window.scrollY;
      setEnteredSite(y >= revealThreshold);

      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const innerProgress = clamp01((y - revealThreshold) / Math.max(1, docHeight - revealThreshold));
      setScrollThread(innerProgress);

      if (y < revealThreshold && mobileOpen) {
        setMobileOpen(false);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mobileOpen]);

  const visible = enteredSite || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        visible
          ? 'translate-y-0 opacity-100 bg-[#140609]/92 backdrop-blur-md border-b border-[#C9A45C]/20'
          : '-translate-y-full opacity-0 pointer-events-none border-b border-transparent'
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line display wordmark */}
        <a
          href="#invitation"
          tabIndex={visible ? 0 : -1}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#E8D6A3] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
        >
          {WEDDING_CONFIG.monogram}
        </a>

        {/* Zone 2: Concise single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm tracking-[0.1em] text-[#E8D6A3]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={visible ? 0 : -1}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#E8D6A3] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#C9A45C] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            tabIndex={visible ? 0 : -1}
            className="hidden md:inline-flex items-center justify-center border border-[#C9A45C]/70 bg-[#570B19]/75 px-5 py-2 text-xs font-medium tracking-[0.14em] text-[#E8D6A3] whitespace-nowrap shrink-0 transition-colors hover:border-[#E8D6A3] hover:bg-[#72172A]"
          >
            RSVP
          </a>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A45C]/40 text-[#E8D6A3] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Whisper-thin golden silk thread tracing reading progress inside the website */}
      <div
        className="pointer-events-none h-px w-full origin-left"
        style={{
          background:
            'linear-gradient(90deg, rgba(201,164,92,0.5) 0%, rgba(232,214,163,0.95) 85%, #FFF2CC 100%)',
          transform: `scaleX(${scrollThread})`,
          transition: 'transform 120ms linear',
        }}
        aria-hidden="true"
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#C9A45C]/20 bg-[#140609]/98 px-6 pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#C9A45C]/15">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base tracking-[0.1em] text-[#E8D6A3]/90 hover:text-[#E8D6A3]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-[#C9A45C]/80 bg-[#570B19] px-6 py-3 text-sm font-medium tracking-[0.14em] text-[#E8D6A3]"
            >
              RSVP Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
