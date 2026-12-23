import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';
import { COMPANIES } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

const RADIUS_PCT = 36;
const STEP_DEG = 360 / COMPANIES.length; // 60 deg per company
const SPIN_DEG_PER_SEC = 18; // Full rotation every 20s (~3.3s per company)

function getBaseCoords(idx: number) {
  const angleDeg = -90 + idx * STEP_DEG;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + RADIUS_PCT * Math.cos(angleRad),
    y: 50 + RADIUS_PCT * Math.sin(angleRad),
  };
}

function normalizeAngleDiff(target: number, current: number): number {
  let diff = ((target - current) % 360 + 540) % 360 - 180;
  return diff;
}

export const CompaniesPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isAutoSpin, setIsAutoSpin] = useState(true);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const orbitAngleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const autoSpinRef = useRef(true);
  const selectedRef = useRef(0);

  const activeCompany = COMPANIES[selectedIndex];

  const applyAngle = (deg: number) => {
    if (ringRef.current) {
      ringRef.current.style.transform = `rotate(${deg}deg)`;
    }
    for (let i = 0; i < COMPANIES.length; i++) {
      const btn = nodeRefs.current[i];
      if (btn) {
        btn.style.transform = `translate(-50%, -50%) rotate(${-deg}deg) scale(${
          i === selectedRef.current ? 1.1 : 1
        })`;
      }
    }
  };

  useEffect(() => {
    selectedRef.current = selectedIndex;
    applyAngle(orbitAngleRef.current);
  }, [selectedIndex]);

  useEffect(() => {
    autoSpinRef.current = isAutoSpin;
  }, [isAutoSpin]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;

      if (autoSpinRef.current) {
        orbitAngleRef.current = (orbitAngleRef.current + (dt / 1000) * SPIN_DEG_PER_SEC) % 360;
        applyAngle(orbitAngleRef.current);

        // Determine which company is closest to the 12-o'clock spotlight (angle 0)
        // Node i sits at (i * 60 + orbitAngle) deg clockwise from 12 o'clock
        let bestIdx = 0;
        let bestDist = 360;
        for (let i = 0; i < COMPANIES.length; i++) {
          const posDeg = ((i * STEP_DEG + orbitAngleRef.current) % 360 + 360) % 360;
          const dist = Math.min(posDeg, 360 - posDeg);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }
        if (bestIdx !== selectedRef.current) {
          selectedRef.current = bestIdx;
          setSelectedIndex(bestIdx);
        }
      } else if (targetAngleRef.current !== null) {
        const diff = normalizeAngleDiff(targetAngleRef.current, orbitAngleRef.current);
        if (Math.abs(diff) < 0.25) {
          orbitAngleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
          applyAngle(orbitAngleRef.current);
        } else {
          orbitAngleRef.current += diff * 0.14;
          applyAngle(orbitAngleRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const selectAndStop = (idx: number) => {
    setIsAutoSpin(false);
    autoSpinRef.current = false;
    selectedRef.current = idx;
    setSelectedIndex(idx);
    // Rotate selected company smoothly to the top 12-o'clock spotlight
    const desired = -idx * STEP_DEG;
    const diff = normalizeAngleDiff(desired, orbitAngleRef.current);
    targetAngleRef.current = orbitAngleRef.current + diff;
  };

  const resumeSpin = () => {
    targetAngleRef.current = null;
    setIsAutoSpin(true);
    autoSpinRef.current = true;
  };

  return (
    <div className="pt-20">
      <section className="bg-obsidian text-ivory py-20 lg:py-24 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold leading-[1.04]">
              Our Group Companies
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-3xl">
              Select any venture around the Spazeo Group circle to stop and inspect its operational mandate, commercial focus, and role across our domestic and international trade ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Spinning Circular Logo Ring */}
          <Reveal variant="scale" className="lg:col-span-6">
            <div
              className="relative w-full max-w-[500px] mx-auto aspect-square select-none"
              role="tablist"
              aria-label="Spazeo Group Companies Circle"
            >
              {/* Fixed 12-o'clock Spotlight Marker */}
              <div
                className="absolute left-1/2 top-[3.5%] -translate-x-1/2 w-2.5 h-2.5 bg-crimson rotate-45 z-30 pointer-events-none"
                aria-hidden="true"
              />

              {/* Rotating Orbital Ring + Spokes + Upright Counter-Rotating Nodes */}
              <div
                ref={ringRef}
                className="absolute inset-0 will-change-transform"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r={RADIUS_PCT}
                    fill="none"
                    stroke="#1A1214"
                    strokeOpacity="0.16"
                    strokeWidth="0.35"
                    strokeDasharray="1.4 1.4"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={RADIUS_PCT - 12}
                    fill="none"
                    stroke="#C3012A"
                    strokeOpacity="0.14"
                    strokeWidth="0.25"
                  />
                  {COMPANIES.map((company, idx) => {
                    const pt = getBaseCoords(idx);
                    const isActive = idx === selectedIndex;
                    return (
                      <line
                        key={company.index}
                        x1="50"
                        y1="50"
                        x2={pt.x}
                        y2={pt.y}
                        stroke={isActive ? '#C3012A' : '#1A1214'}
                        strokeOpacity={isActive ? 0.7 : 0.12}
                        strokeWidth={isActive ? '0.65' : '0.3'}
                      />
                    );
                  })}
                </svg>

                {COMPANIES.map((company, idx) => {
                  const { x, y } = getBaseCoords(idx);
                  const isActive = idx === selectedIndex;

                  return (
                    <button
                      key={company.index}
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${company.index} ${company.name}`}
                      title={company.name}
                      onClick={() => selectAndStop(idx)}
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: `translate(-50%, -50%) scale(${isActive ? 1.1 : 1})`,
                      }}
                      className={`group absolute w-16 h-16 sm:w-24 sm:h-24 rounded-sm border transition-colors duration-300 flex flex-col items-center justify-center p-2 sm:p-2.5 shadow-sm focus:outline-none will-change-transform ${
                        isActive
                          ? 'bg-ivory border-2 border-crimson shadow-xl z-20 ring-4 ring-gold/35'
                          : 'bg-linen border-ink/15 hover:border-crimson/60 hover:bg-ivory z-10'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-1 sm:top-1 sm:left-1.5 text-[9px] sm:text-[10px] font-semibold tabular-nums ${
                          isActive ? 'text-crimson' : 'text-slateink/70'
                        }`}
                      >
                        {company.index}
                      </span>
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="max-h-9 sm:max-h-12 max-w-full object-contain mt-1"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Stationary Center Spazeo Core Hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 bg-obsidian border-2 border-gold/60 rounded-sm shadow-lg flex flex-col items-center justify-center p-1.5 sm:p-2.5 text-center z-20 pointer-events-none">
                <img
                  src="/images/spazeo-logo.png"
                  alt="Spazeo Group of Companies"
                  className="w-8 h-8 sm:w-11 sm:h-11 object-contain"
                />
                <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-gold leading-none">
                  Spazeo
                </span>
                <span className="mt-0.5 text-[6px] sm:text-[7.5px] font-semibold uppercase tracking-[0.1em] text-ivory/85 leading-tight">
                  Group of Companies
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Active Company Details Box */}
          <Reveal delay={120} className="lg:col-span-6">
            <div
              key={activeCompany.index}
              role="tabpanel"
              className="bg-linen/75 border border-ink/15 rounded-sm p-6 sm:p-10 shadow-sm space-y-6 animate-[fadeIn_320ms_ease-out]"
            >
              <div className="flex items-start justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-ink/12">
                <div className="min-w-0">
                  <span className="font-display text-3xl sm:text-5xl font-semibold text-crimson tabular-nums">
                    {activeCompany.index}
                  </span>
                  <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl font-semibold text-ink leading-tight">
                    {activeCompany.name}
                  </h2>
                  <p className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-golddeep">
                    {activeCompany.role}
                  </p>
                </div>

                <div className="w-20 h-14 sm:w-28 sm:h-20 bg-ivory border border-ink/12 rounded-sm p-2 sm:p-3 flex items-center justify-center shrink-0">
                  <img
                    src={activeCompany.logo}
                    alt={activeCompany.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink/60">
                  Core Operational Focus
                </h3>
                <p className="text-base font-semibold text-ink">{activeCompany.focus}</p>
                <p className="text-base text-slateink leading-relaxed pt-1">
                  {activeCompany.description}
                </p>
              </div>

              <div className="pt-6 border-t border-ink/12 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/contact?company=${encodeURIComponent(activeCompany.name)}`}
                  className="inline-flex items-center gap-2.5 px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors"
                >
                  <span>Connect With {activeCompany.name.split(' ')[0]} Desk</span>
                  <ArrowRight className="w-4 h-4 text-gold" />
                </Link>

                <div className="flex items-center gap-2">
                  {!isAutoSpin && (
                    <button
                      type="button"
                      onClick={resumeSpin}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 border border-ink/20 bg-ivory text-ink text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-crimson hover:text-crimson transition-colors"
                      aria-label="Resume spinning circle"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Spin</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      selectAndStop((selectedIndex - 1 + COMPANIES.length) % COMPANIES.length)
                    }
                    className="p-2.5 border border-ink/20 bg-ivory text-ink rounded-sm hover:border-crimson hover:text-crimson transition-colors"
                    aria-label="Previous company"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectAndStop((selectedIndex + 1) % COMPANIES.length)}
                    className="p-2.5 border border-ink/20 bg-ivory text-ink rounded-sm hover:border-crimson hover:text-crimson transition-colors"
                    aria-label="Next company"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
