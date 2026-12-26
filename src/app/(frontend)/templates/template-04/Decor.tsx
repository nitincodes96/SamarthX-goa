import React from 'react'

const line = { pathLength: 1, 'data-draw': '', vectorEffect: 'non-scaling-stroke' } as const

/**
 * Line-drawn countryside along the foot of a banner: rolling hills, the sun,
 * trees and a schoolhouse with its flag. The strokes draw in on reveal.
 */
export function Landscape({ className = '' }: { className?: string }) {
  return (
    <div data-t4-reveal className={`t4-ill t4-land ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="xMaxYMax slice" focusable="false">
        <path className="t4-land__far" d="M0 120V80c200-28 380-26 560-8s340 24 540-6 260-26 340-14v68Z" />
        <path className="t4-land__near" d="M0 120V98c240-16 420-12 640 2s400 10 600-10 160-4 200 0v30Z" />

        <g className="t4-land__sun">
          <circle cx="220" cy="46" r="16" />
          <g className="t4-land__rays">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line key={deg} x1="220" y1="20" x2="220" y2="12" transform={`rotate(${deg} 220 46)`} {...line} />
            ))}
          </g>
        </g>

        <g className="t4-land__birds">
          <path d="M330 34q6-6 12 0q6-6 12 0" {...line} />
          <path d="M372 22q5-5 10 0q5-5 10 0" {...line} />
        </g>

        <g className="t4-land__ink">
          <line x1="958" y1="100" x2="958" y2="80" {...line} />
          <circle className="t4-land__crown" cx="958" cy="70" r="14" {...line} />
          <rect className="t4-land__wall" x="1020" y="58" width="84" height="40" {...line} />
          <path d="M1012 60 1062 28 1112 60" {...line} />
          <rect x="1054" y="76" width="16" height="22" {...line} />
          <rect x="1030" y="68" width="14" height="12" {...line} />
          <rect x="1080" y="68" width="14" height="12" {...line} />
          <line x1="1062" y1="28" x2="1062" y2="6" {...line} />
          <line x1="1168" y1="96" x2="1168" y2="72" {...line} />
          <circle className="t4-land__crown" cx="1168" cy="60" r="16" {...line} />
          <line x1="1206" y1="94" x2="1206" y2="78" {...line} />
          <circle className="t4-land__crown" cx="1206" cy="69" r="11" {...line} />
          <path d="M1070 98c10 8 6 14 22 22" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        </g>
        <path className="t4-land__flag" d="M1062 6h20l-6 6 6 6h-20Z" />
      </svg>
    </div>
  )
}

/** A stack of papers under a magnifier, drawn in line, for empty document lists. */
export function EmptyDocs({ className = '' }: { className?: string }) {
  return (
    <svg className={`t4-ill t4-ill--docs ${className}`} viewBox="0 0 120 96" aria-hidden="true" focusable="false">
      <ellipse className="t4-ill__ground" cx="60" cy="88" rx="48" ry="6" />
      <rect className="t4-ill__sheet" x="30" y="14" width="46" height="60" rx="5" transform="rotate(-8 53 44)" />
      <rect className="t4-ill__sheet t4-ill__sheet--top" x="38" y="12" width="46" height="60" rx="5" />
      <path className="t4-ill__ink" d="M46 28h28M46 38h30M46 48h20" />
      <circle className="t4-ill__lens" cx="82" cy="62" r="13" />
      <path className="t4-ill__ink" d="m91 71 12 12" />
    </svg>
  )
}

/** A shelf of books, a potted sapling and a mortarboard, drawn in light line along the foot of the navy band. */
export function Shelf({ className = '' }: { className?: string }) {
  return (
    <div data-t4-reveal className={`t4-ill t4-shelf ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="xMaxYMax slice" focusable="false">
        <g className="t4-shelf__ink">
          <line x1="0" y1="86" x2="1440" y2="86" {...line} />
          <rect x="1040" y="34" width="18" height="52" {...line} />
          <rect x="1060" y="24" width="22" height="62" {...line} />
          <rect x="1084" y="40" width="16" height="46" {...line} />
          <path d="M1104 86 1118 30l18 4-14 52" {...line} />
          <line x1="1066" y1="34" x2="1076" y2="34" {...line} />
          <line x1="1066" y1="76" x2="1076" y2="76" {...line} />
          <path d="M1180 86h40l6-30h-52Z" {...line} />
          <path className="t4-shelf__stem" d="M1200 56V20" {...line} />
          <path className="t4-shelf__leaf" d="M1200 40c-14 0-22-8-24-20 14 0 22 8 24 20Z" {...line} />
          <path className="t4-shelf__leaf t4-shelf__leaf--b" d="M1200 30c12-2 18-10 18-22-12 2-18 10-18 22Z" {...line} />
          <path d="m1270 62 40-16 40 16-40 16Z" {...line} />
          <path d="M1286 68v12c14 8 34 8 48 0V68" {...line} />
          <path className="t4-shelf__tassel" d="M1350 62v16" {...line} />
        </g>
        <circle className="t4-shelf__spark" cx="1240" cy="18" r="3" />
        <circle className="t4-shelf__spark t4-shelf__spark--b" cx="1158" cy="10" r="2" />
      </svg>
    </div>
  )
}

/** A letterbox on its post, a letter flying in along a dotted path, its flag rising. */
export function Letterbox({ className = '' }: { className?: string }) {
  return (
    <div data-t4-reveal className={`t4-ill t4-letterbox ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 170" focusable="false">
        <ellipse className="t4-ill__ground" cx="210" cy="160" rx="90" ry="7" />
        <path className="t4-letterbox__trail" d="M20 60c40-40 90-30 110 0s60 30 80 10" vectorEffect="non-scaling-stroke" />
        <g className="t4-letterbox__letter">
          <rect x="0" y="0" width="34" height="24" rx="3" />
          <path d="m0 2 17 12L34 2" />
        </g>
        <g className="t4-letterbox__ink">
          <line x1="210" y1="160" x2="210" y2="96" {...line} />
          <path className="t4-letterbox__box" d="M168 96V66c0-14 10-24 24-24h52c14 0 24 10 24 24v30Z" {...line} />
          <path d="M192 42c14 0 24 10 24 24v30" {...line} />
          <line x1="226" y1="80" x2="252" y2="80" {...line} />
        </g>
        <g className="t4-letterbox__flag">
          <line x1="262" y1="92" x2="262" y2="56" />
          <path d="M262 56h18v12h-18Z" />
        </g>
      </svg>
    </div>
  )
}

/** A cork board with three pinned notes, the last one swinging on its pin. */
export function Pinboard({ className = '' }: { className?: string }) {
  return (
    <div data-t4-reveal className={`t4-ill t4-pinboard ${className}`} aria-hidden="true">
      <svg viewBox="0 0 220 180" focusable="false">
        <rect className="t4-pinboard__cork" x="10" y="14" width="200" height="140" rx="10" {...line} />
        <line className="t4-pinboard__ink" x1="60" y1="154" x2="48" y2="176" {...line} />
        <line className="t4-pinboard__ink" x1="160" y1="154" x2="172" y2="176" {...line} />
        <g className="t4-pinboard__note" transform="rotate(-5 62 40)">
          <rect x="32" y="36" width="60" height="70" rx="4" />
          <path d="M42 56h40M42 66h40M42 76h26" />
          <circle className="t4-pinboard__pin" cx="62" cy="40" r="5" />
        </g>
        <g className="t4-pinboard__note" transform="rotate(4 140 34)">
          <rect x="108" y="30" width="64" height="52" rx="4" />
          <path d="M118 48h44M118 58h30" />
          <circle className="t4-pinboard__pin" cx="140" cy="34" r="5" />
        </g>
        <g className="t4-pinboard__note t4-pinboard__note--swing">
          <rect x="118" y="92" width="58" height="48" rx="4" />
          <path d="M128 108h38M128 118h24" />
          <circle className="t4-pinboard__pin" cx="147" cy="96" r="5" />
        </g>
      </svg>
    </div>
  )
}

/** Behind the hero images: a sun peeking from the main picture's corner, two birds drifting. */
export function HeroSky() {
  return (
    <svg data-t4-reveal className="t4-ill t4-sky" viewBox="0 0 500 460" aria-hidden="true" focusable="false">
      <g className="t4-sky__sun">
        <circle cx="46" cy="46" r="30" />
        <g className="t4-sky__rays">
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
            <line key={deg} x1="46" y1="2" x2="46" y2="-10" transform={`rotate(${deg} 46 46)`} {...line} />
          ))}
        </g>
      </g>
      <g className="t4-sky__birds">
        <path d="M150 18q7-7 14 0q7-7 14 0" {...line} />
        <path d="M196 4q5-5 10 0q5-5 10 0" {...line} />
      </g>
    </svg>
  )
}

/** In the gap beside the hero images: a paper plane flying up a dotted trail. */
export function HeroFlight() {
  const trail = 'M-46 440C-84 350-18 306-48 226S-34 98 4 70'
  return (
    <svg data-t4-reveal className="t4-ill t4-flight" viewBox="0 0 500 460" aria-hidden="true" focusable="false">
      <path className="t4-flight__trail" d={trail} />
      <g className="t4-flight__plane" style={{ offsetPath: `path("${trail}")` }}>
        <path d="M0 0 26 9 0 18 6 9Z" />
        <path d="M6 9h20" />
      </g>
    </svg>
  )
}
