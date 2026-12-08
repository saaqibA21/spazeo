import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, RotateCw, X } from 'lucide-react';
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
  const [isAutoSpin, setIsAutoSpin] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const orbitDegRef = useRef(0);
  const targetDegRef = useRef<number | null>(null);
  const autoSpinRef = useRef(true);
  const centerIdxRef = useRef(0);
  const stageWidthRef = useRef(1100);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startOrbit: 0,
    moved: false,
  });

  useEffect(() => {
    autoSpinRef.current = isAutoSpin;
  }, [isAutoSpin]);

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
        const depth = Math.cos(rad); // +1 front, -1 back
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

      if (!dragRef.current.active) {
        if (autoSpinRef.current) {
          orbitDegRef.current = (orbitDegRef.current - (dt / 1000) * SPIN_DEG_PER_SEC) % 360;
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
        }
      } else {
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
    setIsAutoSpin(false);
    autoSpinRef.current = false;
    const desired = -idx * STEP_DEG;
    const diff = normalizeDeg(desired - orbitDegRef.current);
    targetDegRef.current = orbitDegRef.current + diff;
  };

  const handleCardClick = (idx: number) => {
    if (dragRef.current.moved) return;
    if (idx === centerIdx) {
      setIsAutoSpin(false);
      autoSpinRef.current = false;
      setLightboxIdx(idx);
    } else {
      focusIndex(idx);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore drag initiation on control buttons
    if ((e.target as HTMLElement).closest('[data-carousel-control]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOrbit: orbitDegRef.current,
      moved: false,
    };
    targetDegRef.current = null;
    setIsAutoSpin(false);
    autoSpinRef.current = false;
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
      // Snap cleanly to the nearest front card after drag
      const nearest = centerIdxRef.current;
      const desired = -nearest * STEP_DEG;
      const diff = normalizeDeg(desired - orbitDegRef.current);
      targetDegRef.current = orbitDegRef.current + diff;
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
              Drag to rotate or select any frame to pause and inspect our export operations up close.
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
        onPointerLeave={handlePointerUp}
      >
        {/* Subtle Architectural Radial Glow & Floor Perspective Ring */}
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
          className="relative max-w-7xl mx-auto h-[340px] sm:h-[430px] lg:h-[470px]"
        >
          {/* Elliptical floor orbit ring */}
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

        {/* Clean Controls Bar (Prev / Counter / Next + Auto-Spin Toggle) */}
        <div
          data-carousel-control
          className="relative z-30 mt-6 flex flex-col items-center gap-3 px-4"
        >
          <div className="flex items-center gap-4">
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

          <div className="flex items-center gap-4 text-xs text-ivory/65">
            <button
              type="button"
              onClick={() => {
                if (isAutoSpin) {
                  setIsAutoSpin(false);
                  autoSpinRef.current = false;
                } else {
                  targetDegRef.current = null;
                  setIsAutoSpin(true);
                  autoSpinRef.current = true;
                }
              }}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors uppercase tracking-[0.14em] font-medium"
            >
              {isAutoSpin ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-gold" />
                  <span>Pause Spin</span>
                </>
              ) : (
                <>
                  <RotateCw className="w-3.5 h-3.5 text-gold" />
                  <span>Spin Auto</span>
                </>
              )}
            </button>
            <span className="text-ivory/25">|</span>
            <span className="tracking-wide">Drag to Rotate</span>
          </div>
        </div>
      </section>

      {/* Lightbox Modal when clicking the centered photo */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-ivory/25 text-ivory rounded-sm hover:bg-crimson hover:border-crimson transition-colors"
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
            className="absolute left-3 sm:left-8 w-10 h-10 flex items-center justify-center border border-ivory/25 bg-obsidian/70 text-ivory rounded-sm hover:bg-gold hover:text-obsidian transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_ITEMS[lightboxIdx].src}
              alt={GALLERY_ITEMS[lightboxIdx].caption}
              className="max-h-[78vh] w-auto object-contain rounded-sm"
            />
            <p className="text-sm text-ivory/85 text-center">
              {GALLERY_ITEMS[lightboxIdx].caption}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % COUNT);
            }}
            className="absolute right-3 sm:right-8 w-10 h-10 flex items-center justify-center border border-ivory/25 bg-obsidian/70 text-ivory rounded-sm hover:bg-gold hover:text-obsidian transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
