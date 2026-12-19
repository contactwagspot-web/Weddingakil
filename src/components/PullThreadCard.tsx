import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import {
  computePullCardTransforms,
  dragDistanceToProgress,
  shouldLockOpenOnRelease,
} from '../utils/threadPhysics';
import { OrnamentalDivider } from './OrnamentalDivider';
import { RoyalMandala } from './RoyalMandala';

const MAX_PULL_PX = 148;

const SPARK_POSITIONS = [
  { x: '-165px', y: '-120px', delay: '0ms', size: 6 },
  { x: '170px', y: '-115px', delay: '60ms', size: 5 },
  { x: '-195px', y: '-24px', delay: '90ms', size: 7 },
  { x: '198px', y: '-18px', delay: '40ms', size: 6 },
  { x: '-150px', y: '92px', delay: '120ms', size: 5 },
  { x: '158px', y: '96px', delay: '80ms', size: 6 },
  { x: '-78px', y: '-165px', delay: '30ms', size: 6 },
  { x: '84px', y: '-160px', delay: '110ms', size: 5 },
  { x: '-42px', y: '148px', delay: '140ms', size: 5 },
  { x: '48px', y: '152px', delay: '70ms', size: 6 },
];

export function PullThreadCard() {
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const dragStartYRef = useRef<number | null>(null);
  const dragStartProgressRef = useRef(0);
  const dragMovedRef = useRef(false);
  const animRafRef = useRef<number | null>(null);

  const animateProgressTo = useCallback((target: number, durationMs: number = 680) => {
    if (animRafRef.current !== null) {
      window.cancelAnimationFrame(animRafRef.current);
    }
    const startVal = progress;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = startVal + (target - startVal) * eased;
      setProgress(next);
      if (t < 1) {
        animRafRef.current = window.requestAnimationFrame(step);
      } else {
        animRafRef.current = null;
        setIsOpen(target >= 0.99);
      }
    };

    animRafRef.current = window.requestAnimationFrame(step);
  }, [progress]);

  useEffect(() => {
    return () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (animRafRef.current !== null) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    dragStartProgressRef.current = progress;
    dragMovedRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = e.clientY - dragStartYRef.current;
    if (Math.abs(deltaY) > 6) {
      dragMovedRef.current = true;
    }
    const next = dragDistanceToProgress(
      dragStartProgressRef.current * MAX_PULL_PX + deltaY,
      MAX_PULL_PX,
    );
    setProgress(next);
  };

  const handlePointerEnd = () => {
    if (dragStartYRef.current === null) return;
    dragStartYRef.current = null;
    setIsDragging(false);

    // Quick tap/click toggles seamlessly if the user didn't drag far
    if (!dragMovedRef.current) {
      const target = isOpen || progress > 0.5 ? 0 : 1;
      animateProgressTo(target, 920);
      return;
    }

    const lockOpen = shouldLockOpenOnRelease(progress, 0.4);
    animateProgressTo(lockOpen ? 1 : 0, 620);
  };

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({
      rx: -py * 5,
      ry: px * 6,
    });
  };

  const handleCardPointerLeave = () => {
    setCardTilt({ rx: 0, ry: 0 });
  };

  const t = computePullCardTransforms(progress);
  const cordHeight = 32 + progress * 56;

  return (
    <section
      id="pull-card"
      aria-label="Interactive Pull-Thread 3D Wedding Invitation Card"
      className="relative overflow-hidden bg-velvet-deep py-16 sm:py-20 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      {/* Delicate rotating gold heritage mandalas framing the stage */}
      <RoyalMandala
        size={520}
        className="absolute -left-48 top-1/2 -translate-y-1/2 opacity-40 hidden lg:block"
      />
      <RoyalMandala
        size={480}
        reverse
        className="absolute -right-44 top-1/2 -translate-y-1/2 opacity-35 hidden lg:block"
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
          Royal Keepsake
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
          Pull the Silk Cord to Unfold
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#E8D6A3]/75">
          {progress > 0.85
            ? 'Every celebration detail revealed inside our keepsake invitation.'
            : 'Drag the golden tassel downward—or tap it—to unseal our 3D wedding card.'}
        </p>

        {/* Interactive Stage */}
        <div
          className="relative mt-6 sm:mt-8 flex flex-col items-center justify-center min-h-[500px] sm:min-h-[540px]"
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardPointerLeave}
        >
          {/* Ambient golden radiance behind the 3D card */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] sm:h-[460px] sm:w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-opacity duration-500"
            style={{
              opacity: 0.25 + progress * 0.6,
              background:
                'radial-gradient(circle, rgba(201,164,92,0.34) 0%, rgba(114,23,42,0.35) 50%, transparent 76%)',
            }}
            aria-hidden="true"
          />

          {/* Celebratory golden stardust burst when opened */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            {SPARK_POSITIONS.map((spark, idx) => (
              <span
                key={idx}
                className="absolute block rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  background: 'radial-gradient(circle, #FFF3CC 0%, #C9A45C 70%, transparent 100%)',
                  boxShadow: '0 0 14px rgba(232,214,163,0.9)',
                  opacity: t.sparkBurstActive ? 0.92 : 0,
                  transform: t.sparkBurstActive
                    ? `translate3d(${spark.x}, ${spark.y}, 0) scale(1)`
                    : 'translate3d(0, 0, 0) scale(0.2)',
                  transitionDelay: spark.delay,
                }}
              />
            ))}
          </div>

          {/* 3D Perspective Folio Card */}
          <div
            className="relative w-full max-w-[300px] sm:max-w-[335px] md:max-w-[345px] transition-transform duration-500"
            style={{
              perspective: '1600px',
              // Shift gently right on desktop as the left cover unfolds so the full open spread stays centered
              transform: progress > 0.35 ? `translate3d(clamp(0px, 8vw, ${Math.round(progress * 115)}px), 0, 0)` : 'translate3d(0, 0, 0)',
            }}
          >
            <div
              className="relative aspect-[3/4] w-full transition-transform duration-200 will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translate3d(0, ${t.cardLiftY}px, 0) scale(${t.cardScale}) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
              }}
            >
              {/* Inner Card Base (Always sits behind the opening cover, revealing ALL wedding details) */}
              <div
                className="absolute inset-0 flex flex-col justify-between border border-[#C9A45C]/65 bg-[#1b050a] p-5 sm:p-7 text-center shadow-[0_30px_80px_rgba(0,0,0,0.78)]"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse at 50% 20%, rgba(114,23,42,0.48) 0%, rgba(20,6,9,0.98) 78%)',
                }}
              >
                {/* Inner fine double gold frame */}
                <div className="pointer-events-none absolute inset-2.5 border border-[#C9A45C]/30" aria-hidden="true" />
                <div className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[#E8D6A3]/70" aria-hidden="true" />
                <div className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[#E8D6A3]/70" aria-hidden="true" />
                <div className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#E8D6A3]/70" aria-hidden="true" />
                <div className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#E8D6A3]/70" aria-hidden="true" />

                <div
                  className="relative flex h-full flex-col justify-between py-2"
                  style={{
                    opacity: t.innerContentOpacity,
                    transform: `translate3d(0, ${t.innerContentTranslateY}px, 0)`,
                    transition: isDragging ? 'none' : 'opacity 280ms ease, transform 280ms ease',
                  }}
                >
                  <div>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.28em] text-[#C9A45C] uppercase">
                      Together With Their Families
                    </p>
                    <h3 className="mt-2 font-display text-4xl sm:text-5xl font-medium tracking-[0.04em] text-gold-gradient leading-none">
                      {WEDDING_CONFIG.coupleDisplay}
                    </h3>
                    <OrnamentalDivider compact className="my-3.5" />
                    <p className="font-display text-lg sm:text-xl italic text-[#E8D6A3]">
                      {WEDDING_CONFIG.weddingDateDisplay}
                    </p>
                    <p className="mt-0.5 text-[11px] tracking-[0.18em] text-[#C9A45C]/90">
                      {WEDDING_CONFIG.weddingDayDisplay} · {WEDDING_CONFIG.ceremonyTimeDisplay}
                    </p>
                  </div>

                  {/* Full Wedding Schedule Summary inside the 3D Card */}
                  <div className="my-2 space-y-1.5 border-y border-[#C9A45C]/25 py-2.5 text-left text-xs">
                    {WEDDING_CONFIG.events.map((ev) => (
                      <div key={ev.id} className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-[15px] text-[#E8D6A3] leading-tight">
                          {ev.title}
                        </span>
                        <span className="shrink-0 text-[10px] tracking-[0.08em] text-[#C9A45C] tabular-nums">
                          {ev.dateLabel.replace(' 2027', '')} · {ev.timeLabel.split('–')[0].trim()}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] leading-snug text-[#E8D6A3]/75 px-1">
                      {WEDDING_CONFIG.venue.name}
                    </p>
                    <a
                      href="#rsvp"
                      className="inline-flex min-h-[36px] items-center justify-center border border-[#C9A45C]/80 bg-[#570B19]/90 px-5 py-1.5 text-[11px] tracking-[0.18em] text-[#E8D6A3] uppercase transition-colors hover:border-[#E8D6A3] hover:bg-[#72172A]"
                    >
                      Confirm RSVP
                    </a>
                  </div>
                </div>
              </div>

              {/* 3D Hinged Velvet Front Cover (swings open left like a real luxury folio card) */}
              <div
                className="absolute inset-0 origin-left pointer-events-none will-change-transform"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${t.coverRotateY}deg)`,
                }}
              >
                {/* Front Face: Embossed Deep Burgundy Velvet Cover */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-between border border-[#C9A45C]/70 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    backgroundColor: '#350810',
                    backgroundImage:
                      'radial-gradient(ellipse at 50% 42%, #72172A 0%, #460914 48%, #210509 100%)',
                  }}
                >
                  {/* Gold sheen sweep across front cover */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(125deg, transparent 22%, rgba(232,214,163,0.14) 48%, transparent 72%)',
                      transform: `translate3d(${(progress - 0.5) * 180}px, 0, 0)`,
                    }}
                    aria-hidden="true"
                  />

                  <div className="pointer-events-none absolute inset-3 border border-[#C9A45C]/45" aria-hidden="true" />
                  <div className="pointer-events-none absolute inset-4 border border-[#C9A45C]/20" aria-hidden="true" />

                  <p className="relative pt-3 text-[11px] tracking-[0.28em] text-[#E8D6A3]/80 uppercase">
                    Royal Invitation
                  </p>

                  {/* Silk Ribbon Band */}
                  <div className="relative flex w-full items-center justify-center my-auto">
                    <div
                      className="h-11 w-[124%] -mx-[12%] shadow-[0_6px_16px_rgba(0,0,0,0.6)] transition-transform duration-150"
                      style={{
                        background:
                          'linear-gradient(180deg, #8c1c31 0%, #570B19 48%, #350810 100%)',
                        borderTop: '1px solid rgba(201,164,92,0.45)',
                        borderBottom: '1px solid rgba(201,164,92,0.45)',
                        opacity: t.ribbonOpacity,
                        transform: `scaleX(${t.ribbonScaleX})`,
                      }}
                    />

                    {/* Sculpted Gold Wax Seal */}
                    <div
                      className="absolute flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full shadow-[0_12px_28px_rgba(0,0,0,0.68),inset_0_2px_6px_rgba(255,240,200,0.45)]"
                      style={{
                        background:
                          'radial-gradient(circle at 32% 28%, #f0d799 0%, #c9a45c 45%, #845922 88%, #543611 100%)',
                        opacity: t.sealOpacity,
                        transform: `scale(${t.sealScale})`,
                      }}
                    >
                      <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full border border-[#543611]/55 bg-[#72172A]/85 shadow-inner">
                        <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] text-[#E8D6A3] whitespace-nowrap">
                          A&amp;R
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative pb-3 text-center">
                    <p className="font-display text-xl sm:text-2xl tracking-[0.18em] text-[#E8D6A3] uppercase">
                      Save the Date
                    </p>
                    <OrnamentalDivider compact className="mt-2" />
                  </div>
                </div>

                {/* Inner Left Back Face (visible once the cover swings open past 90deg) */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center border border-[#C9A45C]/50 p-6 text-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    backgroundColor: '#28060c',
                    backgroundImage:
                      'radial-gradient(circle at 50% 50%, rgba(114,23,42,0.42) 0%, #160408 82%)',
                  }}
                >
                  <div className="pointer-events-none absolute inset-3 border border-[#C9A45C]/25" aria-hidden="true" />
                  <RoyalMandala size={240} className="opacity-55" />
                  <p className="absolute font-display text-2xl italic text-[#E8D6A3]/90 whitespace-nowrap">
                    A&amp;R
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Braided Silk Pull Thread & Gold Tassel Hanging Below Card */}
          <div className="relative z-20 -mt-2 flex flex-col items-center">
            {/* Vertical braided gold silk cord */}
            <div
              className="w-[3px] origin-top transition-[height] duration-75"
              style={{
                height: `${cordHeight}px`,
                background:
                  'repeating-linear-gradient(180deg, #E8D6A3 0px, #C9A45C 4px, #7b5822 8px, #C9A45C 12px)',
                boxShadow: '0 0 10px rgba(201,164,92,0.38)',
              }}
              aria-hidden="true"
            />

            {/* Draggable / Tappable Golden Tassel Handle */}
            <button
              type="button"
              data-testid="pull-thread-handle"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              aria-label={
                progress > 0.75
                  ? 'Push or tap tassel to fold the 3D invitation card closed'
                  : 'Pull down or tap golden silk tassel to open the 3D invitation card'
              }
              aria-pressed={isOpen}
              className="group relative flex flex-col items-center touch-none cursor-grab active:cursor-grabbing focus-visible:outline-none"
            >
              {/* Sculpted Tassel SVG */}
              <svg
                width="48"
                height="64"
                viewBox="0 0 48 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`drop-shadow-[0_10px_18px_rgba(0,0,0,0.7)] transition-transform duration-150 group-hover:scale-105 ${
                  !isDragging && progress < 0.08 ? 'animate-tassel-sway' : ''
                }`}
              >
                <defs>
                  <linearGradient id="goldCap" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF0C4" />
                    <stop offset="50%" stopColor="#C9A45C" />
                    <stop offset="100%" stopColor="#7A561F" />
                  </linearGradient>
                  <linearGradient id="crimsonSilk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9E223A" />
                    <stop offset="60%" stopColor="#570B19" />
                    <stop offset="100%" stopColor="#2E050D" />
                  </linearGradient>
                </defs>
                <circle cx="24" cy="6" r="4.5" stroke="url(#goldCap)" strokeWidth="2" fill="#140609" />
                <path d="M16 18 C16 11 32 11 32 18 L34 25 L14 25 Z" fill="url(#goldCap)" />
                <rect x="13" y="24" width="22" height="4" rx="2" fill="#E8D6A3" />
                <path d="M15 28 L9 60 L15 58 L19 62 L24 58 L29 62 L33 58 L39 60 L33 28 Z" fill="url(#crimsonSilk)" />
                <path d="M18 28 L15 58 M24 28 L24 58 M30 28 L33 58" stroke="#C9A45C" strokeWidth="0.9" strokeOpacity="0.65" />
              </svg>

              <span className="mt-2 border border-[#C9A45C]/45 bg-[#140609]/85 px-4 py-1.5 text-[11px] tracking-[0.2em] text-[#E8D6A3] uppercase whitespace-nowrap transition-colors group-hover:border-[#E8D6A3] group-hover:bg-[#570B19]/80">
                {progress > 0.75 ? 'Tap to Close Card' : 'Pull Thread Down'}
              </span>
            </button>

            {progress > 0.75 && (
              <button
                type="button"
                onClick={() => animateProgressTo(0, 720)}
                className="mt-3 inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#C9A45C] hover:text-[#E8D6A3]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Fold &amp; Replay
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
