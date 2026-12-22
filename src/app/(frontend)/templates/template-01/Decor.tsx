import React from 'react'

/** Decorative line art shared by the editorial sections. Purely ornamental. */

const dashed = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeDasharray: '7 7',
  strokeLinecap: 'round',
} as const

export function DashedTrail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 190 430" width="190" height="430" aria-hidden="true">
      <path d="M0 6C58 48 84 128 76 214c-7 74-22 118 8 164 18 28 48 34 78 18" {...dashed} />
      <circle cx="172" cy="390" r="10" fill="currentColor" />
    </svg>
  )
}

export function DashedLoop({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 160" width="170" height="160" aria-hidden="true">
      <path d="M168 6C112 0 84 42 98 84c9 27 41 33 46 14 5-20-32-26-62-8-22 13-40 26-58 38" {...dashed} />
      <path d="m27 112-9 21 22 2M17 119l-9 21 22 2" fill="none" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  )
}

export function DotGrid({ className, cols = 5, rows = 5 }: { className?: string; cols?: number; rows?: number }) {
  const gap = 26
  const w = (cols - 1) * gap + 8
  const h = (rows - 1) * gap + 8
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} width={w} height={h} fill="currentColor" aria-hidden="true">
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle key={i} cx={4 + (i % cols) * gap} cy={4 + Math.floor(i / cols) * gap} r="3.6" />
      ))}
    </svg>
  )
}

/** A folded paper-plane wedge with an offset outline. */
export function Wedge({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 130 84" width="130" height="84" aria-hidden="true">
      <path d="M2 30 106 2 64 74 2 30Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="m24 34 104-26-40 74L24 34Z" fill="currentColor" />
    </svg>
  )
}

export function Spark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      <path d="M20 4v32M6 12l28 16M34 12 6 28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/** Line-drawn newspaper with a broadcast signal: the news section's emblem. */
export function NewsArt({ className }: { className?: string }) {
  return (
    <svg className={`ed-newsart ${className || ''}`} viewBox="0 0 260 190" width="260" height="190" aria-hidden="true">
      <rect className="ed-newsart__back" x="52" y="34" width="156" height="128" rx="10" transform="rotate(-6 130 98)" />
      <rect className="ed-newsart__sheet" x="36" y="44" width="160" height="128" rx="10" />
      <rect className="ed-newsart__ink" x="54" y="62" width="84" height="12" rx="3" />
      <rect className="ed-newsart__accent" x="54" y="86" width="52" height="42" rx="5" />
      <path className="ed-newsart__lines" d="M118 90h60M118 104h60M118 118h42M54 142h124M54 156h88" />
      <circle className="ed-newsart__ink" cx="214" cy="40" r="6" />
      <path className="ed-newsart__wave" d="M226 30a16 16 0 0 1 0 20" />
      <path className="ed-newsart__wave ed-newsart__wave--2" d="M234 20a30 30 0 0 1 0 40" />
      <path className="ed-newsart__wave ed-newsart__wave--3" d="M242 10a44 44 0 0 1 0 60" />
      <path className="ed-newsart__trail" d="M8 182c18-30 6-58 28-74" />
    </svg>
  )
}
