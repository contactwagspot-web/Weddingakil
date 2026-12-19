import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = WEDDING_CONFIG.gallery;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      aria-label="Wedding Photo Gallery"
      className="relative bg-[#140609] py-24 sm:py-32 px-5 sm:px-8 border-t border-[#C9A45C]/15"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs sm:text-sm tracking-[0.26em] text-[#C9A45C] uppercase mb-3">
            Captured Moments
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[0.03em] text-[#E8D6A3] text-balance">
            The Gallery
          </h2>
          <OrnamentalDivider className="mt-6" compact />
        </div>

        {/* Editorial asymmetric bento/masonry layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {photos.map((photo, index) => {
            const spanClass =
              photo.span === 'tall'
                ? 'lg:row-span-2'
                : photo.span === 'wide'
                  ? 'sm:col-span-2'
                  : '';
            const aspectClass =
              photo.span === 'tall'
                ? 'aspect-[3/4] lg:aspect-auto lg:h-full'
                : photo.span === 'wide'
                  ? 'aspect-[16/9]'
                  : 'aspect-[4/3]';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo: ${photo.title}`}
                className={`group relative overflow-hidden border border-[#C9A45C]/28 bg-[#1e060b] text-left transition-colors hover:border-[#E8D6A3]/75 focus-visible:border-[#E8D6A3] ${spanClass}`}
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  <img
                    src={photo.image}
                    alt={photo.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140609]/85 via-[#140609]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    aria-hidden="true"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] text-[#C9A45C] uppercase">
                      {photo.category}
                    </p>
                    <p className="mt-0.5 font-display text-xl sm:text-2xl text-[#E8D6A3] leading-tight">
                      {photo.title}
                    </p>
                  </div>
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#C9A45C]/50 bg-[#140609]/70 text-[#E8D6A3] opacity-90 transition-transform duration-300 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen accessible lightbox modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo lightbox: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c0305]/95 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#C9A45C]/45 bg-[#140609]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-[#C9A45C]/20 px-5 py-3.5">
              <p className="text-xs tracking-[0.2em] text-[#C9A45C] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')} · {activePhoto.category}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#C9A45C]/40 text-[#E8D6A3] transition-colors hover:border-[#E8D6A3] hover:bg-[#570B19]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#0c0305] p-3 sm:p-6 min-h-[300px]">
              <img
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#C9A45C]/55 bg-[#140609]/80 text-[#E8D6A3] transition-colors hover:border-[#E8D6A3] hover:bg-[#570B19]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#C9A45C]/55 bg-[#140609]/80 text-[#E8D6A3] transition-colors hover:border-[#E8D6A3] hover:bg-[#570B19]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="border-t border-[#C9A45C]/20 px-5 py-4 text-center">
              <h3 className="font-display text-2xl text-[#E8D6A3]">{activePhoto.title}</h3>
              <p className="mt-1 text-sm text-[#E8D6A3]/75">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
