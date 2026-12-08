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

export const AccreditationsJourney: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const targetRef = useRef(0);
  const smoothRef = useRef(0);
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetRef.current = clamp01(-rect.top / scrollable);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    const tick = () => {
      const diff = targetRef.current - smoothRef.current;
      if (Math.abs(diff) > 0.0005) {
        smoothRef.current =
          Math.abs(diff) < 0.002 ? targetRef.current : smoothRef.current + diff * 0.14;
        setP(smoothRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Phase 1 (0.00 -> 0.30): Container starts high (205%), rotates 360deg as it falls straight down vertically.
  //                         Ship is NOT visible at p=0; it glides in from the left (0.12 -> 0.28) to catch the container.
  // Phase 2 (0.30 -> 0.54): Ship sails rightward carrying the container, then clears out.
  // Phase 3 (0.52 -> 0.72): Plane enters; container lifts/drops onto the plane and DISAPPEARS inside the cargo bay (0.65 -> 0.72).
  // Phase 4 (0.72 -> 1.00): Plane takes off and exits cleanly across the sky.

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

  // Long vertical fall from 205% -> 19.2% onto ship deck, with full 360deg rotation during drop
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

  // Container disappears smoothly as it enters the flight (0.64 -> 0.71)
  const containerOpacity = 1 - clamp01((p - 0.64) / 0.07);

  // 4 Member Bodies appear around the container, ship, and flight as the scroll unfolds:
  // [0] Spices Board (top-left, during container drop)
  // [1] IOPEPC       (bottom-left, as ship arrives & sails)
  // [2] FIEO         (top-right, as container transfers to flight)
  // [3] Coir Board   (bottom-right, as flight takes off)
  const cardThresholds = [0.14, 0.34, 0.54, 0.74];

  const renderCard = (idx: number, extraClass = '') => {
    const body = REGISTERED_BODIES[idx];
    const visible = p >= cardThresholds[idx];
    return (
      <div
        key={body.name}
        className={`bg-ivory/95 backdrop-blur-md border border-ink/15 rounded-sm p-2.5 sm:p-4 lg:p-5 flex flex-col items-center text-center justify-between gap-1.5 sm:gap-2.5 shadow-xl transition-all duration-500 ease-out ${extraClass}`}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible
            ? 'translate3d(0, 0, 0) scale(1)'
            : 'translate3d(0, 18px, 0) scale(0.95)',
        }}
      >
        <div className="h-9 sm:h-12 lg:h-14 flex items-center justify-center">
          <img
            src={body.logo}
            alt={body.name}
            className="max-h-9 sm:max-h-12 lg:max-h-14 w-auto object-contain"
          />
        </div>
        <div>
          <p className="text-[11px] sm:text-sm font-semibold text-ink leading-tight">
            {body.name}
          </p>
          <p className="text-[10px] sm:text-xs text-slateink mt-0.5 leading-snug line-clamp-2">
            {body.subtitle}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-[310vh] bg-linen border-y border-ink/10"
      aria-label="Registered Member Bodies and Global Logistics"
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-hidden relative flex flex-col justify-between">
        {/* Top Row: Two Member Body cards framing the upper sky lane (top-left & top-right) */}
        <div className="relative z-40 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-3 sm:pt-6">
          <div className="grid grid-cols-2 lg:flex lg:items-start lg:justify-between gap-2.5 sm:gap-6">
            <div className="lg:w-[250px]">{renderCard(0)}</div>
            <div className="hidden lg:block text-center max-w-xs pt-2">
              <p className="text-xs sm:text-sm font-medium text-slateink">
                Recognised across India's statutory export promotion councils and commodity boards.
              </p>
            </div>
            <div className="lg:w-[250px]">{renderCard(2)}</div>
          </div>
        </div>

        {/* Center Diorama Stage: Falling Rotating Container -> Appearing Ship -> Disappearing into Flight */}
        <div className="relative w-full flex-1 flex flex-col justify-end items-center">
          <div className="relative w-full max-w-[820px] aspect-[850/280] mx-auto">
            {/* Cargo Ship (hidden at start, glides in to catch container) */}
            <div
              className="absolute bottom-0 w-[80%] pointer-events-none z-10"
              style={{
                left: `${50 + shipStageX}%`,
                opacity: shipOpacity,
                transform: 'translate3d(-50%, 0, 0)',
              }}
            >
              <img
                src="/images/logistics/ship.png"
                alt="Cargo vessel receiving accredited export container"
                className="w-full h-auto object-contain select-none"
              />
            </div>

            {/* Cargo Flight */}
            <div
              className="absolute w-[78%] pointer-events-none z-10"
              style={{
                left: `${50 + planeStageX}%`,
                bottom: `${planeStageY}%`,
                opacity: planeOpacity,
                transform: `translate3d(-50%, 0, 0) rotate(${planeRotate}deg)`,
                transformOrigin: 'center bottom',
              }}
            >
              <img
                src="/images/logistics/plane.png"
                alt="Cargo aircraft departing with export container"
                className="w-full h-auto object-contain select-none"
              />
            </div>

            {/* Rotating & Falling Titled Container (disappears into plane) */}
            <div
              className="absolute w-[54%] aspect-[652/174] pointer-events-none z-30"
              style={{
                left: `${50 + containerStageX}%`,
                bottom: `${containerStageY}%`,
                opacity: containerOpacity,
                transform: `translate3d(-50%, 0, 0) scale(${containerScale}) rotate(${containerSpin}deg)`,
                transformOrigin: 'center center',
              }}
            >
              <div className="relative w-full h-full shadow-xl">
                <img
                  src="/images/logistics/container.png"
                  alt="Shipping container"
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

        {/* Bottom Dark Plinth with Bottom-Left & Bottom-Right Member Body Cards */}
        <div className="relative z-40 bg-[#221E1F] shrink-0 py-3.5 sm:py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:flex lg:items-center lg:justify-between gap-2.5 sm:gap-6">
            <div className="lg:w-[270px]">{renderCard(1)}</div>
            <div className="hidden lg:block text-center text-xs text-ivory/55 tracking-wide max-w-sm">
              Statutory Export Accreditation Pipeline
            </div>
            <div className="lg:w-[270px]">{renderCard(3)}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
