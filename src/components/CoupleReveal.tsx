import { useEffect, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { clamp01 } from '../utils/scrollMath';
import { AtmosphereLayer } from './AtmosphereLayer';
import { OrnamentalDivider } from './OrnamentalDivider';
import { RoyalMandala } from './RoyalMandala';

export function CoupleReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealProgress, setRevealProgress] = useState(0);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Begins entering when section top hits bottom of viewport, settles neatly at center
      const p = clamp01((vh * 0.92 - rect.top) / (vh * 0.72));
      setRevealProgress(p);
      if (p > 0.35) {
        setTextRevealed(true);
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        update();
      });
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Portrait starts above the ornamental frame and descends smoothly into place
  const portraitTranslateY = (1 - revealProgress) * -96;
  const portraitScale = 1.08 - revealProgress * 0.08;
  const glowOpacity = revealProgress * 0.75;
  const clipTop = (1 - revealProgress) * 28;

  const letters = WEDDING_CONFIG.coupleDisplay.split('');

  return (
    <section
      id="couple"
      ref={sectionRef}
      aria-label="Bride and Groom Portrait Reveal"
      className="relative overflow-x-clip bg-velvet-deep py-20 sm:py-24 lg:py-24 px-5 sm:px-8"
    >
      <AtmosphereLayer variant="subtle" className="absolute inset-0" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-4">
          {WEDDING_CONFIG.heroKicker}
        </p>

        {/* Portrait framed inside an antique gold arch/border with golden ambient backlight */}
        <div className="relative mt-2 mb-8 w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
          {/* Rotating antique gold heritage mandala halo behind portrait */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700"
            style={{ opacity: revealProgress * 0.65 }}
            aria-hidden="true"
          >
            <RoyalMandala size={520} />
          </div>

          {/* Soft golden backlight halo */}
          <div
            className="pointer-events-none absolute -inset-8 sm:-inset-12 rounded-full blur-3xl transition-opacity duration-500"
            style={{
              opacity: glowOpacity,
              background:
                'radial-gradient(circle, rgba(201,164,92,0.42) 0%, rgba(114,23,42,0.28) 48%, transparent 74%)',
            }}
            aria-hidden="true"
          />

          {/* Outer gold ornamental frame */}
          <div className="ornate-frame bg-[#140609] p-2.5 sm:p-3">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#2b070e]">
              <img
                src={WEDDING_CONFIG.couplePortrait.image}
                alt={WEDDING_CONFIG.couplePortrait.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-150 will-change-transform"
                style={{
                  transform: `translate3d(0, ${portraitTranslateY}px, 0) scale(${portraitScale})`,
                  clipPath: `inset(${clipTop}% 0% 0% 0%)`,
                  opacity: Math.max(0.25, revealProgress),
                }}
              />
              {/* Measured inner edge shadow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow: 'inset 0 0 42px rgba(20,6,9,0.55)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Delicate corner diamond accents */}
          <span
            className="pointer-events-none absolute -left-2.5 -top-2.5 h-3 w-3 rotate-45 border border-[#C9A45C] bg-[#140609]"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -right-2.5 -top-2.5 h-3 w-3 rotate-45 border border-[#C9A45C] bg-[#140609]"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-3 w-3 rotate-45 border border-[#C9A45C] bg-[#140609]"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-3 w-3 rotate-45 border border-[#C9A45C] bg-[#140609]"
            aria-hidden="true"
          />
        </div>

        {/* Staggered letter-by-letter display name reveal */}
        <h2
          aria-label={WEDDING_CONFIG.coupleDisplay}
          className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.06em] text-[#E8D6A3] leading-tight text-balance"
        >
          {letters.map((char, index) => (
            <span
              key={`${char}-${index}`}
              aria-hidden="true"
              className="inline-block transition-all duration-700"
              style={{
                transitionDelay: `${index * 45}ms`,
                opacity: textRevealed ? 1 : 0,
                transform: textRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h2>

        <OrnamentalDivider className="my-6" />

        <p
          className="font-display text-xl sm:text-2xl italic tracking-[0.08em] text-[#E8D6A3]/90 transition-all duration-700 delay-300"
          style={{
            opacity: textRevealed ? 1 : 0,
            transform: textRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
          }}
        >
          {WEDDING_CONFIG.weddingDateDisplay}
        </p>
        <p className="mt-2 text-xs sm:text-sm tracking-[0.2em] text-[#C9A45C]/85">
          {WEDDING_CONFIG.weddingDayDisplay} · {WEDDING_CONFIG.ceremonyTimeDisplay}
        </p>
      </div>
    </section>
  );
}
