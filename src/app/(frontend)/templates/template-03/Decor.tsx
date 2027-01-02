import React from 'react'

const line = { pathLength: 1, 'data-draw': '', vectorEffect: 'non-scaling-stroke' } as const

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

const TILES: Record<string, React.ReactNode> = {
  arch: <path d="M14 100V50a36 36 0 0 1 72 0v50H66V50a16 16 0 0 0-32 0v50Z" />,
  columns: <path d="M10 10h80v12H10zM18 30h12v50H18zM44 30h12v50H44zM70 30h12v50H70zM10 88h80v12H10z" />,
  book: <path d="M47 84C36 72 22 68 6 68V20c16 0 32 5 41 17ZM53 84c11-12 25-16 41-16V20c-16 0-32 5-41 17Z" />,
  globe: <path className="t3-mosaic__stroke" d="M50 12a38 38 0 1 0 0 76 38 38 0 1 0 0-76M50 12c-22 20-22 56 0 76M50 12c22 20 22 56 0 76M12 50h76" />,
  quarter: <path d="M0 0a100 100 0 0 1 100 100H0Z" />,
  quarterB: <path d="M100 0a100 100 0 0 0-100 100h100Z" />,
  arcs: <path className="t3-mosaic__stroke" d="M0 14a86 86 0 0 1 86 86M0 40a60 60 0 0 1 60 60M0 66a34 34 0 0 1 34 34" />,
  leaf: <path d="M0 0h50a50 50 0 0 1 50 50v50H50A50 50 0 0 1 0 50Z" />,
  steps: <path d="M0 100V75h25V50h25V25h25V0h25v100Z" />,
  solid: null,
}

// Shape and colouring (ground + figure) of each tile, eight across.
const MOSAIC = [
  'arch:a quarter:b columns:c book:d arcs:a leaf:c arch:b quarter:e',
  'globe:c book:a steps:e arch:b quarter:c columns:a solid:d globe:b',
  'quarterB:d columns:b leaf:a globe:c arch:d book:e steps:a arcs:c',
].map((row) => row.split(' ').map((tile) => tile.split(':')))

/** Tiles of arches, columns, books and globes. Three rows always fit; the right side is cut by the screen. */
export function Mosaic() {
  return (
    <svg className="t3-mosaic" viewBox="0 0 2400 300" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
      {MOSAIC.flatMap((row, y) =>
        Array.from({ length: 24 }, (_, x) => {
          const [shape, tone] = row[x % 8]
          return (
            <g key={`${x}-${y}`} className={`t3-mosaic__${tone}`} transform={`translate(${x * 100} ${y * 100})`}>
              <rect width="100.5" height="100.5" />
              {TILES[shape]}
            </g>
          )
        }),
      )}
    </svg>
  )
}

const CIRCULAR_TILES: Record<string, React.ReactNode> = {
  ...TILES,
  page: (
    <>
      <path d="M22 12h38l18 18v58H22z" />
      <path className="t3-tiles__ink" d="M33 42h34v6H33zM33 55h34v6H33zM33 68h20v6H33z" />
    </>
  ),
  pages: <path d="M14 14h46v10H24v50H14zM34 32h52v56H34z" />,
  tick: <path className="t3-mosaic__stroke" d="m24 52 18 18 34-38" />,
  search: <path className="t3-mosaic__stroke" d="M44 20a24 24 0 1 0 0 48 24 24 0 1 0 0-48M62 62l20 20" />,
  folder: <path d="M12 22h28l8 10h40v46H12z" />,
  download: <path d="M44 16h12v34h14L50 70 30 50h14zM22 76h56v10H22z" />,
}

const CIRCULAR_ROWS = [
  'quarter:d page:a search:b arcs:c folder:e leaf:a',
  'folder:b tick:e pages:c quarterB:a download:d page:c',
].map((row) => row.split(' ').map((tile) => tile.split(':')))

/** Circulars page: a block of document tiles standing on the banner's hairline. */
export function CircularTiles() {
  return (
    <div data-t3-reveal className="t3-ill t3-tiles" aria-hidden="true">
      <svg viewBox="0 0 600 200" focusable="false">
        {CIRCULAR_ROWS.flatMap((row, y) =>
          row.map(([shape, tone], x) => (
            <g key={`${x}-${y}`} className={`t3-mosaic__${tone}`} transform={`translate(${x * 100} ${y * 100})`}>
              <rect width="100.5" height="100.5" />
              {CIRCULAR_TILES[shape]}
            </g>
          )),
        )}
      </svg>
    </div>
  )
}

const CAMPUS_ROWS = [
  'quarterB:d leaf:a globe:c quarter:b',
  'arch:b book:e columns:a arcs:c',
  'columns:c arch:a steps:e book:d',
].map((row) => row.split(' ').map((tile) => tile.split(':')))

/** Tiles of arches, columns and books that fill the foot of the About hero's data card. */
export function CampusTiles() {
  return (
    <div className="t3-cardart" aria-hidden="true">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" focusable="false">
        {CAMPUS_ROWS.flatMap((row, y) =>
          row.map(([shape, tone], x) => (
            <g key={`${x}-${y}`} className={`t3-mosaic__${tone}`} transform={`translate(${x * 100} ${y * 100})`}>
              <rect width="100.5" height="100.5" />
              {TILES[shape]}
            </g>
          )),
        )}
      </svg>
    </div>
  )
}
