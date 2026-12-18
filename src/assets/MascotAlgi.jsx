import React from 'react';

/**
 * ALGI — Maskot Karakter Resmi ALGEBRA CRUSH
 * Karakter kristal heksagonal/kubus aljabar berwarna ungu-pastel yang ramah, ceria,
 * membawa mahkota bintang matematika dan simbol x + y.
 */
export default function MascotAlgi({
  size = 140,
  mood = 'happy', // 'happy' | 'cheering' | 'thinking' | 'crown'
  speech = '',
  className = '',
}) {
  return (
    <div className={`algi-mascot-wrap ${className}`}>
      {speech && (
        <div className="algi-speech-bubble">
          <span>{speech}</span>
        </div>
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="algi-svg"
        role="img"
        aria-label="Algi — Maskot Matematika ALGEBRA CRUSH"
      >
        <defs>
          <linearGradient id="algiBodyGrad" x1="25" y1="25" x2="175" y2="175" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="algiBellyGrad" x1="60" y1="70" x2="140" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DDD6FE" />
          </linearGradient>
          <linearGradient id="algiCrownGrad" x1="70" y1="8" x2="130" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <filter id="algiShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#8B5CF6" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Soft ground shadow */}
        <ellipse cx="100" cy="184" rx="52" ry="9" fill="#DDD6FE" opacity="0.75" />

        {/* Floating Mini Math Symbols around Algi */}
        <g className="algi-float-symbols">
          <circle cx="26" cy="54" r="14" fill="#7DD3FC" opacity="0.9" />
          <text x="26" y="59" textAnchor="middle" fill="#29243D" fontSize="14" fontWeight="800" fontFamily="Fredoka, sans-serif">
            x
          </text>

          <circle cx="175" cy="52" r="15" fill="#F9A8D4" opacity="0.92" />
          <text x="175" y="57" textAnchor="middle" fill="#29243D" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            y²
          </text>

          <circle cx="28" cy="142" r="12" fill="#86EFAC" opacity="0.92" />
          <text x="28" y="147" textAnchor="middle" fill="#29243D" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            +
          </text>

          <circle cx="174" cy="140" r="13" fill="#FDE68A" opacity="0.95" />
          <text x="174" y="145" textAnchor="middle" fill="#29243D" fontSize="13" fontWeight="800" fontFamily="Fredoka, sans-serif">
            π
          </text>
        </g>

        {/* Math Star Crown */}
        <g filter="url(#algiShadow)">
          <path
            d="M72 44 L66 18 L86 30 L100 11 L114 30 L134 18 L128 44 Z"
            fill="url(#algiCrownGrad)"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="11" r="4.5" fill="#F9A8D4" />
          <circle cx="66" cy="18" r="3.5" fill="#7DD3FC" />
          <circle cx="134" cy="18" r="3.5" fill="#86EFAC" />
        </g>

        {/* Left & Right Cute Arms */}
        {mood === 'cheering' || mood === 'crown' ? (
          <>
            <path d="M46 105 C26 88, 24 68, 38 64 C46 62, 52 78, 54 94" fill="url(#algiBodyGrad)" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M154 105 C174 88, 176 68, 162 64 C154 62, 148 78, 146 94" fill="url(#algiBodyGrad)" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M46 106 C28 112, 28 128, 42 130 C49 131, 53 120, 54 112" fill="url(#algiBodyGrad)" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M154 106 C172 112, 172 128, 158 130 C151 131, 147 120, 146 112" fill="url(#algiBodyGrad)" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Cute Feet */}
        <rect x="68" y="158" width="24" height="18" rx="9" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="108" y="158" width="24" height="18" rx="9" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2.5" />

        {/* Main Rounded Gem Cube Body */}
        <rect
          x="46"
          y="42"
          width="108"
          height="122"
          rx="34"
          fill="url(#algiBodyGrad)"
          stroke="#FFFFFF"
          strokeWidth="4"
          filter="url(#algiShadow)"
        />

        {/* Glossy Gem Highlight */}
        <path
          d="M64 54 C80 48, 118 48, 134 54"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Soft Face / Belly Screen */}
        <rect
          x="58"
          y="62"
          width="84"
          height="86"
          rx="24"
          fill="url(#algiBellyGrad)"
        />

        {/* Eyes */}
        {mood === 'cheering' ? (
          <>
            <path d="M74 90 Q82 80 90 90" stroke="#29243D" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M110 90 Q118 80 126 90" stroke="#29243D" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="82" cy="89" r="7.5" fill="#29243D" />
            <circle cx="84.5" cy="86.5" r="2.6" fill="#FFFFFF" />
            <circle cx="118" cy="89" r="7.5" fill="#29243D" />
            <circle cx="120.5" cy="86.5" r="2.6" fill="#FFFFFF" />
          </>
        )}

        {/* Rosy Cheeks */}
        <ellipse cx="70" cy="101" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.85" />
        <ellipse cx="130" cy="101" rx="6.5" ry="4" fill="#F9A8D4" opacity="0.85" />

        {/* Smile */}
        {mood === 'thinking' ? (
          <path d="M92 106 Q100 103 108 107" stroke="#29243D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : (
          <path
            d="M88 103 Q100 116 112 103"
            stroke="#29243D"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Algebra Badge on Belly */}
        <rect x="73" y="120" width="54" height="20" rx="10" fill="#8B5CF6" />
        <text
          x="100"
          y="134"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Fredoka, sans-serif"
        >
          f(x)=★
        </text>
      </svg>
    </div>
  );
}
