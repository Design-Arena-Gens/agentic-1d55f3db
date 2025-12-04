const HandScene = () => (
  <svg
    viewBox="0 0 800 600"
    role="img"
    aria-labelledby="sceneTitle sceneDescription"
    className="h-auto w-full drop-shadow-[0_32px_60px_rgba(210,150,180,0.32)]"
  >
    <title id="sceneTitle">Hand adjusting floating smartphone controls</title>
    <desc id="sceneDescription">
      Top-view illustration of a single hand reaching toward floating controls:
      a muted audio icon and a fully raised brightness slider over a light pink
      fabric surface.
    </desc>
    <defs>
      <linearGradient
        id="panelGradient"
        x1="0"
        y1="0"
        x2="0"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#fffdfd" />
        <stop offset="100%" stopColor="#fceff5" />
      </linearGradient>
      <linearGradient
        id="handGradient"
        x1="0"
        y1="0"
        x2="0.1"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#ffd9c8" />
        <stop offset="45%" stopColor="#f8c2a8" />
        <stop offset="100%" stopColor="#f2ad91" />
      </linearGradient>
      <linearGradient
        id="fingerHighlight"
        x1="0"
        y1="0"
        x2="0"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#ffe9dc" />
        <stop offset="100%" stopColor="#f5b499" />
      </linearGradient>
      <linearGradient
        id="sliderGlow"
        x1="0"
        y1="1"
        x2="0"
        y2="0"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#ffc07a" />
        <stop offset="100%" stopColor="#ffe671" />
      </linearGradient>
      <radialGradient
        id="muteGlow"
        cx="0.5"
        cy="0.5"
        r="0.7"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#fff1f6" />
        <stop offset="100%" stopColor="#ffd3e6" />
      </radialGradient>
      <radialGradient
        id="thumbGradient"
        cx="0.4"
        cy="0.3"
        r="0.9"
        gradientUnits="objectBoundingBox"
      >
        <stop offset="0%" stopColor="#ffe1d2" />
        <stop offset="100%" stopColor="#f2a889" />
      </radialGradient>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="28" stdDeviation="26" floodOpacity="0.18" />
      </filter>
      <filter id="iconShadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="16" stdDeviation="18" floodOpacity="0.22" />
      </filter>
    </defs>
    <g filter="url(#softShadow)">
      <rect
        x="160"
        y="110"
        width="480"
        height="380"
        rx="72"
        fill="url(#panelGradient)"
      />
    </g>
    <ellipse
      cx="400"
      cy="470"
      rx="210"
      ry="60"
      fill="#e8b6c9"
      opacity="0.36"
    />
    <g transform="translate(198 158)" filter="url(#iconShadow)">
      <circle cx="110" cy="160" r="82" fill="url(#muteGlow)" />
      <circle
        cx="110"
        cy="160"
        r="78"
        fill="none"
        stroke="#f9b2cc"
        strokeWidth="6"
        opacity="0.9"
      />
      <path
        d="M88 160h-22c-6 0-12-5.3-12-11.8V146c0-6.5 6-11.8 12-11.8h22l32-28c5-4.4 13.3-0.8 13.3 6v93.6c0 6.8-8.3 10.4-13.3 6z"
        fill="#f26599"
        opacity="0.9"
      />
      <path
        d="M72 130l76 76"
        stroke="#fff0f6"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M94 112l64 64"
        stroke="#f34278"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="110" cy="160" r="68" fill="none" stroke="#fff7fb" />
    </g>
    <g transform="translate(420 150)">
      <rect
        x="70"
        y="20"
        width="48"
        height="280"
        rx="24"
        fill="#f8e0eb"
        stroke="#f3cadc"
        strokeWidth="4"
      />
      <rect
        x="74"
        y="24"
        width="40"
        height="272"
        rx="20"
        fill="url(#sliderGlow)"
      />
      <circle
        cx="94"
        cy="32"
        r="32"
        fill="#fff5c6"
        stroke="#f5d16d"
        strokeWidth="4"
        filter="url(#iconShadow)"
      />
      <path
        d="M93 26l9 9"
        stroke="#f6a92e"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="94" cy="32" r="18" fill="#ffe679" />
      <rect
        x="44"
        y="300"
        width="100"
        height="22"
        rx="11"
        fill="#f0c9da"
        opacity="0.6"
      />
      <text
        x="94"
        y="338"
        textAnchor="middle"
        fontSize="26"
        fontFamily="var(--font-geist-sans, 'Inter', sans-serif)"
        fill="#c57a9e"
        opacity="0.6"
      >
        Brightness
      </text>
    </g>
    <g transform="translate(220 150)">
      <g opacity="0.45" filter="url(#iconShadow)">
        <circle cx="300" cy="372" r="58" fill="#efb4c8" />
      </g>
    </g>
    <g transform="translate(210 126)">
      <rect
        x="126"
        y="176"
        width="180"
        height="230"
        rx="90"
        fill="url(#handGradient)"
      />
      <rect
        x="120"
        y="102"
        width="60"
        height="168"
        rx="28"
        fill="url(#fingerHighlight)"
      />
      <rect
        x="178"
        y="88"
        width="62"
        height="184"
        rx="30"
        fill="url(#fingerHighlight)"
      />
      <rect
        x="240"
        y="100"
        width="60"
        height="174"
        rx="30"
        fill="url(#fingerHighlight)"
      />
      <rect
        x="300"
        y="124"
        width="58"
        height="158"
        rx="28"
        fill="url(#fingerHighlight)"
      />
      <rect
        x="186"
        y="86"
        width="46"
        height="38"
        rx="18"
        fill="#ffe8da"
      />
      <rect
        x="244"
        y="98"
        width="46"
        height="36"
        rx="18"
        fill="#ffe8da"
      />
      <rect
        x="126"
        y="102"
        width="46"
        height="36"
        rx="18"
        fill="#ffe8da"
      />
      <path
        d="M136 256c-46 24-58 92-14 126s120 12 128-44c4-26-8-52-22-70"
        fill="url(#thumbGradient)"
      />
      <path
        d="M204 344c20-16 60-32 100-14"
        stroke="#f5ab8f"
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M222 230c-4 28-10 48-22 60"
        stroke="#f3aa8b"
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M180 344c18 10 52 12 78-12"
        stroke="#ffd9c8"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M142 168c18 0 32-14 32-32"
        stroke="#ffefdd"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.6"
      />
    </g>
    <g transform="translate(0 -16)">
      <rect
        x="220"
        y="228"
        width="60"
        height="60"
        rx="20"
        fill="#fff4f8"
        opacity="0.6"
      />
      <rect
        x="516"
        y="162"
        width="48"
        height="48"
        rx="18"
        fill="#ffeef7"
        opacity="0.7"
      />
      <rect
        x="540"
        y="380"
        width="82"
        height="82"
        rx="28"
        fill="#ffd8ea"
        opacity="0.42"
      />
      <circle cx="248" cy="180" r="16" fill="#fff3f8" opacity="0.5" />
    </g>
  </svg>
);

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6 py-20">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-28 left-6 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        <div className="absolute -bottom-16 right-0 h-72 w-72 rounded-full bg-[#ffd3e6]/45 blur-3xl" />
        <div className="absolute left-1/2 top-10 h-48 w-96 -translate-x-1/2 rounded-full bg-white/35 blur-3xl" />
      </div>
      <section className="relative isolate flex w-full max-w-5xl items-center justify-center overflow-hidden rounded-[56px] border border-white/35 bg-white/60 p-10 shadow-[0_40px_120px_rgba(201,135,167,0.32)] backdrop-blur-2xl sm:p-16">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/20 to-transparent" />
        <div className="relative w-full max-w-3xl">
          <HandScene />
        </div>
      </section>
    </main>
  );
}
