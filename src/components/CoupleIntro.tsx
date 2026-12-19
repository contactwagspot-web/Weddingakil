import { useEffect, useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import { RoyalMandala } from './RoyalMandala';

export function CoupleIntro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealStyle = (delayMs: number) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
    transition: `opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
  });

  return (
    <section
      aria-label="Romantic Introduction"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#140609] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" aria-hidden="true">
        <RoyalMandala size={560} reverse />
      </div>
      <div className="relative mx-auto max-w-3xl text-center">
        <p
          style={revealStyle(0)}
          className="text-xs sm:text-sm tracking-[0.24em] text-[#C9A45C] uppercase"
        >
          {WEDDING_CONFIG.invitationHeadline}
        </p>

        <div style={revealStyle(120)} className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-6">
          <h3 className="font-display text-5xl sm:text-6xl font-medium tracking-[0.04em] text-[#E8D6A3]">
            {WEDDING_CONFIG.groomName}
          </h3>
          <span className="font-display text-3xl sm:text-4xl italic text-[#C9A45C]" aria-hidden="true">
            &amp;
          </span>
          <h3 className="font-display text-5xl sm:text-6xl font-medium tracking-[0.04em] text-[#E8D6A3]">
            {WEDDING_CONFIG.brideName}
          </h3>
        </div>

        <div style={revealStyle(220)}>
          <OrnamentalDivider className="my-9" />
        </div>

        <p
          style={revealStyle(320)}
          className="mx-auto max-w-2xl text-base sm:text-lg leading-[1.8] text-[#E8D6A3]/85 text-balance"
        >
          {WEDDING_CONFIG.introductionParagraph}
        </p>

        <p
          style={revealStyle(420)}
          className="mt-8 font-display text-xl sm:text-2xl italic text-[#C9A45C]"
        >
          {WEDDING_CONFIG.weddingDateDisplay}
        </p>

        <p
          style={revealStyle(500)}
          className="mt-3 text-xs sm:text-sm tracking-[0.14em] text-[#E8D6A3]/65"
        >
          {WEDDING_CONFIG.familyBlessing}
        </p>
      </div>
    </section>
  );
}
