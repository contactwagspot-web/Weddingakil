import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG, type WeddingEvent } from '../data/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';

function getEntranceTransform(entrance: WeddingEvent['entrance'], visible: boolean): string {
  if (visible) return 'translate3d(0, 0, 0)';
  switch (entrance) {
    case 'from-left':
      return 'translate3d(-44px, 0, 0)';
    case 'from-right':
      return 'translate3d(44px, 0, 0)';
    case 'from-bottom-left':
      return 'translate3d(-28px, 38px, 0)';
    case 'from-bottom-right':
      return 'translate3d(28px, 38px, 0)';
  }
}

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 4.5,
      ry: px * 4.5,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : getEntranceTransform(event.entrance, false),
        transition: tilt.active
          ? 'transform 120ms ease-out, border-color 220ms ease, box-shadow 220ms ease'
          : `opacity 750ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 90}ms, transform 750ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 90}ms, border-color 220ms ease, box-shadow 220ms ease`,
      }}
      className="group relative flex flex-col overflow-hidden border border-[#C9A45C]/30 bg-[#1e060b]/90 hover:border-[#E8D6A3]/70 hover:shadow-[0_22px_50px_rgba(0,0,0,0.58),0_0_24px_rgba(201,164,92,0.12)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b070e]">
        <img
          src={event.image}
          alt={event.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1e060b] via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs tracking-[0.22em] text-[#C9A45C] uppercase">
          0{index + 1}. Celebration
        </p>

        <h3 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-[0.02em] text-[#E8D6A3]">
          {event.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#E8D6A3]/80 flex-1">
          {event.description}
        </p>

        <div className="mt-6 space-y-2.5 border-t border-[#C9A45C]/20 pt-5 text-sm text-[#E8D6A3]/85">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 text-[#C9A45C] shrink-0" />
            <span>{event.dateLabel}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#C9A45C] shrink-0" />
            <span>{event.timeLabel}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-[#C9A45C] shrink-0" />
            <span>{event.venueLabel}</span>
          </div>
        </div>

        <p className="mt-5 text-xs italic tracking-[0.08em] text-[#C9A45C]/85">
          Attire · {event.dressNote}
        </p>
      </div>
    </article>
  );
}

export function EventsSection() {
  return (
    <section
      id="events"
      aria-label="Wedding Functions and Celebrations"
      className="relative overflow-x-clip bg-velvet-deep py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
            Wedding Functions
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
            Three Days of Timeless Celebrations
          </h2>
          <OrnamentalDivider className="mt-6" compact />
        </div>

        <div className="grid gap-8 md:grid-cols-2 items-stretch">
          {WEDDING_CONFIG.events.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
