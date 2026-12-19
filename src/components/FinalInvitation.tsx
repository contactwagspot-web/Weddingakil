import { ArrowUp } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { AtmosphereLayer } from './AtmosphereLayer';
import { OrnamentalDivider } from './OrnamentalDivider';
import { RoyalMandala } from './RoyalMandala';

export function FinalInvitation() {
  return (
    <>
      <section
        aria-label="Final Wedding Invitation"
        className="relative overflow-hidden bg-[#140609] py-28 sm:py-36 px-5 sm:px-8 border-t border-[#C9A45C]/20"
      >
        {/* Subtle echo of the opened burgundy rose invitation backdrop */}
        <img
          src="/frames/frame_239.webp"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.22]"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(53,8,16,0.68) 0%, rgba(20,6,9,0.95) 85%)',
          }}
          aria-hidden="true"
        />

        <AtmosphereLayer variant="finale" className="absolute inset-0" />

        <RoyalMandala
          size={440}
          className="absolute -left-44 -bottom-44 opacity-35 hidden sm:block"
        />
        <RoyalMandala
          size={440}
          reverse
          className="absolute -right-44 -top-44 opacity-35 hidden sm:block"
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="ornate-frame bg-[#1b050a]/85 px-6 py-14 sm:px-14 sm:py-20 text-center backdrop-blur-sm">
            <p className="text-xs sm:text-sm tracking-[0.28em] text-[#C9A45C] uppercase">
              With Love &amp; Gratitude
            </p>

            <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.06em] text-gold-gradient leading-tight">
              {WEDDING_CONFIG.coupleDisplay}
            </h2>

            <OrnamentalDivider className="my-8" />

            <p className="font-display text-2xl sm:text-3xl italic text-[#E8D6A3]/95">
              {WEDDING_CONFIG.weddingDateDisplay}
            </p>
            <p className="mt-2 text-xs sm:text-sm tracking-[0.18em] text-[#C9A45C]/85">
              {WEDDING_CONFIG.weddingDayDisplay} · {WEDDING_CONFIG.ceremonyTimeDisplay}
            </p>

            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[#E8D6A3]/80 text-balance">
              Your presence and blessings are the greatest gift we could ask for as we begin our forever together.
            </p>

            <p className="mt-10 font-display text-2xl sm:text-3xl font-medium tracking-[0.1em] text-[#E8D6A3] uppercase text-balance">
              We can&rsquo;t wait to celebrate with you.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C9A45C]/20 bg-[#110407] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.16em] text-[#E8D6A3]/65">
          <p>
            {WEDDING_CONFIG.coupleDisplay} · {WEDDING_CONFIG.weddingDateDisplay}
          </p>
          <a
            href="#invitation"
            className="inline-flex items-center gap-2 text-[#C9A45C] transition-colors hover:text-[#E8D6A3]"
          >
            Back to Invitation
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
