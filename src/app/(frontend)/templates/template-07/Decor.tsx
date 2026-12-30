import React from 'react'

const STEPS = 7

/**
 * A flight of steps up to a college portico. The steps rise one after another
 * on load; while the banner scrolls away they settle back at their own speeds.
 */
export function Steps({ className = '' }: { className?: string }) {
  return (
    <svg className={`t7-steps ${className}`} viewBox="0 0 760 330" aria-hidden="true" focusable="false">
      {Array.from({ length: STEPS }, (_, i) => {
        const height = 24 + i * 21
        return (
          <rect
            key={i}
            className="t7-steps__step"
            style={{ '--i': i } as React.CSSProperties}
            x={i * 66}
            y={330 - height}
            width={i === STEPS - 1 ? 760 - i * 66 : 67}
            height={height + 80}
          />
        )
      })}
      <g className="t7-steps__hall" style={{ '--i': STEPS } as React.CSSProperties}>
        <path className="t7-steps__dark" d="M432 74 584 18l152 56v12H432z" />
        <path className="t7-steps__wall" d="M446 86h276v94H446z" />
        <path className="t7-steps__light" d="M560 180v-44a24 24 0 0 1 48 0v44z" />
        {[452, 500, 646, 694].map((x) => (
          <path key={x} className="t7-steps__dark" d={`M${x} 86h22v6h-4v82h4v6h-22v-6h4V92h-4z`} />
        ))}
      </g>
    </svg>
  )
}

/** A document tray whose sheets lift out as the section scrolls in; empty when there is nothing to show. */
export function Tray({ empty = false }: { empty?: boolean }) {
  return (
    <svg className="t7-tray" viewBox="0 0 360 234" aria-hidden="true" focusable="false">
      <path className="t7-tray__back" d="M30 128h300v90H30z" />
      {!empty &&
        [0, 1, 2].map((i) => (
          <g key={i} className="t7-tray__sheet" style={{ '--i': i } as React.CSSProperties}>
            <path className="t7-tray__paper" d={`M${58 + i * 24} ${20 + i * 34}h196v180H${58 + i * 24}z`} />
            <path className="t7-tray__head" d={`M${78 + i * 24} ${40 + i * 34}h72`} />
            <path className="t7-tray__line" d={`M${168 + i * 24} ${40 + i * 34}h66`} />
          </g>
        ))}
      <path className="t7-tray__front" d="M14 156h108l14 20h88l14-20h108v68a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" />
    </svg>
  )
}
