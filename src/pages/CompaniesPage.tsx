import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COMPANIES } from '../data/spazeoData';
import { Reveal } from '../components/Reveal';

const RADIUS_PCT = 36;

export const CompaniesPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeCompany = COMPANIES[selectedIndex];

  const getCoords = (idx: number, total: number) => {
    const angleDeg = -90 + (idx * 360) / total;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = 50 + RADIUS_PCT * Math.cos(angleRad);
    const y = 50 + RADIUS_PCT * Math.sin(angleRad);
    return { x, y };
  };

  const activeCoords = getCoords(selectedIndex, COMPANIES.length);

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
              Select any venture around the Spazeo Group circle to inspect its operational mandate, commercial focus, and role across our domestic and international trade ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Interactive Circular Logo Ring */}
          <Reveal variant="scale" className="lg:col-span-6">
            <div
              className="relative w-full max-w-[500px] mx-auto aspect-square select-none"
              role="tablist"
              aria-label="Spazeo Group Companies Circle"
            >
              {/* Architectural SVG Orbit & Spokes */}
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
                  strokeOpacity="0.14"
                  strokeWidth="0.35"
                  strokeDasharray="1.4 1.4"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={RADIUS_PCT - 12}
                  fill="none"
                  stroke="#C3012A"
                  strokeOpacity="0.12"
                  strokeWidth="0.25"
                />
                {COMPANIES.map((company, idx) => {
                  const pt = getCoords(idx, COMPANIES.length);
                  const isActive = idx === selectedIndex;
                  return (
                    <line
                      key={company.index}
                      x1="50"
                      y1="50"
                      x2={pt.x}
                      y2={pt.y}
                      stroke={isActive ? '#C3012A' : '#1A1214'}
                      strokeOpacity={isActive ? 0.65 : 0.12}
                      strokeWidth={isActive ? '0.6' : '0.3'}
                    />
                  );
                })}
                <circle
                  cx={activeCoords.x}
                  cy={activeCoords.y}
                  r="1.8"
                  fill="#FFC740"
                />
              </svg>

              {/* Center Spazeo Core Hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-28 sm:h-28 bg-obsidian border-2 border-gold/60 rounded-sm shadow-lg flex flex-col items-center justify-center p-2 sm:p-3 text-center">
                <img
                  src="/images/spazeo-logo.png"
                  alt="Spazeo Group"
                  className="w-9 h-9 sm:w-12 sm:h-12 object-contain"
                />
                <span className="mt-1 sm:mt-1.5 text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-gold leading-none">
                  Spazeo
                </span>
              </div>

              {/* 6 Clickable Company Logo Nodes Arranged in a Circle */}
              {COMPANIES.map((company, idx) => {
                const { x, y } = getCoords(idx, COMPANIES.length);
                const isActive = idx === selectedIndex;

                return (
                  <button
                    key={company.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${company.index} ${company.name}`}
                    title={company.name}
                    onClick={() => setSelectedIndex(idx)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-24 sm:h-24 rounded-sm border transition-all duration-300 flex flex-col items-center justify-center p-2 sm:p-2.5 shadow-sm focus:outline-none ${
                      isActive
                        ? 'bg-ivory border-2 border-crimson shadow-xl scale-110 z-20 ring-4 ring-gold/30'
                        : 'bg-linen border-ink/15 hover:border-crimson/60 hover:bg-ivory hover:scale-105 z-10'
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
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((i) => (i - 1 + COMPANIES.length) % COMPANIES.length)
                    }
                    className="p-2.5 border border-ink/20 bg-ivory text-ink rounded-sm hover:border-crimson hover:text-crimson transition-colors"
                    aria-label="Previous company"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((i) => (i + 1) % COMPANIES.length)}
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
