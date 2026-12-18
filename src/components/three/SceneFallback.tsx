export function SceneFallback() {
  return (
    <svg viewBox="0 0 640 480" role="presentation" className="w-full h-full">
      <defs>
        <radialGradient id="hs-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0B0918" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="480" fill="#0B0918" />
      <circle cx="320" cy="220" r="200" fill="url(#hs-glow)" />
      <ellipse cx="320" cy="442" rx="150" ry="20" fill="#06040F" opacity="0.5" />

      {/* shoulders */}
      <path
        d="M205 480 C 205 390 255 352 320 352 C 385 352 435 390 435 480 Z"
        fill="#17142B"
        stroke="#2B2547"
        strokeWidth="2"
      />
      {/* collar */}
      <path d="M285 366 q35 26 70 0" stroke="#2B2547" strokeWidth="4" fill="none" />

      {/* neck + head */}
      <rect x="302" y="296" width="36" height="64" rx="18" fill="#E4AE86" />
      <ellipse cx="320" cy="244" rx="60" ry="74" fill="#E4AE86" />
      <ellipse cx="261" cy="250" rx="9" ry="15" fill="#E4AE86" />
      <ellipse cx="379" cy="250" rx="9" ry="15" fill="#E4AE86" />

      {/* hair */}
      <path
        d="M260 232 C 255 140 385 140 380 232 C 372 198 352 184 320 184 C 288 184 268 198 260 232 Z"
        fill="#1B1524"
      />

      {/* glasses */}
      <rect x="276" y="230" width="38" height="28" rx="9" fill="none" stroke="#A78BFA" strokeWidth="4" />
      <rect x="326" y="230" width="38" height="28" rx="9" fill="none" stroke="#A78BFA" strokeWidth="4" />
      <path d="M314 240 h12" stroke="#A78BFA" strokeWidth="4" />
      <path d="M276 240 l-14 -2" stroke="#A78BFA" strokeWidth="4" />
      <path d="M364 240 l14 -2" stroke="#A78BFA" strokeWidth="4" />

      {/* eyes + smile */}
      <circle cx="295" cy="245" r="4" fill="#171122" />
      <circle cx="345" cy="245" r="4" fill="#171122" />
      <path d="M306 269 q14 10 28 0" stroke="#B96E58" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  )
}
