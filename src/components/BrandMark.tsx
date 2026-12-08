import React from 'react';

interface BrandMarkProps {
  light?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ light = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/images/spazeo-logo.png"
        alt="Spazeo Logo"
        className="w-10 h-10 object-contain shrink-0"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase ${
            light ? 'text-ivory' : 'text-ink'
          }`}
        >
          Spazeo
        </span>
        <span
          className={`text-[10px] tracking-[0.2em] uppercase mt-0.5 ${
            light ? 'text-gold' : 'text-crimson'
          }`}
        >
          Group of Companies
        </span>
      </div>
    </div>
  );
};
