import React from 'react'

const line = { pathLength: 1, 'data-draw': '', vectorEffect: 'non-scaling-stroke' } as const

/** Corners of the hero's brand panel: hairline arcs, a dot grid and plus signs behind the cards. */
export function StageShapes() {
  return (
    <div data-t3-reveal className="t3-ill t3-shapes" aria-hidden="true">
      <svg className="t3-shapes__arcs" viewBox="0 0 160 160" focusable="false">
        <path className="t3-shapes__quarter" d="M0 0h72A72 72 0 0 1 0 72Z" />
        <path d="M0 100A100 100 0 0 0 100 0" {...line} />
        <path d="M0 128A128 128 0 0 0 128 0" {...line} />
        <path className="t3-shapes__orbit" d="M0 156A156 156 0 0 0 156 0" />
      </svg>
      <svg className="t3-shapes__dots" viewBox="0 0 132 84" focusable="false">
        {Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx={6 + (i % 6) * 24}
            cy={6 + Math.floor(i / 6) * 24}
            r="3.5"
            style={{ animationDelay: `${(i % 6) * 0.18 + Math.floor(i / 6) * 0.1}s` }}
          />
        ))}
      </svg>
      <svg className="t3-shapes__plus t3-shapes__plus--a" viewBox="0 0 24 24" focusable="false">
        <path d="M12 2v20M2 12h20" />
      </svg>
      <svg className="t3-shapes__plus t3-shapes__plus--b" viewBox="0 0 24 24" focusable="false">
        <path d="M12 2v20M2 12h20" />
      </svg>
      <svg className="t3-shapes__stripes" viewBox="0 0 48 48" focusable="false">
        <rect x="1" y="1" width="46" height="46" rx="6" />
        <path d="M-4 20 20-4M-4 36 36-4M4 44 44 4M20 52 52 20" />
      </svg>
    </div>
  )
}

/** Flat shapes standing on the banner's closing hairline; they rise one after another. */
export function ShapeRow() {
  return (
    <div data-t3-reveal className="t3-ill t3-row-shapes" aria-hidden="true">
      <svg viewBox="0 0 360 64" focusable="false">
        <rect className="t3-row-shapes__a" x="0" y="24" width="40" height="40" rx="6" />
        <path className="t3-row-shapes__b" d="M56 64a32 32 0 0 1 64 0Z" />
        <rect className="t3-row-shapes__c" x="136" y="4" width="28" height="60" rx="6" />
        <path className="t3-row-shapes__d" d="m180 64 26-44 26 44Z" />
        <circle className="t3-row-shapes__e" cx="268" cy="40" r="24" />
        <rect className="t3-row-shapes__f" x="306" y="32" width="54" height="32" rx="16" />
      </svg>
    </div>
  )
}

/** Under the figures: a hairline that climbs across the row, square markers at its turns. */
export function Trend() {
  const points = '0,70 160,62 300,66 460,44 620,50 780,30 940,36 1100,14 1260,20 1350,6'
  const nodes = [
    [460, 44],
    [780, 30],
    [1100, 14],
  ]
  return (
    <div data-t3-reveal className="t3-ill t3-trend" aria-hidden="true">
      <svg viewBox="0 0 1350 80" preserveAspectRatio="none" focusable="false">
        <line className="t3-trend__base" x1="0" y1="78" x2="1350" y2="78" vectorEffect="non-scaling-stroke" />
        <polyline className="t3-trend__line" points={points} {...line} />
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={x}
          className="t3-trend__node"
          style={{ left: `${(x / 1350) * 100}%`, top: `${(y / 80) * 100}%`, animationDelay: `${0.9 + i * 0.35}s` }}
        />
      ))}
    </div>
  )
}

/** A stack of sheets that shuffles, the top one marked with a tick. */
export function SheetStack() {
  return (
    <div data-t3-reveal className="t3-ill t3-sheets" aria-hidden="true">
      <svg viewBox="0 0 200 180" focusable="false">
        <rect className="t3-sheets__back" x="44" y="18" width="112" height="140" rx="8" />
        <rect className="t3-sheets__mid" x="32" y="28" width="112" height="140" rx="8" />
        <g className="t3-sheets__top">
          <rect x="20" y="38" width="112" height="140" rx="8" />
          <rect className="t3-sheets__bar" x="36" y="60" width="64" height="8" rx="4" />
          <rect className="t3-sheets__bar" x="36" y="78" width="80" height="6" rx="3" />
          <rect className="t3-sheets__bar" x="36" y="92" width="72" height="6" rx="3" />
          <rect className="t3-sheets__bar" x="36" y="106" width="52" height="6" rx="3" />
        </g>
        <g className="t3-sheets__tick">
          <circle cx="146" cy="146" r="20" />
          <path d="m137 146 6 6 12-12" />
        </g>
      </svg>
    </div>
  )
}

/** Empty list: a ring and handle with a few squares scattered round it. */
export function EmptyShapes() {
  return (
    <svg className="t3-ill t3-empty-shapes" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
      <rect className="t3-empty-shapes__sq" x="8" y="14" width="16" height="16" rx="3" />
      <rect className="t3-empty-shapes__sq t3-empty-shapes__sq--b" x="94" y="58" width="12" height="12" rx="3" />
      <circle className="t3-empty-shapes__ring" cx="56" cy="40" r="24" />
      <path className="t3-empty-shapes__handle" d="m73 57 18 18" />
    </svg>
  )
}
