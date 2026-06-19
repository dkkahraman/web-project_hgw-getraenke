import { memo } from 'react'

const HeroWheel = memo(function HeroWheel() {
  return (
    <div
      className="relative animate-spin-slow"
      style={{
        width: 'min(500px, 45vw)',
        height: 'min(500px, 45vw)',
      }}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Defs for gradients */}
        <defs>
          <linearGradient id="seg1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B0F2C" />
            <stop offset="100%" stopColor="#1a1530" />
          </linearGradient>
          <linearGradient id="seg2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14122e" />
            <stop offset="100%" stopColor="#251832" />
          </linearGradient>
          <linearGradient id="seg3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1a34" />
            <stop offset="100%" stopColor="#321a38" />
          </linearGradient>
          <linearGradient id="seg4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2c1a3a" />
            <stop offset="100%" stopColor="#3d1a3c" />
          </linearGradient>
          <linearGradient id="seg5" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d1a3c" />
            <stop offset="100%" stopColor="#4a1a38" />
          </linearGradient>
          <linearGradient id="seg6" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4a1a38" />
            <stop offset="100%" stopColor="#551a34" />
          </linearGradient>
          <linearGradient id="seg7" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#551a34" />
            <stop offset="100%" stopColor="#601a30" />
          </linearGradient>
          <linearGradient id="seg8" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#601a30" />
            <stop offset="100%" stopColor="#6B1A2E" />
          </linearGradient>
          <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(107,26,46,0.3)" />
            <stop offset="100%" stopColor="rgba(11,15,44,0.6)" />
          </radialGradient>
        </defs>

        {/* 8 radial segments */}
        <path d="M200 200 L200 20 A180 180 0 0 1 327.28 72.72 Z" fill="url(#seg1)" />
        <path d="M200 200 L327.28 72.72 A180 180 0 0 1 380 200 Z" fill="url(#seg2)" />
        <path d="M200 200 L380 200 A180 180 0 0 1 327.28 327.28 Z" fill="url(#seg3)" />
        <path d="M200 200 L327.28 327.28 A180 180 0 0 1 200 380 Z" fill="url(#seg4)" />
        <path d="M200 200 L200 380 A180 180 0 0 1 72.72 327.28 Z" fill="url(#seg5)" />
        <path d="M200 200 L72.72 327.28 A180 180 0 0 1 20 200 Z" fill="url(#seg6)" />
        <path d="M200 200 L20 200 A180 180 0 0 1 72.72 72.72 Z" fill="url(#seg7)" />
        <path d="M200 200 L72.72 72.72 A180 180 0 0 1 200 20 Z" fill="url(#seg8)" />

        {/* Center circle with Hamburg Wappen silhouette */}
        <circle cx="200" cy="200" r="70" fill="url(#centerGrad)" stroke="rgba(245,240,235,0.1)" strokeWidth="1" />

        {/* Simplified Hamburg Wappen castle silhouette */}
        <g fill="rgba(245,240,235,0.15)">
          {/* Central tower */}
          <rect x="185" y="165" width="30" height="55" rx="1" />
          <rect x="180" y="160" width="40" height="8" rx="1" />
          <rect x="190" y="150" width="6" height="12" rx="1" />
          <rect x="204" y="150" width="6" height="12" rx="1" />
          {/* Left tower */}
          <rect x="158" y="178" width="22" height="42" rx="1" />
          <rect x="154" y="173" width="30" height="7" rx="1" />
          <rect x="163" y="165" width="5" height="10" rx="1" />
          {/* Right tower */}
          <rect x="220" y="178" width="22" height="42" rx="1" />
          <rect x="216" y="173" width="30" height="7" rx="1" />
          <rect x="232" y="165" width="5" height="10" rx="1" />
          {/* Gate arch */}
          <rect x="192" y="200" width="16" height="20" rx="8" />
        </g>

        {/* Outer ring border */}
        <circle cx="200" cy="200" r="179" stroke="rgba(197,165,90,0.3)" strokeWidth="2" fill="none" />
        <circle cx="200" cy="200" r="155" stroke="rgba(197,165,90,0.15)" strokeWidth="1" fill="none" />

        {/* Warm gold accent stars */}
        <g fill="#C5A55A">
          {/* Star 1 - top right */}
          <polygon points="300,65 302,72 309,72 303,76 305,83 300,79 295,83 297,76 291,72 298,72" />
          {/* Star 2 - bottom left */}
          <polygon points="100,335 102,342 109,342 103,346 105,353 100,349 95,353 97,346 91,342 98,342" />
          {/* Star 3 - left mid */}
          <polygon points="55,190 57,197 64,197 58,201 60,208 55,204 50,208 52,201 46,197 53,197" />
        </g>

        {/* Decorative dots on outer rim */}
        <g fill="#C5A55A">
          <circle cx="200" cy="21" r="3" />
          <circle cx="379" cy="200" r="3" />
          <circle cx="200" cy="379" r="3" />
          <circle cx="21" cy="200" r="3" />
        </g>
      </svg>
    </div>
  )
})

export default HeroWheel
