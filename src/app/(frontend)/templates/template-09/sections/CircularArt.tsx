import React from 'react'

const SQUARES = ['.......X', 'X.....XX', '.....X.X', 'X..X.XXX', 'XX.XXXXX', 'XXXXXXXX']

/** Circulars with the template's notched corner, in front of squares stepping up from the banner's edge. */
export default function CircularArt() {
  return (
    <svg className="t9-art" viewBox="0 0 520 240" aria-hidden="true" focusable="false">
      {SQUARES.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === 'X' ? (
            <rect key={`${x}-${y}`} className="is-step" x={199.8 + x * 40} y={y * 40 - 0.2} width="40.4" height="40.4" />
          ) : null,
        ),
      )}
      <path className="is-tint" d="M20 240V64q0-4 4-4h132v16h16v16h16v148z" />
      <rect className="is-line" x="40" y="100" width="70" height="8" rx="2" />
      <path className="is-paper" d="M120 240V24q0-5 5-5h155v20h20v20h20v181z" />
      <rect className="is-accent" x="284" y="19" width="36" height="36" rx="3" />
      <path className="t9-art__tick" d="m294 37 6 6 11-12" />
      <rect className="is-primary" x="146" y="52" width="92" height="12" rx="2" />
      {[146, 146, 146, 96].map((width, i) => (
        <rect key={i} className="is-line" x="146" y={88 + i * 20} width={width} height="8" rx="2" />
      ))}
      <rect className="is-accent" x="146" y="180" width="64" height="24" rx="3" />
    </svg>
  )
}
