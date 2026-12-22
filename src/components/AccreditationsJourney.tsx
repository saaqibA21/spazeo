import React, { useEffect, useRef, useState } from 'react';
import { REGISTERED_BODIES } from '../data/spazeoData';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInQuad(t: number): number {
  const x = clamp01(t);
  return x * x;
}

const CARD_THRESHOLDS = [
  0.06, 0.12, 0.18, 0.24, 0.31, 0.38,
  0.45, 0.52, 0.58, 0.64, 0.71, 0.78,
];

const TOP_CARD_INDICES = [0, 2, 4, 6, 8, 10];
const BOTTOM_CARD_INDICES = [1, 3, 5, 7, 9, 11];

export const AccreditationsJourney: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shipRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const stageSizeRef = useRef({ w: 820, h: 270 });
  const targetRef = useRef(0);
  const smoothRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const cardsShownRef = useRef<boolean[]>(REGISTERED_BODIES.map(() => false));
  const [visibleCards, setVisibleCards] = useState<boolean[]>(() =>
    REGISTERED_BODIES.map(() => false)
  );

  useEffect(() => {
    const updateStageSize = () => {
      const stage = stageRef.current;
      if (!stage) return;
      stageSizeRef.current = {
        w: stage.clientWidth || 820,
        h: stage.clientHeight || 270,
      };
    };

    const applyFrame = (p: number) => {
      const { w, h } = stageSizeRef.current;

      const shipEnter = easeOutCubic((p - 0.12) / 0.16);
      const shipSail = easeInOutCubic((p - 0.31) / 0.23);
      const shipExitFade = 1 - clamp01((p - 0.5) / 0.09);
      const shipStageX = lerp(-60, 0, shipEnter) + lerp(0, 44, shipSail);
      const shipOpacity = clamp01((p - 0.12) / 0.1) * shipExitFade;

      const planeEnter = easeOutCubic((p - 0.5) / 0.16);
      const planeTakeoff = easeInQuad((p - 0.74) / 0.26);
      const planeOpacity = clamp01((p - 0.5) / 0.08) * (1 - clamp01((p - 0.94) / 0.06));
      const planeStageX = lerp(-85, 0, planeEnter) + lerp(0, 130, planeTakeoff);
      const planeStageY = lerp(0, 95, planeTakeoff);
      const planeRotate = lerp(0, -8.5, clamp01((p - 0.74) / 0.16));

      const dropT = easeInQuad(p / 0.29);
      const containerSpin = lerp(0, 360, easeInOutCubic(p / 0.27));
      const liftToPlane = easeInOutCubic((p - 0.5) / 0.1);
      const loadIntoPlane = easeOutCubic((p - 0.6) / 0.11);

      let containerStageY = lerp(205, 19.2, dropT);
      if (p >= 0.5 && p < 0.6) {
        containerStageY = lerp(19.2, 46, liftToPlane);
      } else if (p >= 0.6) {
        containerStageY = lerp(46, 20, loadIntoPlane);
      }

      let containerStageX = 0;
      if (p < 0.31) {
        containerStageX = 0;
      } else if (p < 0.5) {
        containerStageX = lerp(0, 44, shipSail);
      } else {
        containerStageX = lerp(44, 0, easeInOutCubic((p - 0.5) / 0.12));
      }

      const containerScale =
        p < 0.58 ? 0.56 : lerp(0.56, 0.36, clamp01((p - 0.58) / 0.12));
      const containerOpacity = 1 - clamp01((p - 0.64) / 0.07);

      if (shipRef.current) {
        const sx = (shipStageX / 100) * w;
        shipRef.current.style.opacity = String(shipOpacity);
        shipRef.current.style.transform = `translate3d(calc(-50% + ${sx}px), 0, 0)`;
      }

      if (planeRef.current) {
        const px = (planeStageX / 100) * w;
        const py = -(planeStageY / 100) * h;
        planeRef.current.style.opacity = String(planeOpacity);
        planeRef.current.style.transform = `translate3d(calc(-50% + ${px}px), ${py}px, 0) rotate(${planeRotate}deg)`;
      }

      if (containerRef.current) {
        const cx = (containerStageX / 100) * w;
        const cy = -(containerStageY / 100) * h;
        containerRef.current.style.opacity = String(containerOpacity);
        containerRef.current.style.transform = `translate3d(calc(-50% + ${cx}px), ${cy}px, 0) scale(${containerScale}) rotate(${containerSpin}deg)`;
      }

      // Update discrete card visibility only when a threshold flips
      const prev = cardsShownRef.current;
      let changed = false;
      const next = prev.map((val, i) => {
        const shouldShow = p >= (CARD_THRESHOLDS[i] ?? 0.8);
        if (shouldShow !== val) changed = true;
        return shouldShow;
      });
      if (changed) {
        cardsShownRef.current = next;
        setVisibleCards(next);
      }
    };

    const scheduleTick = () => {
      if (rafRef.current !== null) return;
      const tick = () => {
        const diff = targetRef.current - smoothRef.current;
        if (Math.abs(diff) <= 0.0008) {
          smoothRef.current = targetRef.current;
          applyFrame(smoothRef.current);
          rafRef.current = null;
          return;
        }
        smoothRef.current += diff * 0.16;
        applyFrame(smoothRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Skip work cleanly if section is completely above or below the viewport
      if (rect.bottom < -100 || rect.top > window.innerHeight + 100) {
        const edgeP = rect.bottom < 0 ? 1 : 0;
        if (targetRef.current !== edgeP) {
          targetRef.current = edgeP;
          smoothRef.current = edgeP;
          applyFrame(edgeP);
        }
        return;
      }
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetRef.current = clamp01(-rect.top / scrollable);
      scheduleTick();
    };

    const onResize = () => {
      updateStageSize();
      applyFrame(smoothRef.current);
    };

    updateStageSize();
    onScroll();
    applyFrame(smoothRef.current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const renderCard = (idx: number) => {
    const body = REGISTERED_BODIES[idx];
    if (!body) return null;
    const visible = visibleCards[idx];
    return (
      <div
        key={body.name}
        className="bg-ivory border border-ink/15 rounded-sm p-1.5 sm:p-3 flex flex-col items-center text-center justify-between gap-1 sm:gap-2 shadow-lg transition-all duration-500 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translate3d(0, 0, 0) scale(1)'
            : 'translate3d(0, 16px, 0) scale(0.95)',
        }}
      >
        <div className="h-7 sm:h-11 lg:h-12 flex items-center justify-center">
          <img
            src={body.logo}
            alt={body.name}
            decoding="async"
            className="max-h-7 sm:max-h-11 lg:max-h-12 w-auto object-contain"
          />
        </div>
        <div className="w-full">
          <p className="text-[10px] sm:text-xs font-semibold text-ink leading-tight truncate">
            {body.name}
          </p>
          <p className="hidden sm:block text-[10px] text-slateink mt-0.5 leading-snug line-clamp-2">
            {body.subtitle}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[320vh] bg-linen border-y border-ink/10"
      aria-label="Registered Member Bodies and Global Logistics"
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-hidden relative flex flex-col justify-between">
        {/* Top Row: Six Member Body cards across the top */}
        <div className="relative z-40 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-2.5 sm:pt-4">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-3 lg:gap-4">
            {TOP_CARD_INDICES.map((idx) => renderCard(idx))}
          </div>
        </div>

        {/* Center Diorama Stage: Falling Rotating Container -> Appearing Ship -> Disappearing into Flight */}
        <div className="relative w-full flex-1 flex flex-col justify-end items-center">
          <div ref={stageRef} className="relative w-full max-w-[820px] aspect-[850/280] mx-auto">
            {/* Cargo Ship */}
            <div
              ref={shipRef}
              className="absolute bottom-0 left-1/2 w-[80%] pointer-events-none z-10 will-change-transform"
              style={{ opacity: 0, transform: 'translate3d(-50%, 0, 0)' }}
            >
              <img
                src="/images/logistics/ship.png"
                alt="Cargo vessel receiving accredited export container"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
            </div>

            {/* Cargo Flight */}
            <div
              ref={planeRef}
              className="absolute bottom-0 left-1/2 w-[78%] pointer-events-none z-10 will-change-transform"
              style={{
                opacity: 0,
                transform: 'translate3d(-50%, 0, 0)',
                transformOrigin: 'center bottom',
              }}
            >
              <img
                src="/images/logistics/plane.png"
                alt="Cargo aircraft departing with export container"
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
            </div>

            {/* Rotating & Falling Titled Container */}
            <div
              ref={containerRef}
              className="absolute bottom-0 left-1/2 w-[54%] aspect-[652/174] pointer-events-none z-30 will-change-transform"
              style={{
                opacity: 1,
                transform: 'translate3d(-50%, -200%, 0) scale(0.56)',
                transformOrigin: 'center center',
              }}
            >
              <div className="relative w-full h-full shadow-xl">
                <img
                  src="/images/logistics/container.png"
                  alt="Shipping container"
                  decoding="async"
                  className="w-full h-full object-fill select-none rounded-[2px]"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center px-3 sm:px-5 text-center"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(20,11,13,0.38) 0%, rgba(20,11,13,0.56) 100%)',
                  }}
                >
                  <h2 className="font-display text-sm sm:text-2xl lg:text-[26px] font-semibold leading-tight text-ivory tracking-wide drop-shadow">
                    Registered Member Bodies &amp; Accreditations
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Dark Plinth with Six Member Body Cards */}
        <div className="relative z-40 bg-[#221E1F] shrink-0 py-2.5 sm:py-4">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-3 lg:gap-4">
            {BOTTOM_CARD_INDICES.map((idx) => renderCard(idx))}
          </div>
        </div>
      </div>
    </section>
  );
};
