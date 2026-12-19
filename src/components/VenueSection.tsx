import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { clamp01 } from '../utils/scrollMath';
import { OrnamentalDivider } from './OrnamentalDivider';

export function VenueSection() {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = imageWrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!imageWrapRef.current) return;
        const rect = imageWrapRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = clamp01((vh - rect.top) / (vh + rect.height));
        setParallaxOffset((progress - 0.5) * 34);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const { venue } = WEDDING_CONFIG;

  return (
    <section
      id="venue"
      aria-label="Wedding Venue and Hall"
      className="relative bg-velvet py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
            The Venue
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
            An Evening of Candlelit Grandeur
          </h2>
          <OrnamentalDivider className="mt-6" compact />
        </div>

        {/* Full-width cinematic venue photography with gold frame & scroll parallax */}
        <div
          ref={imageWrapRef}
          className={`ornate-frame group bg-[#140609] p-2 sm:p-3 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#2b070e]">
            <img
              src={venue.image}
              alt={venue.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-[112%] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] will-change-transform"
              style={{
                transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.06)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140609]/80 via-[#140609]/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#E8D6A3] font-medium">
                  {venue.name}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#E8D6A3]/80">
                  {venue.address}
                </p>
              </div>
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-[#C9A45C]/80 bg-[#140609]/80 px-5 py-2.5 text-xs tracking-[0.16em] text-[#E8D6A3] backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors hover:border-[#E8D6A3] hover:bg-[#570B19]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* Clean 3-column venue details beneath the showcase photo */}
        <div className="mt-12 grid gap-8 md:grid-cols-3 border-t border-[#C9A45C]/20 pt-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-[#C9A45C]">
              <Calendar className="h-4 w-4 shrink-0" />
              <span className="text-xs tracking-[0.2em] uppercase">Date</span>
            </div>
            <p className="font-display text-2xl text-[#E8D6A3]">{venue.dateLabel}</p>
            <p className="text-sm text-[#E8D6A3]/70">{WEDDING_CONFIG.weddingDayDisplay}</p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-[#C9A45C]">
              <Clock className="h-4 w-4 shrink-0" />
              <span className="text-xs tracking-[0.2em] uppercase">Timing</span>
            </div>
            <p className="font-display text-2xl text-[#E8D6A3]">{WEDDING_CONFIG.ceremonyTimeDisplay}</p>
            <p className="text-sm text-[#E8D6A3]/70">{venue.timeLabel}</p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-[#C9A45C]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="text-xs tracking-[0.2em] uppercase">Location</span>
            </div>
            <p className="font-display text-xl text-[#E8D6A3] leading-snug">{venue.address}</p>
            <p className="text-sm text-[#E8D6A3]/70">{venue.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
