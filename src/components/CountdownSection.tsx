import { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { getCountdownParts, padCountdownUnit } from '../utils/scrollMath';
import { OrnamentalDivider } from './OrnamentalDivider';

export function CountdownSection() {
  const [parts, setParts] = useState(() => getCountdownParts(WEDDING_CONFIG.weddingDateIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(getCountdownParts(WEDDING_CONFIG.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: padCountdownUnit(parts.days) },
    { label: 'Hours', value: padCountdownUnit(parts.hours) },
    { label: 'Minutes', value: padCountdownUnit(parts.minutes) },
    { label: 'Seconds', value: padCountdownUnit(parts.seconds) },
  ];

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="relative bg-velvet-deep py-24 sm:py-28 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
          Counting Every Moment
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
          {parts.isComplete ? 'The Celebration Has Begun' : 'Until We Say Forever'}
        </h2>
        <OrnamentalDivider className="mt-6 mb-14" compact />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="border border-[#C9A45C]/35 bg-[#140609]/80 px-4 py-8 sm:py-10 shadow-[0_16px_38px_rgba(0,0,0,0.45)]"
            >
              <div
                key={`${unit.label}-${unit.value}`}
                data-testid={`countdown-${unit.label.toLowerCase()}`}
                className="animate-digit font-display text-5xl sm:text-6xl lg:text-7xl font-medium text-gold-gradient tabular-nums leading-none"
              >
                {unit.value}
              </div>
              <p className="mt-4 text-xs sm:text-[13px] tracking-[0.24em] text-[#C9A45C] uppercase">
                {unit.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm tracking-[0.14em] text-[#E8D6A3]/75">
          {WEDDING_CONFIG.weddingDateDisplay} · {WEDDING_CONFIG.ceremonyTimeDisplay}
        </p>
      </div>
    </section>
  );
}
