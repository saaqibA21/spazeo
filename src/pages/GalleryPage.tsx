import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

export const GalleryPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) =>
          i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  return (
    <div className="pt-20">
      <section className="bg-obsidian text-ivory py-20 lg:py-24 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.04]">
              Field, Warehouse &amp; Port Gallery
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl">
              Moments from farm-gate procurement, grading warehouses, commodity inspection, and maritime container operations across our export corridors.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal
              key={item.src}
              variant="scale"
              delay={(idx % 3) * 80}
              className="break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group block w-full bg-linen border border-ink/10 rounded-sm overflow-hidden text-left hover:border-crimson transition-colors"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="px-4 py-3 border-t border-ink/10">
                  <p className="text-xs font-medium text-ink/80">{item.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:bg-crimson hover:border-crimson transition-colors"
            aria-label="Close gallery view"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            className="absolute left-4 sm:left-8 w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:bg-gold hover:text-obsidian transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_ITEMS[activeIndex].src}
              alt={GALLERY_ITEMS[activeIndex].caption}
              className="max-h-[78vh] w-auto object-contain rounded-sm"
            />
            <p className="text-sm text-ivory/85 text-center">
              {GALLERY_ITEMS[activeIndex].caption}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 sm:right-8 w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:bg-gold hover:text-obsidian transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
