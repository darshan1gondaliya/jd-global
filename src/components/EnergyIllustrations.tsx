import React from 'react';

/**
 * Custom architectural vector illustration of an integrated Solar PV, Wind Turbine,
 * and Containerized BESS facility against a clean deep-navy horizon.
 */
export const HeroEnergyBackdropSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 720 560"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Solar PV arrays, wind turbines, and containerized battery energy storage facility illustration"
  >
    <defs>
      <linearGradient id="sky-grad" x1="360" y1="0" x2="360" y2="560" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#061A38" />
        <stop offset="55%" stopColor="#0B3266" />
        <stop offset="100%" stopColor="#0F4C81" />
      </linearGradient>
      <radialGradient id="sun-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(530 165) scale(190)">
        <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.45" />
        <stop offset="45%" stopColor="#F97316" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="hill-back" x1="360" y1="310" x2="360" y2="560" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14532D" />
        <stop offset="100%" stopColor="#052E16" />
      </linearGradient>
      <linearGradient id="hill-front" x1="360" y1="355" x2="360" y2="560" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#16A34A" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
      <linearGradient id="panel-surface" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E3A8A" />
        <stop offset="50%" stopColor="#0F2A5E" />
        <stop offset="100%" stopColor="#091B40" />
      </linearGradient>
      <linearGradient id="panel-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.04" />
      </linearGradient>
    </defs>

    {/* Sky */}
    <rect width="720" height="560" fill="url(#sky-grad)" />

    {/* Subtle Engineering Grid Lines */}
    <g stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1">
      <line x1="0" y1="112" x2="720" y2="112" />
      <line x1="0" y1="224" x2="720" y2="224" />
      <line x1="144" y1="0" x2="144" y2="360" />
      <line x1="288" y1="0" x2="288" y2="360" />
      <line x1="432" y1="0" x2="432" y2="360" />
      <line x1="576" y1="0" x2="576" y2="360" />
    </g>

    {/* Solar Glow */}
    <circle cx="530" cy="165" r="190" fill="url(#sun-glow)" />
    <circle cx="530" cy="165" r="36" fill="#F59E0B" />
    <circle cx="530" cy="165" r="46" stroke="#FBBF24" strokeOpacity="0.35" strokeWidth="2" />

    {/* Wind Turbines (Background Ridge) */}
    {/* Turbine 1 */}
    <g transform="translate(155, 130)">
      <path d="M-4 195L-1.5 0H1.5L4 195H-4Z" fill="#E2E8F0" />
      <circle cx="0" cy="0" r="4.5" fill="#F8FAFC" />
      <path d="M0 0L-3 -68L2 -66L0 0Z" fill="#F1F5F9" />
      <path d="M0 0L58 34L54 38L0 0Z" fill="#E2E8F0" />
      <path d="M0 0L-55 34L-58 29L0 0Z" fill="#CBD5E1" />
    </g>
    {/* Turbine 2 */}
    <g transform="translate(285, 102)">
      <path d="M-5 225L-2 0H2L5 225H-5Z" fill="#F8FAFC" />
      <circle cx="0" cy="0" r="5.5" fill="#FFFFFF" />
      <path d="M0 0L-4 -84L2 -82L0 0Z" fill="#FFFFFF" />
      <path d="M0 0L72 42L67 47L0 0Z" fill="#E2E8F0" />
      <path d="M0 0L-68 42L-72 36L0 0Z" fill="#CBD5E1" />
    </g>
    {/* Turbine 3 */}
    <g transform="translate(410, 152)">
      <path d="M-3.5 175L-1.5 0H1.5L3.5 175H-3.5Z" fill="#CBD5E1" />
      <circle cx="0" cy="0" r="4" fill="#F8FAFC" />
      <path d="M0 0L-2.5 -58L2 -56L0 0Z" fill="#F1F5F9" />
      <path d="M0 0L50 28L46 32L0 0Z" fill="#CBD5E1" />
      <path d="M0 0L-47 28L-50 24L0 0Z" fill="#94A3B8" />
    </g>

    {/* Rolling Green Landscape */}
    <path d="M0 330C150 295 310 315 470 335C580 348 660 322 720 310V560H0V330Z" fill="url(#hill-back)" />
    <path d="M0 380C170 345 340 385 520 365C610 355 675 365 720 375V560H0V380Z" fill="url(#hill-front)" />

    {/* BESS Containerized Storage Unit (Right Midground) */}
    <g transform="translate(505, 326)">
      <rect x="0" y="0" width="160" height="58" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="0" y="0" width="160" height="10" rx="2" fill="#0B3B78" />
      {/* Vent louvers */}
      <g fill="#CBD5E1">
        <rect x="14" y="18" width="24" height="3" rx="1" />
        <rect x="14" y="24" width="24" height="3" rx="1" />
        <rect x="14" y="30" width="24" height="3" rx="1" />
        <rect x="14" y="36" width="24" height="3" rx="1" />
      </g>
      <rect x="52" y="18" width="44" height="30" rx="2" fill="#E2E8F0" />
      <rect x="104" y="18" width="44" height="30" rx="2" fill="#E2E8F0" />
      {/* Green lightning accent on BESS */}
      <path d="M126 24L120 33H125L123 41L131 31H125.5L126 24Z" fill="#16A34A" />
      <text x="58" y="36" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="monospace">
        BESS LFP
      </text>
    </g>

    {/* Foreground Utility-Scale Solar PV Rows */}
    {/* Row 1 (Mid) */}
    <g transform="translate(46, 392)">
      <polygon points="30,0 410,0 442,54 0,54" fill="url(#panel-surface)" stroke="#93C5FD" strokeWidth="1.5" />
      <polygon points="30,0 220,0 240,54 0,54" fill="url(#panel-sheen)" />
      {/* Vertical cell lines */}
      <g stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1">
        <line x1="93" y1="0" x2="73" y2="54" />
        <line x1="156" y1="0" x2="146" y2="54" />
        <line x1="220" y1="0" x2="220" y2="54" />
        <line x1="283" y1="0" x2="294" y2="54" />
        <line x1="346" y1="0" x2="368" y2="54" />
        <line x1="15" y1="27" x2="426" y2="27" />
      </g>
    </g>

    {/* Row 2 (Foreground Hero Array) */}
    <g transform="translate(95, 458)">
      <polygon points="38,0 530,0 578,82 0,82" fill="url(#panel-surface)" stroke="#BAE6FD" strokeWidth="1.8" />
      <polygon points="38,0 280,0 306,82 0,82" fill="url(#panel-sheen)" />
      <g stroke="#7DD3FC" strokeOpacity="0.5" strokeWidth="1.2">
        <line x1="120" y1="0" x2="96" y2="82" />
        <line x1="202" y1="0" x2="192" y2="82" />
        <line x1="284" y1="0" x2="288" y2="82" />
        <line x1="366" y1="0" x2="384" y2="82" />
        <line x1="448" y1="0" x2="480" y2="82" />
        <line x1="19" y1="41" x2="554" y2="41" />
      </g>
    </g>

    {/* High-Voltage Transmission Pylon Silhouette */}
    <g transform="translate(625, 215)" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.5" fill="none">
      <path d="M18 110L26 12L34 110" />
      <line x1="12" y1="36" x2="40" y2="36" />
      <line x1="8" y1="58" x2="44" y2="58" />
      <line x1="20" y1="78" x2="32" y2="78" />
    </g>
  </svg>
);

/**
 * Clean architectural diagram showing Solar + Wind + BESS + Grid Evacuation flow.
 */
export const HybridArchitectureDiagramSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 680 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hybrid Renewable Energy Architecture Diagram: Solar PV, Wind, BESS, and Grid Synchronization"
  >
    <rect width="680" height="260" rx="12" fill="#0F172A" />
    {/* Subtle dot pattern */}
    <g stroke="#1E293B" strokeWidth="1">
      <line x1="0" y1="65" x2="680" y2="65" />
      <line x1="0" y1="130" x2="680" y2="130" />
      <line x1="0" y1="195" x2="680" y2="195" />
    </g>

    {/* Connection Paths */}
    <path d="M168 68H275V120" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M168 192H275V140" stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M395 130H492" stroke="#F59E0B" strokeWidth="2.5" />
    <path d="M335 168V208" stroke="#10B981" strokeWidth="2" />

    {/* Node 1: Solar PV Array */}
    <rect x="28" y="34" width="140" height="68" rx="8" fill="#1E293B" stroke="#334155" />
    <text x="44" y="60" fill="#F8FAFC" fontSize="13" fontWeight="700" fontFamily="sans-serif">Solar PV Array</text>
    <text x="44" y="80" fill="#94A3B8" fontSize="11" fontFamily="monospace">1500V DC · TOPCon</text>

    {/* Node 2: Wind Generation */}
    <rect x="28" y="158" width="140" height="68" rx="8" fill="#1E293B" stroke="#334155" />
    <text x="44" y="184" fill="#F8FAFC" fontSize="13" fontWeight="700" fontFamily="sans-serif">Wind Turbines</text>
    <text x="44" y="204" fill="#94A3B8" fontSize="11" fontFamily="monospace">Nocturnal + Peak</text>

    {/* Node 3: Central PPC & Inverter */}
    <rect x="255" y="92" width="140" height="76" rx="8" fill="#0B3B78" stroke="#38BDF8" strokeWidth="1.5" />
    <text x="271" y="122" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">Hybrid PPC</text>
    <text x="271" y="142" fill="#BAE6FD" fontSize="11" fontFamily="monospace">EMS + SCADA</text>

    {/* Node 4: BESS Storage */}
    <rect x="255" y="208" width="140" height="38" rx="6" fill="#064E3B" stroke="#10B981" />
    <text x="271" y="231" fill="#ECFDF5" fontSize="12" fontWeight="600" fontFamily="monospace">LFP BESS Storage</text>

    {/* Node 5: HT Grid / Industrial Load */}
    <rect x="492" y="92" width="160" height="76" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
    <text x="508" y="122" fill="#FEF3C7" fontSize="13" fontWeight="700" fontFamily="sans-serif">33kV / 66kV Grid</text>
    <text x="508" y="142" fill="#FCD34D" fontSize="11" fontFamily="monospace">Captive &amp; IPP Load</text>
  </svg>
);

/** The same diagram stacked for narrow spaces, where the wide one's text is too small to read. */
export const HybridArchitectureCompactSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 340 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Hybrid Renewable Energy Architecture Diagram: Solar PV, Wind, BESS, and Grid Synchronization"
  >
    <rect width="340" height="300" rx="12" fill="#0F172A" />

    {/* Connection Paths */}
    <path d="M87 72V95H160V118" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M253 72V95H180V118" stroke="#22C55E" strokeWidth="2" strokeDasharray="4 4" />
    <path d="M130 182V205H87V228" stroke="#10B981" strokeWidth="2" />
    <path d="M210 182V205H253V228" stroke="#F59E0B" strokeWidth="2.5" />

    <rect x="12" y="12" width="150" height="60" rx="8" fill="#1E293B" stroke="#334155" />
    <text x="24" y="38" fill="#F8FAFC" fontSize="14" fontWeight="700" fontFamily="sans-serif">Solar PV Array</text>
    <text x="24" y="57" fill="#94A3B8" fontSize="12" fontFamily="monospace">1500V DC · TOPCon</text>

    <rect x="178" y="12" width="150" height="60" rx="8" fill="#1E293B" stroke="#334155" />
    <text x="190" y="38" fill="#F8FAFC" fontSize="14" fontWeight="700" fontFamily="sans-serif">Wind Turbines</text>
    <text x="190" y="57" fill="#94A3B8" fontSize="12" fontFamily="monospace">Nocturnal + Peak</text>

    <rect x="85" y="118" width="170" height="64" rx="8" fill="#0B3B78" stroke="#38BDF8" strokeWidth="1.5" />
    <text x="170" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="sans-serif">Hybrid PPC</text>
    <text x="170" y="165" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontFamily="monospace">EMS + SCADA</text>

    <rect x="12" y="228" width="150" height="60" rx="8" fill="#064E3B" stroke="#10B981" />
    <text x="24" y="254" fill="#ECFDF5" fontSize="14" fontWeight="700" fontFamily="sans-serif">BESS Storage</text>
    <text x="24" y="273" fill="#A7F3D0" fontSize="12" fontFamily="monospace">LFP batteries</text>

    <rect x="178" y="228" width="150" height="60" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
    <text x="190" y="254" fill="#FEF3C7" fontSize="14" fontWeight="700" fontFamily="sans-serif">33kV / 66kV Grid</text>
    <text x="190" y="273" fill="#FCD34D" fontSize="12" fontFamily="monospace">Captive &amp; IPP Load</text>
  </svg>
);
