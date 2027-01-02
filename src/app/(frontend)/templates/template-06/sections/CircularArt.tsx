import React from 'react'

const NOTES = [
  { x: 36, y: 42, w: 104, h: 132, tint: 'mint', lines: [72, 72, 48] },
  { x: 388, y: 36, w: 112, h: 84, tint: 'warm', lines: [80, 54] },
  { x: 388, y: 134, w: 112, h: 66, tint: 'lav', lines: [80] },
]

/** A notice board with circulars pinned to it. Drawn in the theme colours. */
export default function CircularArt() {
  return (
    <svg className="t6-art" viewBox="0 0 540 236" aria-hidden="true" focusable="false">
      <rect className="is-primary" width="540" height="236" rx="16" />
      <rect className="is-paper" x="12" y="12" width="516" height="212" rx="8" />
      {NOTES.map(({ x, y, w, h, tint, lines }) => (
        <g key={`${x}-${y}`}>
          <rect className={`is-${tint}`} x={x} y={y} width={w} height={h} rx="8" />
          <rect className="is-primary" x={x + 16} y={y + 24} width={w * 0.45} height="8" rx="4" />
          {lines.map((width, i) => (
            <rect key={i} className="is-line" x={x + 16} y={y + 42 + i * 14} width={width} height="6" rx="3" />
          ))}
          <circle className="is-primary" cx={x + w / 2} cy={y + 4} r="7" />
        </g>
      ))}
      <rect className="is-cream" x="164" y="30" width="200" height="176" rx="10" />
      <rect className="is-primary" x="186" y="62" width="112" height="12" rx="6" />
      {[156, 156, 156, 104].map((width, i) => (
        <rect key={i} className="is-line" x="186" y={90 + i * 16} width={width} height="7" rx="3.5" />
      ))}
      <rect className="is-accent" x="186" y="168" width="72" height="20" rx="10" />
      <circle className="is-accent" cx="264" cy="34" r="10" />
    </svg>
  )
}
