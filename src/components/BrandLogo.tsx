import React from 'react';

interface BrandLogoProps {
  variant?: 'icon' | 'lockup';
  className?: string;
}

/**
 * Vector emblem faithful to JD Global Green Energy Private Limited branding suite:
 * Blue "JD" monogram with green lightning bolt, radiating orange solar crown,
 * blue PV panel grid, and emerald/lime circular leaf swoosh.
 */
export const BrandMarkSVG: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="jd-green-arc" x1="12" y1="20" x2="96" y2="108" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#65A30D" />
        <stop offset="50%" stopColor="#16A34A" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
      <linearGradient id="jd-blue-text" x1="25" y1="32" x2="88" y2="85" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0E4A94" />
        <stop offset="100%" stopColor="#082B5C" />
      </linearGradient>
      <linearGradient id="jd-sun-orange" x1="65" y1="8" x2="105" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>

    {/* Radiating Sun Rays (Top Right) */}
    <g stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round">
      <line x1="74" y1="12" x2="74" y2="20" />
      <line x1="88" y1="15" x2="85" y2="23" />
      <line x1="100" y1="23" x2="94" y2="29" />
      <line x1="108" y1="35" x2="100" y2="38" />
      <line x1="111" y1="48" x2="103" y2="48" />
      <line x1="61" y1="16" x2="64" y2="23" />
    </g>
    <path
      d="M64 36C66.5 25.5 76 19 86.5 21.5C95.5 23.7 101.5 32 100.5 41.5L64 36Z"
      fill="url(#jd-sun-orange)"
    />

    {/* Outer Green Swoosh Arc */}
    <path
      d="M62 15C34.5 14.5 13 36.5 13 63.5C13 90 34.5 111 61 111C72.5 111 83 107 91.5 100.2"
      stroke="url(#jd-green-arc)"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M23 45C28 28 44 17 62 18"
      stroke="#84CC16"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* JD Monogram */}
    <path
      d="M36 42H48V64C48 72.5 42.2 77 33.5 77C28.5 77 25 75.5 22.8 73.5L26.5 66.2C28 67.4 30.2 68.3 32.6 68.3C35.2 68.3 36 66.5 36 63.2V42Z"
      fill="url(#jd-blue-text)"
    />
    <path
      d="M54 42H69.5C82.5 42 90 48.8 90 59.5C90 70.2 82.5 77 69.5 77H54V42ZM65.5 50.5V68.5H69.5C75.5 68.5 78.6 65 78.6 59.5C78.6 54 75.5 50.5 69.5 50.5H65.5Z"
      fill="url(#jd-blue-text)"
    />

    {/* Energy Lightning Bolt inside D */}
    <path
      d="M74.5 50.5L67.5 60H72.5L69.8 68.5L77.5 58.2H72.2L74.5 50.5Z"
      fill="#22C55E"
    />

    {/* Solar Panel Grid at Base */}
    <g transform="translate(30, 81)">
      <polygon points="8,0 52,0 58,18 2,18" fill="#0E4A94" stroke="#FFFFFF" strokeWidth="1.2" />
      <line x1="20" y1="0" x2="16" y2="18" stroke="#93C5FD" strokeWidth="1.2" />
      <line x1="32" y1="0" x2="30" y2="18" stroke="#93C5FD" strokeWidth="1.2" />
      <line x1="44" y1="0" x2="45" y2="18" stroke="#93C5FD" strokeWidth="1.2" />
      <line x1="5.5" y1="9" x2="54.5" y2="9" stroke="#93C5FD" strokeWidth="1.2" />
    </g>

    {/* Green Twin Leaves (Bottom Right) */}
    <path
      d="M78 96C84 84 98 78 108 78C106 89 96 101 82 101C79.5 101 78 98.8 78 96Z"
      fill="#22C55E"
    />
    <path
      d="M80 99C87 93 96 86 105 80"
      stroke="#ECFDF5"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M66 101C71 93 80 88 89 89C87 97 79 105 69 104C67 104 65.8 102.5 66 101Z"
      fill="#16A34A"
    />
  </svg>
);

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'lockup', className = '' }) => {
  if (variant === 'icon') {
    return <BrandMarkSVG className={className || 'w-10 h-10'} />;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BrandMarkSVG className="w-9 h-9 shrink-0" />
      <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
        JD Global Green
      </span>
    </span>
  );
};
