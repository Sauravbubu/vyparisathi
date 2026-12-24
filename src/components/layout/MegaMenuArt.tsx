import React from "react";

/**
 * Circular ISO 9001:2015 badge seal for the #121f2f top utility bar.
 */
export function IsoSealBadge() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      aria-label="ISO Certified"
      className="shrink-0"
    >
      <circle cx="20" cy="20" r="18" fill="#182b42" stroke="#e2e8f0" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="14.5" stroke="#cbd5e1" strokeWidth="0.9" strokeDasharray="2 1.5" />
      <circle cx="20" cy="20" r="10.5" fill="#ffffff" />
      <text
        x="20"
        y="22.8"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="8.2"
        fontWeight="800"
        fontFamily="Inter, Arial, sans-serif"
      >
        ISO
      </text>
      <path d="M12.5 13.5C15 10.5 25 10.5 27.5 13.5" stroke="#76c13e" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12.5 26.5C15 29.5 25 29.5 27.5 26.5" stroke="#76c13e" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Decorative warm peach-to-coral wave curving down the right and bottom edges
 * of every mega-menu card, matching the OnlineLegalIndia submenu styling.
 */
export function SubmenuWaveBg({ idSuffix }: { idSuffix: string }) {
  const gradId = `oli-wave-grad-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 500 280"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={gradId} x1="88%" y1="0%" x2="18%" y2="100%">
          <stop offset="0%" stopColor="#fae09e" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#f3a86b" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e36d62" stopOpacity="0.92" />
        </linearGradient>
      </defs>
      <path
        d="M498 0 C452 46, 424 102, 434 162 C442 204, 412 224, 340 228 C275 232, 232 214, 180 236 C140 252, 118 265, 92 280 L500 280 L500 0 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

/**
 * Trademark mega-menu corner vector art: character holding a golden TM coin.
 */
export function TrademarkArt() {
  return (
    <svg
      width="126"
      height="112"
      viewBox="0 0 130 115"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none shrink-0"
    >
      {/* Golden TM coin */}
      <circle cx="42" cy="76" r="28" fill="#f2b84b" />
      <circle cx="42" cy="76" r="23" fill="#ffd46e" stroke="#e09a2b" strokeWidth="1.5" />
      <text
        x="42"
        y="83"
        textAnchor="middle"
        fill="#a3620f"
        fontSize="20"
        fontWeight="800"
        fontFamily="Inter, Arial, sans-serif"
      >
        TM
      </text>
      {/* Character shadow */}
      <ellipse cx="78" cy="108" rx="34" ry="4" fill="#c95b52" opacity="0.25" />
      {/* Legs */}
      <path d="M84 68 L74 104" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <path d="M90 68 L100 104" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      {/* Shoes */}
      <ellipse cx="72" cy="105" rx="5.5" ry="2.5" fill="#0f172a" />
      <ellipse cx="102" cy="105" rx="5.5" ry="2.5" fill="#0f172a" />
      {/* Torso */}
      <path d="M77 42 C77 37, 94 37, 96 42 L95 72 L79 72 Z" fill="#a7f3d0" />
      <path d="M80 42 L92 42 L90 54 L82 54 Z" fill="#6ee7b7" />
      {/* Arms pushing coin */}
      <path d="M79 46 L59 58" stroke="#f5c6a5" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M92 48 L67 66" stroke="#f5c6a5" strokeWidth="4.5" strokeLinecap="round" />
      {/* Head & hair */}
      <circle cx="84" cy="30" r="8" fill="#f5c6a5" />
      <path d="M76 28 C76 20, 91 18, 92 26 C92 28, 89 31, 86 28 C83 25, 79 26, 76 28 Z" fill="#0f172a" />
    </svg>
  );
}

/**
 * Company Registration mega-menu corner vector art: founder on coin stack with laptop.
 */
export function CompanyRegArt() {
  return (
    <svg
      width="116"
      height="112"
      viewBox="0 0 120 116"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none shrink-0"
    >
      {/* Left coin stack */}
      <rect x="44" y="96" width="32" height="8" rx="4" fill="#e59e30" />
      <rect x="44" y="88" width="32" height="8" rx="4" fill="#f2b84b" />
      <rect x="44" y="80" width="32" height="8" rx="4" fill="#ffd46e" />
      <rect x="44" y="72" width="32" height="8" rx="4" fill="#f2b84b" />
      {/* Right taller coin stack */}
      <rect x="74" y="96" width="34" height="8" rx="4" fill="#d98e26" />
      <rect x="74" y="88" width="34" height="8" rx="4" fill="#f2b84b" />
      <rect x="74" y="80" width="34" height="8" rx="4" fill="#ffd46e" />
      <rect x="74" y="72" width="34" height="8" rx="4" fill="#f2b84b" />
      <rect x="74" y="64" width="34" height="8" rx="4" fill="#ffd46e" />
      <ellipse cx="91" cy="64" rx="17" ry="4" fill="#ffe194" />
      {/* Person sitting */}
      <path d="M84 40 L98 40 L102 64 L82 64 Z" fill="#f06906" />
      <path d="M82 64 L54 74 L48 92" stroke="#1e3a8a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M88 64 L68 78 L60 98" stroke="#2563eb" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {/* Head & hair */}
      <circle cx="88" cy="28" r="8" fill="#f5c6a5" />
      <path d="M82 22 C88 16, 98 20, 99 30 C95 30, 94 25, 88 26 Z" fill="#0f172a" />
      {/* Arms + laptop */}
      <path d="M85 45 L72 56 L58 56" stroke="#f5c6a5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 44 L62 46 L60 58 L44 56 Z" fill="#0f172a" />
      <path d="M44 56 L66 56" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
      <circle cx="53" cy="51" r="1.5" fill="#60a5fa" />
    </svg>
  );
}

/**
 * Licenses mega-menu corner vector art: cargo container ship with port crane.
 */
export function LicensesShipArt() {
  return (
    <svg
      width="122"
      height="108"
      viewBox="0 0 130 112"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none shrink-0"
    >
      {/* Port crane arm */}
      <path d="M86 58 L86 20 L118 32" stroke="#e59e30" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M86 20 L66 36" stroke="#e59e30" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="72" y1="31" x2="72" y2="54" stroke="#94a3b8" strokeWidth="1.2" />
      {/* Hull */}
      <path d="M16 74 L92 50 L108 62 L38 98 L16 86 Z" fill="#1e3a8a" />
      <path d="M38 98 L108 62 L104 74 L38 104 Z" fill="#dc2626" />
      <path d="M16 86 L38 98 L38 104 L16 92 Z" fill="#991b1b" />
      {/* Containers row 1 */}
      <polygon points="36,68 54,59 62,64 44,73" fill="#f59e0b" />
      <polygon points="36,68 44,73 44,82 36,77" fill="#d97706" />
      <polygon points="44,73 62,64 62,73 44,82" fill="#fbbf24" />

      <polygon points="56,58 74,49 82,54 64,63" fill="#10b981" />
      <polygon points="56,58 64,63 64,72 56,67" fill="#059669" />
      <polygon points="64,63 82,54 82,63 64,72" fill="#34d399" />

      {/* Containers row 2 */}
      <polygon points="48,54 66,45 74,50 56,59" fill="#2563eb" />
      <polygon points="48,54 56,59 56,66 48,61" fill="#1d4ed8" />
      <polygon points="56,59 74,50 74,57 56,66" fill="#60a5fa" />

      {/* Ship cabin */}
      <polygon points="74,44 88,37 98,43 84,50" fill="#f8fafc" />
      <polygon points="74,44 84,50 84,62 74,56" fill="#e2e8f0" />
      <polygon points="84,50 98,43 98,55 84,62" fill="#cbd5e1" />
      {/* Water ripples */}
      <path d="M12 96 Q28 106 46 98 T86 82 T116 68" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

/**
 * Tax & Compliance mega-menu corner vector art: person filing document into GST box.
 */
export function TaxGstArt() {
  return (
    <svg
      width="126"
      height="112"
      viewBox="0 0 132 116"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none shrink-0"
    >
      {/* Shadow */}
      <ellipse cx="64" cy="108" rx="46" ry="5" fill="#b45309" opacity="0.18" />
      {/* Box back & open flaps */}
      <polygon points="24,78 72,78 72,108 24,108" fill="#eab308" />
      <polygon points="24,78 16,69 64,69 72,78" fill="#fde047" />
      <polygon points="24,78 72,78 66,88 18,88" fill="#facc15" />
      {/* Tax document going into box */}
      <rect x="34" y="54" width="26" height="24" rx="2" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" transform="rotate(-12 34 54)" />
      <line x1="39" y1="60" x2="54" y2="57" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="66" x2="55" y2="63" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
      <text
        x="48"
        y="99"
        textAnchor="middle"
        fill="#a16207"
        fontSize="14"
        fontWeight="800"
        fontFamily="Inter, Arial, sans-serif"
      >
        GST
      </text>
      {/* Person legs */}
      <path d="M88 68 L80 105" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <path d="M95 68 L104 105" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="78" cy="106" rx="5.5" ry="2.4" fill="#0f172a" />
      <ellipse cx="106" cy="106" rx="5.5" ry="2.4" fill="#0f172a" />
      {/* Torso */}
      <path d="M84 39 C84 35, 100 35, 102 40 L100 71 L84 71 Z" fill="#f43f5e" />
      {/* Arms */}
      <path d="M86 43 L62 56" stroke="#f5c6a5" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M98 46 L72 60" stroke="#f5c6a5" strokeWidth="4.2" strokeLinecap="round" />
      {/* Head & hair */}
      <circle cx="91" cy="28" r="8" fill="#f5c6a5" />
      <path d="M83 25 C84 18, 99 18, 99 26 C95 25, 92 27, 83 25 Z" fill="#0f172a" />
    </svg>
  );
}

/**
 * Legal & Advisory mega-menu corner vector art: two professionals shaking hands.
 */
export function LegalHandshakeArt() {
  return (
    <svg
      width="134"
      height="122"
      viewBox="0 0 140 128"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none shrink-0"
    >
      {/* Left person (green coat) */}
      <path d="M26 70 L24 114" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M36 70 L40 114" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M22 38 L42 38 L40 72 L24 72 Z" fill="#2e5940" />
      <circle cx="31" cy="26" r="7.5" fill="#d9a07b" />
      <path d="M24 24 C24 17, 38 17, 39 24 Z" fill="#0f172a" />
      {/* Folder held by left person */}
      <rect x="10" y="50" width="18" height="22" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" transform="rotate(-10 10 50)" />
      {/* Handshake left arm */}
      <path d="M40 44 L64 56" stroke="#2e5940" strokeWidth="5.5" strokeLinecap="round" />

      {/* Right person (cobalt coat) */}
      <path d="M98 70 L94 114" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M108 70 L114 114" stroke="#1e293b" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M94 38 L112 38 L114 72 L96 72 Z" fill="#3b5bdb" />
      <circle cx="102" cy="26" r="7.5" fill="#f5c6a5" />
      <path d="M95 23 C96 17, 110 17, 110 25 Z" fill="#0f172a" />
      {/* Handshake right arm */}
      <path d="M95 44 L70 56" stroke="#3b5bdb" strokeWidth="5.5" strokeLinecap="round" />

      {/* Verified handshake badge */}
      <circle cx="67" cy="56" r="4.5" fill="#f5c6a5" />
      <circle cx="68" cy="40" r="8" fill="#10b981" opacity="0.18" />
      <circle cx="68" cy="40" r="5.5" fill="#10b981" />
      <path d="M65.5 40 L67.2 41.8 L70.8 38.2" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
