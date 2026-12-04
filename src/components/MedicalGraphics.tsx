export function PranavaMark({ className = 'w-8 h-8', inverted = false }: { className?: string; inverted?: boolean }) {
  const primary = inverted ? '#FFFFFF' : '#BC102A';
  const accent = inverted ? '#BCB166' : '#F85163';
  const ring = inverted ? 'rgba(255,255,255,0.28)' : 'rgba(188,16,42,0.18)';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="17.5" stroke={ring} strokeWidth="1.25" />
      <path
        d="M20 7.5V32.5M7.5 20H32.5"
        stroke={primary}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.3"
      />
      <path
        d="M8.5 20.5H14.5L17.2 13.5L21 26.5L23.8 18L25.8 20.5H31.5"
        stroke={primary}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="20" r="2.2" fill={accent} />
    </svg>
  );
}

export function DiagnosticScanRings({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="230" cy="230" r="220" stroke="#BC102A" strokeOpacity="0.12" strokeWidth="1" />
      <circle
        cx="230"
        cy="230"
        r="188"
        stroke="#F85163"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle cx="230" cy="230" r="146" stroke="#BCB166" strokeOpacity="0.35" strokeWidth="1" />
      <path
        d="M230 6V34M230 426V454M6 230H34M426 230H454"
        stroke="#BC102A"
        strokeOpacity="0.32"
        strokeWidth="1.25"
      />
      <path
        d="M90 84L104 98M370 84L356 98M90 376L104 362M370 376L356 362"
        stroke="#BCB166"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
    </svg>
  );
}

export function EcgWaveformSvg({
  className = 'w-full h-14',
  stroke = '#F85163',
  grid = false,
}: {
  className?: string;
  stroke?: string;
  grid?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 640 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {grid && (
        <g stroke="currentColor" strokeOpacity="0.09" strokeWidth="0.75">
          <line x1="0" y1="18" x2="640" y2="18" />
          <line x1="0" y1="36" x2="640" y2="36" />
          <line x1="0" y1="54" x2="640" y2="54" />
          <line x1="80" y1="0" x2="80" y2="72" />
          <line x1="160" y1="0" x2="160" y2="72" />
          <line x1="240" y1="0" x2="240" y2="72" />
          <line x1="320" y1="0" x2="320" y2="72" />
          <line x1="400" y1="0" x2="400" y2="72" />
          <line x1="480" y1="0" x2="480" y2="72" />
          <line x1="560" y1="0" x2="560" y2="72" />
        </g>
      )}
      <path
        d="M0 40H74C78 40 82 34 86 34C90 34 94 40 98 40H116L122 46L131 10L141 62L149 32L156 40H174C181 40 187 28 196 28C205 28 211 40 218 40H310C314 40 318 34 322 34C326 34 330 40 334 40H352L358 46L367 12L377 60L385 32L392 40H412C419 40 425 29 434 29C443 29 449 40 456 40H542L551 16L560 58L568 34L575 40H640"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalibrationRule({ className = 'w-full h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="0" y1="8" x2="320" y2="8" stroke="#BCB166" strokeOpacity="0.45" strokeWidth="1" />
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
        <line
          key={x}
          x1={x}
          y1={x % 80 === 0 ? 2 : 5}
          x2={x}
          y2={x % 80 === 0 ? 14 : 11}
          stroke={x % 160 === 0 ? '#BC102A' : '#BCB166'}
          strokeOpacity={x % 160 === 0 ? '0.65' : '0.45'}
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
