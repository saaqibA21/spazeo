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

  // Phase 1 (0.00 -> 0.24): Container flips in 3D and drops a short distance onto the waiting ship
  // Phase 2 (0.24 -> 0.50): Ship glides across carrying the container, then clears out
  // Phase 3 (0.48 -> 0.72): Container lifts and lands on the incoming cargo flight
  // Phase 4 (0.72 -> 1.00): Flight pitches nose-up and exits across the sky

  const shipEnter = easeOutCubic(p / 0.16);
  const shipSail = easeInOutCubic((p - 0.25) / 0.25);
  const shipExitFade = 1 - clamp01((p - 0.47) / 0.09);
  const shipStageX = lerp(-10, 0, shipEnter) + lerp(0, 44, shipSail);
  const shipOpacity = clamp01(p * 10 + 0.65) * shipExitFade;

  const planeEnter = easeOutCubic((p - 0.47) / 0.16);
  const planeTakeoff = easeInQuad((p - 0.72) / 0.28);
  const planeOpacity = clamp01((p - 0.47) / 0.08) * (1 - clamp01((p - 0.94) / 0.06));
  const planeStageX = lerp(-85, 0, planeEnter) + lerp(0, 125, planeTakeoff);
  const planeStageY = lerp(0, 88, planeTakeoff);
  const planeRotate = lerp(0, -8.5, clamp01((p - 0.72) / 0.16));

  // Short drop + full 360deg 3D flip onto the ship deck (19.2% from stage bottom)
  const dropT = easeOutCubic((p - 0.03) / 0.2);
  const flipDeg = lerp(0, 360, easeInOutCubic((p - 0.02) / 0.19));
  const liftToPlane = easeInOutCubic((p - 0.47) / 0.1);
  const loadOnPlane = easeOutCubic((p - 0.57) / 0.14);

  let containerStageY = lerp(38, 19.2, dropT);
  if (p >= 0.47 && p < 0.57) {
    containerStageY = lerp(19.2, 42, liftToPlane);
  } else if (p >= 0.57) {
    containerStageY = lerp(42, 20.2, loadOnPlane) + planeStageY;
  }

  let containerStageX = 0;
  if (p < 0.47) {
    containerStageX = lerp(0, 44, shipSail);
  } else if (p < 0.59) {
    containerStageX = lerp(44, 0, easeInOutCubic((p - 0.47) / 0.12));
  } else {
    containerStageX = lerp(0, 125, planeTakeoff);
  }

  const containerScale =
    p < 0.22
      ? lerp(0.86, 0.56, clamp01((p - 0.03) / 0.19))
      : p < 0.55
      ? 0.56
      : lerp(0.56, 0.44, clamp01((p - 0.55) / 0.14));

  const containerOpacity = 1 - clamp01((p - 0.91) / 0.08);

  // Member body cards overlay the lower diorama zone as the container flips, lands, sails, and flies
  const cardThresholds = [0.16, 0.38, 0.58, 0.75];

  return (
    <section
      ref={sectionRef}
      className="relative h-[270vh] bg-linen border-y border-ink/10"
      aria-label="Registered Member Bodies and Global Logistics"
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] overflow-hidden relative flex flex-col justify-end">
        {/* Top subtle subtitle */}
        <div className="absolute top-5 sm:top-8 inset-x-0 z-30 pointer-events-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-medium text-slateink max-w-md">
              Recognised across India's statutory export promotion councils and commodity boards.
            </p>
          </div>
        </div>

        {/* Sky + Carrier Stage resting cleanly above the dark plinth */}
        <div className="relative w-full flex-1 flex flex-col justify-end items-center overflow-hidden">
          <div className="relative w-full max-w-[840px] aspect-[850/300] mx-auto">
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

            {/* 3D Flipping & Falling Titled Container */}
            <div
              className="absolute w-[54%] aspect-[652/174] pointer-events-none z-30"
              style={{
                left: `${50 + containerStageX}%`,
                bottom: `${containerStageY}%`,
                opacity: containerOpacity,
                transform: `translate3d(-50%, 0, 0) perspective(900px) rotateX(${flipDeg}deg) scale(${containerScale}) rotateZ(${
                  p >= 0.72 ? planeRotate : 0
                }deg)`,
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

        {/* Dark Sea / Tarmac Plinth anchoring the horizon */}
        <div className="w-full h-[210px] sm:h-[200px] lg:h-[210px] bg-[#221E1F] shrink-0 relative z-20" />

        {/* Member Bodies Overlay Grid: overlays cleanly across the lower diorama / plinth */}
        <div className="absolute inset-x-0 bottom-4 sm:bottom-8 z-40 pointer-events-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {REGISTERED_BODIES.map((body, idx) => {
              const visible = p >= cardThresholds[idx];
              return (
                <div
                  key={body.name}
                  className="bg-ivory/95 backdrop-blur-md border border-ivory/20 rounded-sm p-3 sm:p-5 flex flex-col items-center text-center justify-between gap-2 sm:gap-3 shadow-2xl transition-all duration-500 ease-out"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, 26px, 0) scale(0.95)',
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
      </div>
    </section>
  );
};
