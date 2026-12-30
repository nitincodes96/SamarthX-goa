import React from 'react'

type Kind = 'shirt' | 'kurta' | 'pupil'

interface Walker {
  kind: Kind
  from: number
  to: number
  /** How far along the route the walker already is on load, 0 to 1. */
  at: number
  /** The route starts and ends in a doorway, so the figure fades there. */
  doors?: boolean
}

const PAVEMENT = 409
/** Ground covered by one full stride of a figure at scale 1. */
const STRIDE = 23.4
const SIZE: Record<Kind, number> = { shirt: 1.2, kurta: 1.14, pupil: 0.9 }
const CADENCE: Record<Kind, number> = { shirt: 1.15, kurta: 1.12, pupil: 0.92 }

const WALKERS: Walker[] = [
  { kind: 'shirt', from: -700, to: 2140, at: 0.38 },
  { kind: 'kurta', from: -700, to: 2140, at: 0.15 },
  { kind: 'pupil', from: -700, to: 2140, at: 0.69 },
  { kind: 'kurta', from: 2140, to: -700, at: 0.34 },
  { kind: 'pupil', from: 2140, to: -700, at: 0.44 },
  { kind: 'shirt', from: 2140, to: -700, at: 0.82 },
  { kind: 'pupil', from: 744, to: 1212, at: 0.3, doors: true },
  { kind: 'kurta', from: 1171, to: 744, at: 0.75, doors: true },
  { kind: 'pupil', from: 420, to: 696, at: 0.25, doors: true },
  { kind: 'shirt', from: 696, to: 420, at: 0.72, doors: true },
]

function Leg({ far = false }: { far?: boolean }) {
  return (
    <g transform="translate(0 -15)">
      <g className={`pp-thigh ${far ? 'pp-far' : ''}`}>
        <path d="M0 0V7.5" />
        <g transform="translate(0 7.5)">
          <g className="pp-shin">
            <path d="M0 0V6.8H1.8" />
          </g>
        </g>
      </g>
    </g>
  )
}

function Arm({ far = false }: { far?: boolean }) {
  return (
    <g transform="translate(0 -24)">
      <path className={`pp-arm ${far ? 'pp-far' : ''}`} d="M0 0 0.2 5 1.4 9.6" />
    </g>
  )
}

/** A figure facing right, about 31 units tall with its feet at the origin. */
function Figure({ kind }: { kind: Kind }) {
  return (
    <g className={`pp pp--${kind}`}>
      <Arm far />
      <Leg far />
      <Leg />
      {kind === 'pupil' && <rect className="pp-bag" x="-5.4" y="-24.6" width="4" height="8" rx="1" />}
      {kind === 'kurta' ? (
        <path className="pp-body" d="M-2.2-25.4H2L3.4-9H-3.6Z" />
      ) : (
        <path className="pp-body" d="M-2.3-25.4H2.1L2.2-14H-2.2Z" />
      )}
      <circle className="pp-head" cx="0.4" cy="-28.6" r="2.4" />
      <path
        className="pp-hair"
        d={
          kind === 'kurta'
            ? 'M2.4-30C1.6-31.6-0.6-31.8-1.8-30.4-3-29-2.8-27-3.2-24.2H-1.2L-0.6-28.6Z'
            : 'M2.6-29.6C1.8-31.6-0.8-31.8-1.8-30.2-2.4-29.2-2.3-28.2-2-27.2L-0.8-28.8Z'
        }
      />
      <Arm />
    </g>
  )
}

/** People crossing in front of the school, and two talking by the entrance. */
export default function People() {
  return (
    <svg className="el-people" viewBox="0 0 1440 420">
      {[
        { x: 560, kind: 'kurta' as const, flip: 1 },
        { x: 575, kind: 'shirt' as const, flip: -1 },
      ].map(({ x, kind, flip }) => (
        <g key={x} className="pp-still" transform={`translate(${x} ${PAVEMENT - 3}) scale(${SIZE[kind] * flip} ${SIZE[kind]})`}>
          <Figure kind={kind} />
        </g>
      ))}
      {WALKERS.map(({ kind, from, to, at, doors }, i) => {
        const size = SIZE[kind]
        const seconds = (Math.abs(to - from) * CADENCE[kind]) / (STRIDE * size)
        return (
          <g
            key={i}
            className={`pp-route ${doors ? 'pp-route--doors' : ''}`}
            style={
              {
                '--from': `${from}px`,
                '--to': `${to}px`,
                '--at': `${from + (to - from) * at}px`,
                '--route': `${seconds.toFixed(1)}s`,
                '--start': `${(-seconds * at).toFixed(1)}s`,
                '--stride': `${CADENCE[kind]}s`,
              } as React.CSSProperties
            }
          >
            <g transform={`translate(0 ${PAVEMENT + (i % 3) * 2}) scale(${to > from ? size : -size} ${size})`}>
              <Figure kind={kind} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
