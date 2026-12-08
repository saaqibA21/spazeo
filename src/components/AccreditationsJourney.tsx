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

  // All X and Y coordinates below are in unified parent-stage % so every piece stays locked together
  const shipEnter = easeOutCubic(p / 0.18);
  const shipSail = easeInOutCubic((p - 0.26) / 0.26);
  const shipExitFade = 1 - clamp01((p - 0.48) / 0.09);
  const shipStageX = lerp(-12, 0, shipEnter) + lerp(0, 42, shipSail);
  const shipOpacity = clamp01(p * 8 + 0.45) * shipExitFade;

  const planeEnter = easeOutCubic((p - 0.48) / 0.16);
  const planeTakeoff = easeInQuad((p - 0.74) / 0.26);
  const planeOpacity = clamp01((p - 0.48) / 0.08) * (1 - clamp01((p - 0.94) / 0.06));
  const planeStageX = lerp(-85, 0, planeEnter) + lerp(0, 125, planeTakeoff);
  const planeStageY = lerp(0, 82, planeTakeoff);
  const planeRotate = lerp(0, -8.5, clamp01((p - 0.74) / 0.16));

  // Container drops from top (56%) onto ship deck (18.8%), rides ship, transfers to flight (20%), then ascends locked with planeStageY
  const dropProgress = easeOutCubic((p - 0.04) / 0.2);
  const liftToPlane = easeInOutCubic((p - 0.48) / 0.1);
  const loadOnPlane = easeOutCubic((p - 0.58) / 0.14);

  let containerStageY = lerp(56, 18.8, dropProgress);
  if (p >= 0.48 && p < 0.58) {
    containerStageY = lerp(18.8, 46, liftToPlane);
  } else if (p >= 0.58) {
    containerStageY = lerp(46, 20, loadOnPlane) + planeStageY;
  }

  let containerStageX = 0;
  if (p < 0.48) {
    containerStageX = lerp(0, 42, shipSail);
  } else if (p < 0.6) {
    containerStageX = lerp(42, 0, easeInOutCubic((p - 0.48) / 0.12));
  } else {
    containerStageX = lerp(0, 125, planeTakeoff);
  }

  const containerScale =
    p < 0.22
      ? lerp(1.0, 0.56, clamp01((p - 0.04) / 0.18))
      : p < 0.56
      ? 0.56
      : lerp(0.56, 0.44, clamp01((p - 0.56) / 0.14));

  const containerOpacity = 1 - clamp01((p - 0.91) / 0.08);

  // Member bodies appear sequentially as the container drops -> sails -> boards -> departs
  const cardThresholds = [0.2, 0.42, 0.62, 0.78];

  return (
    <section
      ref={sectionRef}
      className="relative h-[280vh] bg-linen border-y border-ink/10"
      aria-label="Registered Member Bodies and Global Logistics"
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-hidden flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-8 py-5 sm:py-8">
        {/* Top Proportional Diorama Stage */}
        <div className="relative flex-1 w-full flex flex-col justify-end items-center overflow-hidden">
          <p className="w-full text-center sm:text-left text-xs sm:text-sm text-slateink max-w-md self-start mb-auto pt-1">
            Recognised across India's statutory export promotion councils and commodity boards.
          </p>

          <div className="relative w-full max-w-[820px] aspect-[850/310] mx-auto">
            {/* Cargo Ship */}
            <div
              className="absolute bottom-0 w-[82%] pointer-events-none z-10"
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
              className="absolute w-[80%] pointer-events-none z-10"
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

            {/* Animated Titled Container */}
            <div
              className="absolute w-[54%] aspect-[652/174] pointer-events-none z-30 shadow-xl"
              style={{
                left: `${50 + containerStageX}%`,
                bottom: `${containerStageY}%`,
                opacity: containerOpacity,
                transform: `translate3d(-50%, 0, 0) scale(${containerScale}) rotate(${
                  p >= 0.74 ? planeRotate : 0
                }deg)`,
                transformOrigin: 'center bottom',
              }}
            >
              <img
                src="/images/logistics/container.png"
                alt="Shipping container"
                className="w-full h-full object-fill select-none rounded-[2px]"
              />
              <div
                className="absolute inset-0 flex items-center justify-center px-3 sm:px-5 text-center"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,11,13,0.40) 0%, rgba(20,11,13,0.58) 100%)',
                }}
              >
                <h2 className="font-display text-sm sm:text-2xl lg:text-[28px] font-semibold leading-tight text-ivory tracking-wide drop-shadow">
                  Registered Member Bodies &amp; Accreditations
                </h2>
              </div>
            </div>
          </div>

          {/* Quay & Runway Plinth */}
          <div className="w-full h-2.5 sm:h-3.5 bg-[#221E1F] shrink-0" />
        </div>

        {/* Bottom 4 Member Body Cards appearing sequentially */}
        <div className="pt-4 sm:pt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 shrink-0">
          {REGISTERED_BODIES.map((body, idx) => {
            const visible = p >= cardThresholds[idx];
            return (
              <div
                key={body.name}
                className="bg-ivory border border-ink/12 rounded-sm p-3 sm:p-5 flex flex-col items-center text-center justify-between gap-2 sm:gap-3 transition-all duration-500 ease-out"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(0, 22px, 0) scale(0.96)',
                }}
              >
                <div className="h-11 sm:h-16 flex items-center justify-center">
                  <img
                    src={body.logo}
                    alt={body.name}
                    className="max-h-11 sm:max-h-16 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-ink leading-tight">
                    {body.name}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slateink mt-0.5 leading-snug line-clamp-2">
                    {body.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
