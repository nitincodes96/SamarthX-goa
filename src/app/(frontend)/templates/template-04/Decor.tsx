import React from 'react'

const GROUND = 400
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const arch = (x: number, base: number, spring: number, w: number) =>
  `M${x} ${base}V${spring}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}Z`

/** A two-storey wing: arcade below, arched windows above, balustrade and tiled roof. */
function Wing({ x }: { x: number }) {
  return (
    <g>
      <path className="cm-roof" d={`M${x + 6} 208 ${x + 30} 176H${x + 320}L${x + 344} 208Z`} />
      <path className="cm-line cm-line--soft" d={`M${x + 24} 184H${x + 326}M${x + 18} 192H${x + 332}M${x + 12} 200H${x + 338}`} />
      <rect className="cm-wall" x={x} y="220" width="350" height={GROUND - 220} />
      <rect className="cm-shade" x={x} y="228" width="350" height="7" />
      <rect className="cm-trim" x={x - 3} y="206" width="356" height="4" />
      <rect className="cm-trim" x={x - 3} y="220" width="356" height="8" />
      <path className="cm-line" d={range(50).map((i) => `M${x + 4 + i * 7} 210v10`).join('')} />
      <rect className="cm-trim" x={x} y="304" width="350" height="7" />
      {range(7).map((i) => {
        const c = x + 25 + i * 50
        return (
          <g key={i}>
            <path className="cm-frame" d={arch(c - 13, 296, 258, 26)} />
            <path className="cm-glass" d={arch(c - 9, 294, 258, 18)} />
            <path className="cm-line cm-line--light" d={`M${c} 249V294M${c - 9} 262h18M${c - 9} 278h18`} />
            <path className="cm-frame" d={arch(c - 20, GROUND, 342, 40)} />
            <path className="cm-void" d={arch(c - 16, GROUND, 342, 32)} />
            <path className="cm-deep" d={arch(c - 5, GROUND, 356, 21)} />
            <path className="cm-line" d={`M${c - 3} 322h6l-1 6h-4Z`} />
          </g>
        )
      })}
      <path className="cm-line cm-line--soft" d={`M${x} 390h350`} />
    </g>
  )
}

function EndPavilion({ x }: { x: number }) {
  return (
    <g>
      <path className="cm-roof" d={`M${x - 4} 196 ${x + 42} 150 ${x + 88} 196Z`} />
      <path className="cm-line" d={`M${x + 42} 150v-14`} />
      <rect className="cm-wall" x={x} y="196" width="84" height={GROUND - 196} />
      <rect className="cm-trim" x={x - 5} y="194" width="94" height="9" />
      <rect className="cm-shade" x={x} y="203" width="84" height="6" />
      <rect className="cm-trim" x={x} y="304" width="84" height="7" />
      <rect className="cm-trim" x={x} y="209" width="9" height={GROUND - 209} />
      <rect className="cm-trim" x={x + 75} y="209" width="9" height={GROUND - 209} />
      <path className="cm-frame" d={arch(x + 23, 296, 252, 38)} />
      <path className="cm-glass" d={arch(x + 28, 294, 252, 28)} />
      <path className="cm-line cm-line--light" d={`M${x + 42} 238v56M${x + 28} 258h28M${x + 28} 276h28`} />
      <path className="cm-frame" d={arch(x + 21, GROUND, 346, 42)} />
      <path className="cm-void" d={arch(x + 26, GROUND, 346, 32)} />
      <path className="cm-line cm-line--light" d={`M${x + 42} 330v70`} />
    </g>
  )
}

function Tower() {
  return (
    <g>
      <path className="cm-line" d="M640-56v-26" />
      <circle className="cm-trim" cx="640" cy="-60" r="4" />
      <path className="cm-roof" d="M606-18c0-30 18-38 34-38s34 8 34 38Z" />
      <path className="cm-line cm-line--soft" d="M622-18c0-22 8-34 18-38 10 4 18 16 18 38M640-56v38" />
      <rect className="cm-wall" x="604" y="-12" width="72" height="52" />
      <rect className="cm-trim" x="598" y="-18" width="84" height="7" />
      {range(3).map((i) => (
        <path key={i} className="cm-void" d={arch(610 + i * 22, 38, 8, 16)} />
      ))}
      <rect className="cm-wall" x="592" y="46" width="96" height="150" />
      <rect className="cm-trim" x="585" y="38" width="110" height="9" />
      <rect className="cm-shade" x="592" y="47" width="96" height="6" />
      <rect className="cm-trim" x="592" y="53" width="8" height="140" />
      <rect className="cm-trim" x="680" y="53" width="8" height="140" />
      <circle className="cm-face" cx="640" cy="88" r="25" />
      <path
        className="cm-line"
        d={range(12)
          .map((i) => {
            const a = (i * Math.PI) / 6
            const at = (r: number) => `${(640 + r * Math.sin(a)).toFixed(1)} ${(88 - r * Math.cos(a)).toFixed(1)}`
            return `M${at(18)}L${at(21.5)}`
          })
          .join('')}
      />
      <path className="cm-hand" d="M640 88l-9-7M640 88l12-12" />
    </g>
  )
}

function Portico() {
  return (
    <g>
      <rect className="cm-wall" x="496" y="212" width="288" height={GROUND - 212} />
      <rect className="cm-void" x="512" y="216" width="256" height="172" />
      {range(5).map((i) => {
        const c = 544 + i * 48
        return (
          <g key={i}>
            <path className="cm-deep" d={arch(c - 11, 388, 318, 22)} />
            <rect className="cm-glass" x={c - 10} y="236" width="20" height="40" />
            <path className="cm-line cm-line--light" d={`M${c} 236v40M${c - 10} 254h20`} />
          </g>
        )
      })}
      {range(6).map((i) => {
        const x = 512 + i * 48.4
        return (
          <g key={i}>
            <path className="cm-column" d={`M${x} 382 ${x + 1.5} 224h11L${x + 14} 382Z`} />
            <path className="cm-column-shade" d={`M${x + 9.5} 382 ${x + 9.5} 224h3L${x + 14} 382Z`} />
            <rect className="cm-trim" x={x - 3} y="214" width="20" height="9" />
            <rect className="cm-trim" x={x - 3} y="381" width="20" height="7" />
          </g>
        )
      })}
      <rect className="cm-trim" x="490" y="194" width="300" height="20" />
      <path className="cm-line cm-line--soft" d="M490 201h300" />
      <path className="cm-wall" d="M486 194 640 132 794 194Z" />
      <path className="cm-shade" d="M516 188 640 139 764 188H748L640 146 532 188Z" />
      <path className="cm-line" d="M486 194 640 132 794 194Z" />
      <circle className="cm-trim" cx="640" cy="171" r="11" />
      <path className="cm-line" d="M633 168c3-1 5 0 7 2 2-2 4-3 7-2v8c-3-1-5 0-7 2-2-2-4-3-7-2ZM640 170v8" />
      <rect className="cm-trim" x="484" y="388" width="312" height="4" />
      <rect className="cm-trim" x="474" y="392" width="332" height="4" />
      <rect className="cm-trim" x="464" y="396" width="352" height="4" />
    </g>
  )
}

function Ashoka({ x, h }: { x: number; h: number }) {
  const top = GROUND - h
  const w = h * 0.15
  return (
    <g>
      <path className="cm-trunk" d={`M${x} ${GROUND}v-22`} />
      <path
        className="cm-leaf"
        d={`M${x} ${top}C${x + w * 0.9} ${top + h * 0.3} ${x + w * 1.3} ${GROUND - 40} ${x + w * 0.5} ${GROUND - 13}H${x - w * 0.5}C${x - w * 1.3} ${GROUND - 40} ${x - w * 0.9} ${top + h * 0.3} ${x} ${top}Z`}
      />
      <path
        className="cm-leaf-dark"
        d={`M${x} ${top}C${x + w * 0.9} ${top + h * 0.3} ${x + w * 1.3} ${GROUND - 40} ${x + w * 0.5} ${GROUND - 13}H${x + w * 0.1}C${x + w * 0.5} ${GROUND - h * 0.4} ${x + w * 0.3} ${top + h * 0.3} ${x} ${top}Z`}
      />
    </g>
  )
}

/** Adults at the drawing's own scale, as on an architect's elevation. */
const FIGURES = [
  { x: 330, tone: 'a', flip: false, bag: true },
  { x: 348, tone: 'b', flip: true, bag: false },
  { x: 452, tone: 'b', flip: false, bag: true },
  { x: 846, tone: 'a', flip: true, bag: false },
  { x: 862, tone: 'c', flip: true, bag: true },
  { x: 1010, tone: 'c', flip: false, bag: false },
]

function Figure({ x, tone, flip, bag }: (typeof FIGURES)[number]) {
  return (
    <g transform={`translate(${x} ${GROUND + 12}) scale(${flip ? -1 : 1} 1)`}>
      <path className="cm-legs" d="M-1-23-4 0M1-23 4 0" />
      <path className={`cm-coat cm-coat--${tone}`} d="M-5-22v-13q0-5 5-5t5 5v13Z" />
      {bag && <path className="cm-bag" d="M-5-36h-2.5q-2 0-2 3v7h4.5Z" />}
      <circle className="cm-head" cx="0.6" cy="-44" r="3.4" />
      <path className="cm-hair" d="M-3-43.5c-.6-4.5 6.5-5.5 7.200-1.500-2-.8-4-.3-4.700 1.200Z" />
    </g>
  )
}

/** The front of a college drawn to scale: clock tower, portico and arcaded wings behind a lawn. */
export function Campus({ className = '' }: { className?: string }) {
  return (
    <svg className={`t4-campus ${className}`} viewBox="0 -90 1280 540" aria-hidden="true" focusable="false">
      <rect className="cm-lawn" x="-3000" y={GROUND} width="7280" height="400" />
      <path className="cm-line cm-line--soft" d={`M-3000 ${GROUND}H4280`} />
      <Ashoka x={32} h={150} />
      <Ashoka x={70} h={190} />
      <Ashoka x={1212} h={190} />
      <Ashoka x={1252} h={150} />
      <Wing x={148} />
      <Wing x={782} />
      <EndPavilion x={92} />
      <EndPavilion x={1104} />
      <Tower />
      <Portico />
      <path className="cm-path" d={`M524 ${GROUND}H756L1276 700H4Z`} />
      <Ashoka x={478} h={104} />
      <Ashoka x={802} h={104} />
      {FIGURES.map((figure) => (
        <Figure key={figure.x} {...figure} />
      ))}
    </svg>
  )
}

/** Trees and a clipped hedge behind the hero's display boards. */
export function Garden() {
  return (
    <svg className="t4-garden" viewBox="0 0 800 400" aria-hidden="true" focusable="false">
      <Ashoka x={526} h={350} />
      <Ashoka x={562} h={290} />
      <Ashoka x={800} h={370} />
      <Ashoka x={846} h={300} />
      <path className="cm-leaf-dark" d="M-6 400V368q0-8 8-8H1192q8 0 8 8v32Z" />
      <path className="cm-leaf" d="M-6 378V368q0-8 8-8H1192q8 0 8 8v10Z" />
    </svg>
  )
}

/** A run of arcade arches along the foot of an inner-page banner. */
export function Arcade() {
  return (
    <svg className="t4-arcade" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="t4-arcade" width="48" height="64" patternUnits="userSpaceOnUse">
          <path className="cm-line" d="M0 5.5h48M0 10.5h48M6 64V38a18 18 0 0 1 36 0v26M10 64V38a14 14 0 0 1 28 0v26M0 38.5h6M42 38.5h6" />
        </pattern>
      </defs>
      <rect width="100%" height="64" fill="url(#t4-arcade)" />
    </svg>
  )
}

export function EmptyDocs({ className = '' }: { className?: string }) {
  return (
    <svg className={`t4-ill--docs ${className}`} viewBox="0 0 96 84" aria-hidden="true" focusable="false">
      <path className="cm-sheet" d="M30 6h34l14 14v52H30Z" />
      <path className="cm-sheet" d="M18 14h34l14 14v50H18Z" />
      <path className="cm-line" d="M52 14v14h14M28 40h28M28 50h28M28 60h18" />
    </svg>
  )
}
