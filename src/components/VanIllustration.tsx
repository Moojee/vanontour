export default function VanIllustration() {
  const spokeAngles = [0, 60, 120, 180, 240, 300];
  const windowPositions = [180, 280, 380, 480, 580];

  return (
    <svg
      viewBox="0 0 900 380"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ filter: "drop-shadow(0 32px 48px rgba(0,0,0,0.18))" }}
    >
      {/* Road */}
      <rect x="0" y="310" width="900" height="70" fill="#e5e7eb" />
      <rect x="0" y="340" width="900" height="4" fill="#d1d5db" />
      {[60, 180, 300, 420, 540, 660, 780].map((x) => (
        <rect key={x} x={x} y="348" width="60" height="6" rx="3" fill="white" opacity="0.7" />
      ))}

      {/* Van Body */}
      <rect x="80" y="170" width="680" height="155" rx="18" fill="#1e293b" />

      {/* Van Roof */}
      <path d="M160 170 Q180 105 260 95 L640 95 Q720 95 740 170 Z" fill="#1e293b" />
      <path d="M200 170 Q215 118 275 108 L620 108 Q680 110 700 170 Z" fill="#334155" opacity="0.7" />

      {/* Front windshield */}
      <path d="M700 170 Q718 125 730 108 L760 108 Q790 112 800 145 L800 170 Z" fill="#475569" />
      <path d="M705 172 Q720 130 730 115 L755 115 Q782 118 792 148 L792 172 Z" fill="#bfdbfe" opacity="0.5" />
      <path d="M720 132 Q728 120 738 118 L748 120 Q740 128 732 136 Z" fill="white" opacity="0.3" />

      {/* Side windows */}
      {windowPositions.map((x, i) => (
        <g key={i}>
          <rect x={x} y="118" width="82" height="52" rx="8" fill="#bfdbfe" opacity="0.45" />
          <rect x={x + 4} y="122" width="20" height="12" rx="3" fill="white" opacity="0.25" />
        </g>
      ))}

      {/* Body details */}
      <rect x="80" y="258" width="680" height="4" rx="2" fill="#334155" />
      <rect x="200" y="175" width="3" height="78" rx="1.5" fill="#334155" />
      <rect x="470" y="175" width="3" height="78" rx="1.5" fill="#334155" />
      <rect x="320" y="222" width="30" height="6" rx="3" fill="#94a3b8" />

      {/* Logo */}
      <rect x="220" y="280" width="260" height="30" rx="6" fill="#0ea5e9" opacity="0.15" />
      <text x="350" y="301" textAnchor="middle" fontSize="15" fill="#0ea5e9" fontFamily="sans-serif" fontWeight="700" letterSpacing="2">
        ไทยแวนเซอร์วิส
      </text>

      {/* Bumpers */}
      <rect x="760" y="295" width="60" height="18" rx="6" fill="#334155" />
      <rect x="770" y="300" width="12" height="8" rx="2" fill="#fbbf24" opacity="0.8" />
      <rect x="790" y="300" width="12" height="8" rx="2" fill="#fbbf24" opacity="0.8" />
      <rect x="80" y="295" width="60" height="18" rx="6" fill="#334155" />
      <rect x="88" y="300" width="16" height="8" rx="2" fill="#f87171" opacity="0.8" />

      {/* Wheels */}
      {[190, 680].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy="325" r="38" fill="#1e293b" />
          <circle cx={cx} cy="325" r="28" fill="#374151" />
          <circle cx={cx} cy="325" r="18" fill="#1e293b" />
          <circle cx={cx} cy="325" r="9" fill="#94a3b8" />
          {spokeAngles.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={cx + 10 * Math.cos(rad)}
                y1={325 + 10 * Math.sin(rad)}
                x2={cx + 25 * Math.cos(rad)}
                y2={325 + 25 * Math.sin(rad)}
                stroke="#6b7280"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={cx} cy="325" r="6" fill="#e5e7eb" />
        </g>
      ))}

      {/* Ground shadow */}
      <ellipse cx="420" cy="355" rx="320" ry="12" fill="#9ca3af" opacity="0.25" />
    </svg>
  );
}