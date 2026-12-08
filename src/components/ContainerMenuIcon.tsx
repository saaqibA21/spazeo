import React from 'react';

interface ContainerMenuIconProps {
  open?: boolean;
  className?: string;
}

export const ContainerMenuIcon: React.FC<ContainerMenuIconProps> = ({
  open = false,
  className = '',
}) => {
  const containers = [
    { y: 2, transformOpen: 'translateY(8px) rotate(45deg)' },
    { y: 10, transformOpen: 'scaleX(0)' },
    { y: 18, transformOpen: 'translateY(-8px) rotate(-45deg)' },
  ];

  return (
    <svg
      width="28"
      height="26"
      viewBox="0 0 28 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible transition-transform duration-300 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id="containerBarGlow" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="0.9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {containers.map((c, idx) => (
        <g
          key={idx}
          style={{
            transformOrigin: '14px 13px',
            transform: open ? c.transformOpen : 'none',
            opacity: open && idx === 1 ? 0 : 1,
            transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease',
          }}
        >
          <rect
            x="1"
            y={c.y}
            width="26"
            height="6.2"
            rx="0.8"
            fill="#2E353E"
            stroke="#140B0D"
            strokeWidth="0.9"
          />
          <rect
            x="1.6"
            y={c.y + 0.7}
            width="5.8"
            height="4.8"
            fill="#232931"
          />
          <line x1="3.2" y1={c.y + 0.9} x2="3.2" y2={c.y + 5.3} stroke="#7A8490" strokeWidth="0.6" />
          <line x1="5.4" y1={c.y + 0.9} x2="5.4" y2={c.y + 5.3} stroke="#7A8490" strokeWidth="0.6" />
          <rect
            x="8.8"
            y={c.y + 2}
            width="16.2"
            height="2.2"
            rx="1.1"
            fill="#FFF5D6"
            filter="url(#containerBarGlow)"
          />
        </g>
      ))}
    </svg>
  );
};
