import React from 'react'
import ScrollVar from './motion/ScrollVar'

const ROWS = ['.....X.X', '..X.XXXX', 'XX.XXXXX']

const SQUARES = ROWS.flatMap((row, y) => [...row].flatMap((c, x) => (c === 'X' ? [{ x, y }] : [])))

/**
 * Loose squares stepping up from the top edge of a coloured band, in the band's
 * own colour. They build from the bottom row up as the band scrolls in.
 */
export function Steps({ className = '' }: { className?: string }) {
  return (
    <ScrollVar className={`t9-steps ${className}`} start="bottom 100%" end="bottom 60%" aria-hidden="true">
      <svg viewBox={`0 0 ${ROWS[0].length} ${ROWS.length}`} focusable="false">
        {SQUARES.map(({ x, y }) => (
          <rect
            key={`${x}-${y}`}
            x={x - 0.01}
            y={y - 0.01}
            width={1.02}
            height={1.02}
            style={
              {
                '--at': ((ROWS.length - 1 - y) * 0.26 + ((x * 5) % 8) * 0.028).toFixed(3),
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </ScrollVar>
  )
}
