import React from 'react'
import Parallax from './Parallax'

const VIEWBOX = '0 110 1440 370'

function Layer({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox={VIEWBOX} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

function Cloud({
  x,
  y,
  scale = 1,
  slow,
}: {
  x: number
  y: number
  scale?: number
  slow?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={`cp-cloud ${slow ? 'cp-cloud--slow' : ''}`}>
        <path d="M0 40c0-14 12-24 26-22 4-14 18-24 34-22 14 2 24 12 26 24 14-2 26 8 26 20H0Z" />
      </g>
    </g>
  )
}

function RoundTree({ x, size = 1 }: { x: number; size?: number }) {
  return (
    <g transform={`translate(${x} 404) scale(${size})`}>
      <rect className="cp-trunk" x="-5" y="-62" width="10" height="62" rx="3" />
      <path className="cp-branch" d="M0-30 18-48M0-40-16-56" />
      <circle className="cp-leaf" cx="0" cy="-92" r="38" />
      <circle className="cp-leaf" cx="-26" cy="-70" r="24" />
      <circle className="cp-leaf-light" cx="24" cy="-74" r="26" />
      <circle className="cp-leaf-light" cx="-8" cy="-112" r="18" />
    </g>
  )
}

function Pine({ x, size = 1 }: { x: number; size?: number }) {
  return (
    <g transform={`translate(${x} 404) scale(${size})`}>
      <rect className="cp-trunk" x="-4" y="-24" width="8" height="24" />
      <path className="cp-pine" d="M0-150 28-98H14l26 40H18l30 40h-96l30-40h-22l26-40h-14Z" />
    </g>
  )
}

function Bush({ x, y = 404, w = 60 }: { x: number; y?: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse className="cp-leaf" cx="0" cy="0" rx={w / 2} ry={w / 3} />
      <ellipse className="cp-leaf-light" cx={w / 5} cy={-w / 8} rx={w / 4} ry={w / 5} />
    </g>
  )
}

function Windows({ x, y, cols, rows }: { x: number; y: number; cols: number; rows: number }) {
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect
          key={i}
          className="cp-window"
          x={x + (i % cols) * 46}
          y={y + Math.floor(i / cols) * 42}
          width="28"
          height="26"
          rx="3"
        />
      ))}
    </>
  )
}

function Sky() {
  return (
    <Layer>
      <circle className="cp-sun" cx="720" cy="300" r="150" />
      <Cloud x={-360} y={160} scale={1.1} slow />
      <Cloud x={150} y={140} scale={1.3} />
      <Cloud x={420} y={124} scale={0.8} slow />
      <Cloud x={1010} y={170} scale={0.9} slow />
      <Cloud x={1200} y={128} scale={1.2} />
      <Cloud x={1680} y={150} scale={1} />
      <path className="cp-mountain" d="m-440 360 150-190 90 100 110-140 170 230Z" />
      <path className="cp-mountain" d="m1480 360 140-180 80 90 120-150 160 240Z" />
      <path className="cp-mountain" d="M-20 360 110 196l70 82 88-120 150 202Z" />
      <path className="cp-mountain-shade" d="m268 158 150 202H322l-26-118Z" />
      <path className="cp-mountain" d="m1000 360 132-178 74 92 96-126 158 212Z" />
      <path className="cp-mountain-shade" d="m1302 148 158 212h-108l-30-130Z" />
      <path
        className="cp-hill-far"
        d="M-1200 344H0c200-40 380-22 560-14s340-34 520-12 260-22 360 0H2640V480H-1200Z"
      />
    </Layer>
  )
}

function Buildings() {
  return (
    <Layer>
      <path
        className="cp-hill"
        d="M-1200 378H0c240-34 460-14 720-20s480-16 720 10H2640V480H-1200Z"
      />

      {/* Library with a pitched roof */}
      <g>
        <path className="cp-roof-alt" d="M236 326 320 272l84 54Z" />
        <rect className="cp-wall-alt" x="250" y="322" width="140" height="80" />
        <circle className="cp-window" cx="320" cy="304" r="10" />
        <rect className="cp-window" x="266" y="340" width="28" height="26" rx="3" />
        <rect className="cp-window" x="346" y="340" width="28" height="26" rx="3" />
        <path className="cp-door" d="M306 402v-30a14 14 0 0 1 28 0v30Z" />
      </g>

      {/* Main school: two wings and a columned centre block */}
      <g>
        <rect className="cp-roof" x="460" y="282" width="190" height="14" rx="3" />
        <rect className="cp-wall" x="470" y="294" width="170" height="108" />
        <Windows x={488} y={312} cols={3} rows={2} />

        <rect className="cp-roof" x="790" y="282" width="190" height="14" rx="3" />
        <rect className="cp-wall" x="800" y="294" width="170" height="108" />
        <Windows x={826} y={312} cols={3} rows={2} />

        <line className="cp-pole" x1="720" y1="194" x2="720" y2="128" />
        <path className="cp-flag" d="M722 130h40l-10 11 10 11h-40Z" />
        <path className="cp-roof" d="M618 254 720 192l102 62Z" />
        <rect className="cp-wall-main" x="636" y="252" width="168" height="150" />
        <circle className="cp-clock" cx="720" cy="232" r="15" />
        <path className="cp-clock-hands" d="M720 222v10h8" />
        <rect className="cp-band" x="636" y="252" width="168" height="12" />
        {[656, 690, 736, 770].map((x) => (
          <rect key={x} className="cp-column" x={x} y="272" width="14" height="112" rx="2" />
        ))}
        <path className="cp-door" d="M704 384v-34a16 16 0 0 1 32 0v34Z" />
        <rect className="cp-step" x="626" y="384" width="188" height="9" />
        <rect className="cp-step cp-step--low" x="612" y="393" width="216" height="9" />
      </g>

      {/* School bus */}
      <g transform="translate(1090 0)">
        <rect className="cp-bus" x="0" y="350" width="156" height="44" rx="10" />
        <path className="cp-bus" d="M140 350h6a14 14 0 0 1 14 14v30h-20Z" />
        {[12, 44, 76, 108].map((x) => (
          <rect key={x} className="cp-bus-window" x={x} y="358" width="24" height="16" rx="3" />
        ))}
        <rect className="cp-bus-stripe" x="0" y="380" width="160" height="4" />
        <circle className="cp-wheel" cx="34" cy="396" r="11" />
        <circle className="cp-wheel" cx="126" cy="396" r="11" />
      </g>
    </Layer>
  )
}

function Lawn() {
  return (
    <Layer>
      <path className="cp-ground" d="M-1200 402h3840v78H-1200Z" />
      <path className="cp-path" d="M704 402h32l96 78H608Z" />
      <path className="cp-lawn" d="M-1200 430H0c260-20 460-12 590-8l-14 58H-1200Z" />
      <path className="cp-lawn" d="M850 422c200-6 400-8 590 6H2640v52H864Z" />

      <Pine x={60} size={1.1} />
      <RoundTree x={170} size={1.15} />
      <Pine x={438} size={0.8} />
      <RoundTree x={1000} size={0.9} />
      <Pine x={1290} size={0.85} />
      <RoundTree x={1390} size={1.2} />

      <Bush x={604} w={54} />
      <Bush x={838} w={54} />
      <Bush x={236} y={408} w={70} />
      <Bush x={1066} y={408} w={64} />

      {/* A stack of books, front right */}
      <g transform="translate(880 474)">
        <rect className="cp-book cp-book--blue" x="0" y="-22" width="150" height="22" rx="3" />
        <rect className="cp-pages" x="140" y="-18" width="8" height="14" />
        <rect className="cp-book cp-book--orange" x="12" y="-42" width="128" height="20" rx="3" />
        <rect className="cp-pages" x="130" y="-38" width="8" height="12" />
        <rect className="cp-book cp-book--purple" x="4" y="-60" width="112" height="18" rx="3" />
        <rect className="cp-pages" x="106" y="-56" width="8" height="10" />
      </g>

      {/* A globe on its stand, front left */}
      <g transform="translate(470 474)">
        <rect className="cp-stand" x="-26" y="-8" width="52" height="8" rx="3" />
        <rect className="cp-stand" x="-3" y="-24" width="6" height="18" />
        <path className="cp-stand-ring" d="M-36-62a38 38 0 0 0 58 40" />
        <circle className="cp-globe" cx="0" cy="-58" r="30" />
        <path
          className="cp-land"
          d="M-20-74c8-6 18-2 20 6s-8 10-4 18-10 10-16 2-8-20 0-26Zm24 22c6-4 16 0 14 8s-12 10-16 4 0-10 2-12Z"
        />
      </g>
    </Layer>
  )
}

export default function Campus() {
  return (
    <div className="ed-campus" aria-hidden="true">
      <Parallax className="ed-campus__layer" speed={0.16} fromTop decorative>
        <Sky />
      </Parallax>
      <Parallax className="ed-campus__layer" speed={0.05} fromTop decorative>
        <Buildings />
      </Parallax>
      <div className="ed-campus__layer">
        <Lawn />
      </div>
    </div>
  )
}
