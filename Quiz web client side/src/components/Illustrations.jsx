// Flat illustrations drawn with SVG shapes (circles, rectangles and paths).
// They are used like pictures: <FlagArt />, <PodiumArt /> and so on.
// aria-hidden hides them from screen readers because they are decoration.

const TEAL = "#22a99c";
const TEAL_DARK = "#0b7d75";
const YELLOW = "#ffc93c";
const GOLD = "#f2a516";
const NAVY = "#2b2d52";
const SKIN = "#f4b48e";
const CORAL = "#f08a6c";
const PURPLE = "#8f7bd8";

// Hero picture: a waving yellow flag with confetti
export function FlagArt() {
  return (
    <svg className="art" viewBox="0 0 320 300" aria-hidden="true">
      <ellipse cx="150" cy="276" rx="80" ry="10" fill="#f6dfd3" />
      {/* Pole */}
      <line x1="128" y1="272" x2="176" y2="62" stroke={GOLD} strokeWidth="9" strokeLinecap="round" />
      <circle cx="178" cy="56" r="10" fill={YELLOW} />
      {/* Flag cloth (light part, then the darker fold) */}
      <path d="M176 66 C214 42 246 84 290 58 L276 154 C236 176 208 134 158 156 Z" fill={YELLOW} />
      <path d="M167 112 C206 94 236 132 282 110 L276 154 C236 176 208 134 158 156 Z" fill={GOLD} />
      <path d="M232 70 L226 118" stroke="#ffe08a" strokeWidth="5" strokeLinecap="round" />
      {/* Confetti */}
      <rect x="70" y="80" width="14" height="14" rx="2" fill="none" stroke={GOLD} strokeWidth="3" transform="rotate(45 77 87)" />
      <circle cx="268" cy="196" r="6" fill={TEAL} />
      <circle cx="92" cy="170" r="5" fill={CORAL} />
      <path d="M60 128 h22 M66 138 h14" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <path d="M262 30 q8 -10 16 0 q8 -10 16 0" fill="none" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />
      <path d="M248 226 h26 M254 236 h16" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// Swirly lines drawn behind the student pictures
function Swirls() {
  return (
    <g fill="none" stroke="#f1c7b3" strokeWidth="1.5">
      <path d="M-20 40 C60 10 120 90 240 30" />
      <path d="M-20 90 C70 60 130 140 240 80" />
      <path d="M-20 210 C50 170 150 250 240 190" />
      <path d="M-20 250 C60 220 140 290 240 240" />
    </g>
  );
}

// A student thinking, with a thought bubble
export function StudentThinking() {
  return (
    <svg className="art" viewBox="0 0 220 280" aria-hidden="true">
      <Swirls />
      {/* Thought bubble */}
      <circle cx="140" cy="70" r="5" fill={PURPLE} />
      <circle cx="152" cy="54" r="8" fill={PURPLE} />
      <ellipse cx="172" cy="30" rx="30" ry="20" fill={PURPLE} />
      <text x="172" y="38" textAnchor="middle" fontSize="22" fontWeight="800" fill="#ffffff">??</text>
      {/* Legs and shoes */}
      <rect x="86" y="172" width="20" height="78" rx="9" fill={TEAL} />
      <rect x="112" y="172" width="20" height="78" rx="9" fill={TEAL} />
      <ellipse cx="94" cy="252" rx="17" ry="7" fill={NAVY} />
      <ellipse cx="126" cy="252" rx="17" ry="7" fill={NAVY} />
      {/* Body */}
      <rect x="78" y="104" width="62" height="78" rx="24" fill={YELLOW} />
      {/* Arm up to the chin */}
      <path d="M132 120 C150 112 140 92 124 92" fill="none" stroke={YELLOW} strokeWidth="14" strokeLinecap="round" />
      <circle cx="122" cy="92" r="7" fill={SKIN} />
      {/* Head and hair */}
      <circle cx="108" cy="78" r="22" fill={SKIN} />
      <path d="M86 76 C84 52 128 46 130 70 C120 62 100 62 86 76 Z" fill={NAVY} />
    </svg>
  );
}

// A student holding a big gold coin
export function StudentCoin() {
  return (
    <svg className="art" viewBox="0 0 220 280" aria-hidden="true">
      <Swirls />
      {/* Coin */}
      <circle cx="158" cy="62" r="32" fill={YELLOW} />
      <circle cx="158" cy="62" r="22" fill="none" stroke={GOLD} strokeWidth="4" />
      {/* Legs and shoes */}
      <rect x="84" y="172" width="20" height="78" rx="9" fill={TEAL} />
      <rect x="110" y="172" width="20" height="78" rx="9" fill={TEAL} />
      <ellipse cx="92" cy="252" rx="17" ry="7" fill={NAVY} />
      <ellipse cx="124" cy="252" rx="17" ry="7" fill={NAVY} />
      {/* Body */}
      <rect x="76" y="104" width="62" height="78" rx="24" fill={PURPLE} />
      <rect x="102" y="106" width="10" height="44" rx="4" fill={YELLOW} />
      {/* Arms: one holding the coin up */}
      <path d="M132 118 C150 108 152 96 150 90" fill="none" stroke={PURPLE} strokeWidth="14" strokeLinecap="round" />
      <path d="M80 120 C62 136 62 150 70 160" fill="none" stroke={PURPLE} strokeWidth="14" strokeLinecap="round" />
      {/* Head and hair */}
      <circle cx="106" cy="78" r="22" fill={SKIN} />
      <path d="M84 74 C82 50 126 44 128 68 C118 58 98 60 84 74 Z" fill={NAVY} />
    </svg>
  );
}

// A student holding a laptop
export function StudentLaptop() {
  return (
    <svg className="art" viewBox="0 0 220 280" aria-hidden="true">
      <Swirls />
      {/* Legs and shoes */}
      <rect x="88" y="182" width="18" height="68" rx="8" fill={SKIN} />
      <rect x="112" y="182" width="18" height="68" rx="8" fill={SKIN} />
      <ellipse cx="95" cy="252" rx="16" ry="7" fill={TEAL_DARK} />
      <ellipse cx="123" cy="252" rx="16" ry="7" fill={TEAL_DARK} />
      {/* Skirt and body */}
      <path d="M76 150 L142 150 L150 196 L68 196 Z" fill={GOLD} />
      <rect x="80" y="104" width="58" height="56" rx="22" fill={TEAL} />
      {/* Laptop */}
      <rect x="92" y="124" width="58" height="38" rx="5" fill={NAVY} />
      <rect x="98" y="130" width="46" height="26" rx="3" fill="#4b5fd1" />
      <circle cx="96" cy="150" r="7" fill={SKIN} />
      {/* Head, hair and bun */}
      <circle cx="109" cy="78" r="22" fill={SKIN} />
      <circle cx="109" cy="48" r="11" fill={NAVY} />
      <path d="M87 76 C85 52 131 50 131 74 C121 64 101 64 87 76 Z" fill={NAVY} />
    </svg>
  );
}

// Bars going up with coins, a trophy and a happy student
export function PodiumArt() {
  return (
    <svg className="art" viewBox="0 0 380 260" aria-hidden="true">
      <line x1="20" y1="232" x2="360" y2="232" stroke="#e6ded9" strokeWidth="3" strokeLinecap="round" />
      {/* Bars */}
      <rect x="60" y="170" width="52" height="62" rx="4" fill={TEAL} />
      <rect x="130" y="136" width="52" height="96" rx="4" fill={TEAL} />
      <rect x="200" y="100" width="52" height="132" rx="4" fill={TEAL} />
      <rect x="270" y="62" width="52" height="170" rx="4" fill={TEAL_DARK} />
      {/* Coin stacks */}
      <ellipse cx="44" cy="226" rx="16" ry="6" fill={GOLD} />
      <ellipse cx="44" cy="218" rx="16" ry="6" fill={YELLOW} />
      <ellipse cx="342" cy="226" rx="16" ry="6" fill={GOLD} />
      <ellipse cx="342" cy="218" rx="16" ry="6" fill={GOLD} />
      <ellipse cx="342" cy="210" rx="16" ry="6" fill={YELLOW} />
      {/* Trophy on the tallest bar */}
      <path d="M280 20 h32 v10 c0 16 -8 24 -16 24 c-8 0 -16 -8 -16 -24 Z" fill={YELLOW} />
      <path d="M280 26 c-12 0 -12 16 2 16 M312 26 c12 0 12 16 -2 16" fill="none" stroke={GOLD} strokeWidth="4" />
      <rect x="292" y="52" width="8" height="6" fill={GOLD} />
      {/* Stars */}
      <path d="M240 30 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1 z" fill={YELLOW} />
      <path d="M110 92 l3 7 7 1 -5 5 2 7 -7 -4 -7 4 2 -7 -5 -5 7 -1 z" fill={YELLOW} />
      {/* Student standing on the third bar, arm raised */}
      <rect x="216" y="70" width="9" height="30" rx="4" fill={NAVY} />
      <rect x="228" y="70" width="9" height="30" rx="4" fill={NAVY} />
      <rect x="210" y="34" width="34" height="42" rx="13" fill={CORAL} />
      <path d="M240 44 L256 22" stroke={CORAL} strokeWidth="8" strokeLinecap="round" />
      <circle cx="227" cy="22" r="12" fill={SKIN} />
      <path d="M215 20 C214 6 240 4 240 18 C233 12 222 12 215 20 Z" fill={NAVY} />
    </svg>
  );
}
