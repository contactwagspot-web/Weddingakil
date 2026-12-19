interface RoyalMandalaProps {
  className?: string;
  size?: number;
  reverse?: boolean;
}

/**
 * Delicate concentric antique gold heritage mandala SVG used as a subtle
 * rotating background graphic to elevate the luxury Indian wedding aesthetic.
 */
export function RoyalMandala({ className = '', size = 460, reverse = false }: RoyalMandalaProps) {
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${reverse ? 'animate-mandala-reverse' : 'animate-mandala-slow'} ${className}`}
    >
      <circle cx="200" cy="200" r="186" stroke="rgba(201,164,92,0.38)" strokeWidth="0.75" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="172" stroke="rgba(201,164,92,0.28)" strokeWidth="0.9" />
      <circle cx="200" cy="200" r="134" stroke="rgba(232,214,163,0.22)" strokeWidth="0.75" />
      <circle cx="200" cy="200" r="92" stroke="rgba(201,164,92,0.32)" strokeWidth="0.75" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="46" stroke="rgba(232,214,163,0.34)" strokeWidth="0.85" />

      {outerPetals.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 28 C212 52 214 68 200 84 C186 68 188 52 200 28 Z"
            stroke="rgba(201,164,92,0.34)"
            strokeWidth="0.8"
            fill="rgba(201,164,92,0.04)"
          />
          <circle cx="200" cy="20" r="1.8" fill="rgba(232,214,163,0.45)" />
          <path
            d="M200 88 C206 104 206 114 200 124 C194 114 194 104 200 88 Z"
            stroke="rgba(232,214,163,0.26)"
            strokeWidth="0.75"
          />
        </g>
      ))}

      {innerPetals.map((angle) => (
        <g key={`i-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 112 C210 130 210 148 200 162 C190 148 190 130 200 112 Z"
            stroke="rgba(201,164,92,0.4)"
            strokeWidth="0.8"
            fill="rgba(201,164,92,0.05)"
          />
          <circle cx="200" cy="108" r="1.5" fill="rgba(232,214,163,0.5)" />
        </g>
      ))}
    </svg>
  );
}
