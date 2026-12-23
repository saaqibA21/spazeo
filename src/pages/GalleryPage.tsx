import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

const COUNT = GALLERY_ITEMS.length;
const STEP_DEG = 360 / COUNT;
const SPIN_DEG_PER_SEC = 10;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 540) % 360 - 180;
}

export const GalleryPage: React.FC = () => {
  const [centerIdx, setCenterIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const orbitDegRef = useRef(0);
  const targetDegRef = useRef<number | null>(null);
  const resumeAtRef = useRef<number>(0);
  const lightboxOpenRef = useRef(false);
  const hoveredRef = useRef(false);
  const centerIdxRef = useRef(0);
  const stageWidthRef = useRef(1100);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startOrbit: 0,
    moved: false,
  });

  useEffect(() => {
    lightboxOpenRef.current = lightboxIdx !== null;
  }, [lightboxIdx]);

  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        stageWidthRef.current = stageRef.current.clientWidth || 1100;
      }
    };

    const applyCarousel = (orbitDeg: number) => {
      const stageW = stageWidthRef.current;
      const isCompact = stageW < 640;
      const radiusX = isCompact ? stageW * 0.46 : Math.min(460, stageW * 0.42);

      let bestIdx = 0;
      let bestAbs = 360;

      for (let i = 0; i < COUNT; i++) {
        const relDeg = normalizeDeg(i * STEP_DEG + orbitDeg);
        const absDeg = Math.abs(relDeg);
        if (absDeg < bestAbs) {
          bestAbs = absDeg;
          bestIdx = i;
        }

        const el = cardRefs.current[i];
        if (!el) continue;

        const rad = (relDeg * Math.PI) / 180;
        const depth = Math.cos(rad);
        const x = Math.sin(rad) * radiusX;
        const y = (1 - depth) * (isCompact ? -8 : -16);
        const scale = 0.54 + 0.46 * ((depth + 1) / 2);
        const rotateY = -Math.sin(rad) * 34;
        const zIndex = Math.round((depth + 1) * 50);

        let opacity = 0.14;
        if (depth > -0.25) {
          opacity = 0.22 + 0.78 * Math.pow((depth + 0.25) / 1.25, 1.35);
        }

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(
          1
        )}px), 0) perspective(1200px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(
          3
        )})`;
        el.style.zIndex = String(zIndex);
        el.style.opacity = opacity.toFixed(3);
      }

      if (bestIdx !== centerIdxRef.current) {
        centerIdxRef.current = bestIdx;
        setCenterIdx(bestIdx);
      }
    };

    updateWidth();
    applyCarousel(orbitDegRef.current);
    window.addEventListener('resize', updateWidth);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;

      if (dragRef.current.active) {
        applyCarousel(orbitDegRef.current);
      } else if (targetDegRef.current !== null) {
        const diff = normalizeDeg(targetDegRef.current - orbitDegRef.current);
        if (Math.abs(diff) < 0.2) {
          orbitDegRef.current = targetDegRef.current;
          targetDegRef.current = null;
        } else {
          orbitDegRef.current += diff * 0.14;
        }
        applyCarousel(orbitDegRef.current);
      } else if (!lightboxOpenRef.current && !hoveredRef.current && now >= resumeAtRef.current) {
        orbitDegRef.current = (orbitDegRef.current - (dt / 1000) * SPIN_DEG_PER_SEC) % 360;
        applyCarousel(orbitDegRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const focusIndex = (idx: number) => {
    const desired = -idx * STEP_DEG;
    const diff = normalizeDeg(desired - orbitDegRef.current);
    targetDegRef.current = orbitDegRef.current + diff;
    resumeAtRef.current = performance.now() + 1800;
  };

  const handleCardClick = (idx: number) => {
    if (dragRef.current.moved) return;
    if (idx === centerIdx) {
      setLightboxIdx(idx);
    } else {
      focusIndex(idx);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-carousel-control]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOrbit: orbitDegRef.current,
      moved: false,
    };
    targetDegRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    orbitDegRef.current = dragRef.current.startOrbit + dx * 0.28;
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (dragRef.current.moved) {
      const nearest = centerIdxRef.current;
      const desired = -nearest * STEP_DEG;
      const diff = normalizeDeg(desired - orbitDegRef.current);
      targetDegRef.current = orbitDegRef.current + diff;
      resumeAtRef.current = performance.now() + 1500;
      setTimeout(() => {
        dragRef.current.moved = false;
      }, 60);
    }
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % COUNT));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + COUNT) % COUNT));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  return (
    <div className="pt-20 bg-obsidian text-ivory min-h-screen">
      {/* Header */}
      <section className="pt-14 pb-6 lg:pt-16 lg:pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04]">
              Field, Warehouse &amp; Port Gallery
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-sm sm:text-base text-ivory/70 max-w-md leading-relaxed">
              Hover or select any frame to inspect our agricultural sourcing, grading, and export operations up close.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3D Orbital Carousel Stage */}
      <section
        className="relative overflow-hidden pb-16 pt-4 select-none cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          hoveredRef.current = false;
          handlePointerUp();
        }}
      >
        {/* Subtle Architectural Radial Glow & Floor Perspective Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(195,1,42,0.14) 0%, rgba(20,11,13,0) 70%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-24 h-44 pointer-events-none opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,199,64,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,199,64,0.18) 1px, transparent 1px)',
            backgroundSize: '64px 36px',
            transform: 'perspective(500px) rotateX(68deg)',
            transformOrigin: 'center bottom',
            maskImage: 'radial-gradient(ellipse 75% 80% at 50% 60%, black 20%, transparent 75%)',
          }}
        />

        {/* Orbital Cards */}
        <div
          ref={stageRef}
          className="relative isolate z-10 max-w-7xl mx-auto h-[340px] sm:h-[430px] lg:h-[470px]"
        >
          <svg
            viewBox="0 0 1000 220"
            className="absolute left-1/2 bottom-2 -translate-x-1/2 w-[92%] max-w-[960px] h-auto pointer-events-none opacity-35"
            aria-hidden="true"
          >
            <ellipse
              cx="500"
              cy="110"
              rx="470"
              ry="74"
              fill="none"
              stroke="#FFC740"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
          </svg>

          {GALLERY_ITEMS.map((item, idx) => {
            const isCenter = idx === centerIdx;
            return (
              <button
                key={item.src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => {
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                onClick={() => handleCardClick(idx)}
                aria-label={`Inspect ${item.caption}`}
                className={`absolute left-1/2 top-1/2 w-[210px] h-[250px] sm:w-[290px] sm:h-[330px] lg:w-[320px] lg:h-[360px] rounded-sm overflow-hidden text-left border transition-colors duration-300 shadow-2xl will-change-transform focus:outline-none ${
                  isCenter
                    ? 'border-gold/75 bg-burgundy ring-2 ring-crimson/60'
                    : 'border-ivory/20 bg-obsidian hover:border-gold/50'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,11,13,0) 0%, rgba(20,11,13,0.88) 70%)',
                  }}
                >
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-ivory">
                    <span className="text-gold tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>{' '}
                    / {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Prev / Counter / Next Controls */}
        <div
          data-carousel-control
          className="relative z-30 mt-6 flex items-center justify-center gap-4 px-4"
        >
          <button
            type="button"
            onClick={() => focusIndex((centerIdx - 1 + COUNT) % COUNT)}
            className="w-10 h-10 flex items-center justify-center border border-ivory/25 bg-obsidian/80 text-ivory rounded-sm hover:border-gold hover:text-gold transition-colors"
            aria-label="Previous gallery frame"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="font-sans text-sm font-semibold tabular-nums tracking-wider text-ivory min-w-[68px] text-center">
            <span className="text-gold">{String(centerIdx + 1).padStart(2, '0')}</span>
            <span className="text-ivory/45"> / {String(COUNT).padStart(2, '0')}</span>
          </span>

          <button
            type="button"
            onClick={() => focusIndex((centerIdx + 1) % COUNT)}
            className="w-10 h-10 flex items-center justify-center border border-ivory/25 bg-obsidian/80 text-ivory rounded-sm hover:border-gold hover:text-gold transition-colors"
            aria-label="Next gallery frame"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Lightbox Modal when clicking the centered photo */}
      {lightboxIdx !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={GALLERY_ITEMS[lightboxIdx].caption}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 flex items-center justify-center border border-ivory/30 bg-obsidian/85 text-ivory rounded-sm hover:bg-crimson hover:border-crimson transition-colors"
              aria-label="Close gallery view"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + COUNT) % COUNT);
              }}
              className="hidden sm:flex w-11 h-11 shrink-0 items-center justify-center border border-ivory/25 bg-obsidian/80 text-ivory rounded-sm hover:border-gold hover:text-gold transition-colors mr-5"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div
              className="max-w-4xl w-full bg-obsidian border border-gold/40 rounded-sm overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-black/50 flex items-center justify-center p-2 sm:p-4">
                <img
                  src={GALLERY_ITEMS[lightboxIdx].src}
                  alt={GALLERY_ITEMS[lightboxIdx].caption}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-sm"
                />
              </div>
              <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-obsidian border-t border-gold/25 flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-medium text-ivory">
                  {GALLERY_ITEMS[lightboxIdx].caption}
                </p>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx - 1 + COUNT) % COUNT)}
                    className="sm:hidden w-8 h-8 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:border-gold hover:text-gold"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold tabular-nums text-gold">
                    {String(lightboxIdx + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % COUNT)}
                    className="sm:hidden w-8 h-8 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:border-gold hover:text-gold"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % COUNT);
              }}
              className="hidden sm:flex w-11 h-11 shrink-0 items-center justify-center border border-ivory/25 bg-obsidian/80 text-ivory rounded-sm hover:border-gold hover:text-gold transition-colors ml-5"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>,
          document.body
        )}
    </div>
  );
};
