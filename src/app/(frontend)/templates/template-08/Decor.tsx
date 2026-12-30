import React from 'react'

const BAY = 268

const SPRING = 238
const SILL = 452

/** Pointed arch of width `w`: two arcs, each centred on the opposite springing point. */
const arcs = (x: number, w: number) =>
  `A${w} ${w} 0 0 1 ${x + w / 2} ${SPRING - w * 0.866}A${w} ${w} 0 0 1 ${x + w} ${SPRING}`

const arch = (x: number, w: number) => `M${x} ${SPRING}${arcs(x, w)}`

/** The same arch standing on the sill. */
const frame = (x: number, w: number) => `M${x} ${SILL}V${SPRING}${arcs(x, w)}V${SILL}`

const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`

const foils = (cx: number, cy: number, r: number) => {
  const lobe = r * 0.414
  const reach = r - lobe
  return [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => circle(cx + dx * reach, cy + dy * reach, lobe)).join('')
}

/** The strokes of one window, outermost first. The circles touch the arches around them. */
const STROKES = [
  frame(0, 264),
  frame(12, 240),
  arch(12, 120) + arch(132, 120),
  circle(132, SPRING - 134.2, 60),
  [12, 72, 132, 192].map((x) => arch(x, 60)).join(''),
  circle(72, SPRING - 67.1, 30) + circle(192, SPRING - 67.1, 30),
  foils(132, SPRING - 134.2, 56),
  foils(72, SPRING - 67.1, 27) + foils(192, SPRING - 67.1, 27),
  [72, 132, 192].map((x) => `M${x} ${SPRING}V${SILL}`).join(''),
]

/**
 * A row of traceried cloister windows in fine line. The strokes draw themselves
 * on load, or with the scroll when an ancestor writes `--t8-p`.
 */
export function Tracery({ bays = 1, onScroll = false, className = '' }: {
  bays?: number
  onScroll?: boolean
  className?: string
}) {
  return (
    <svg
      className={`t8-tracery ${onScroll ? 't8-tracery--scroll' : ''} ${className}`}
      viewBox={`-2 6 ${BAY * bays} ${SILL - 6}`}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: bays }, (_, bay) => (
        <g key={bay} transform={`translate(${bay * BAY} 0)`} style={{ '--bay': bay } as React.CSSProperties}>
          <path className="t8-tracery__glass" d={`${STROKES[1]}Z`} />
          <path className="t8-tracery__rose" d={STROKES[6]} />
          {STROKES.map((d, i) => (
            <path key={i} className="t8-tracery__line" d={d} pathLength={1} style={{ '--i': i } as React.CSSProperties} />
          ))}
        </g>
      ))}
    </svg>
  )
}
