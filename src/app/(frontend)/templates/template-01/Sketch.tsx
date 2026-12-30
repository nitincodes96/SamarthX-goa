import React from 'react'

const GROUND = 110
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const arch = (x: number, spring: number, w: number, base = GROUND) =>
  `M${x} ${base}V${spring}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${base}`

function Tree({ x, r }: { x: number; r: number }) {
  const cy = GROUND - r * 2
  return (
    <g>
      <circle className="sk-tint" cx={x} cy={cy} r={r} />
      <path
        d={`M${x} ${GROUND}V${cy - r * 0.6}M${x} ${cy + r * 0.5}l${r * 0.6} ${-r * 0.6}M${x} ${cy + r * 0.5}l${-r * 0.6} ${-r * 0.6}M${x} ${cy}l${r * 0.4} ${-r * 0.45}M${x} ${cy}l${-r * 0.4} ${-r * 0.45}`}
      />
    </g>
  )
}

function Library({ x }: { x: number }) {
  return (
    <g>
      <path className="sk-sheet" d={`M${x + 8} 104V44H${x + 212}V104Z`} />
      <path className="sk-sheet" d={`M${x} 44 ${x + 110} 12 ${x + 220} 44Z`} />
      <path d={`M${x + 24} 40 ${x + 110} 16 ${x + 196} 40M${x} 50H${x + 220}`} />
      <circle className="sk-accent" cx={x + 110} cy="32" r="6" />
      {range(7).map((i) => (
        <path key={i} className="sk-sheet" d={`M${x + 12 + i * 31.5} 104V53h8V104Z`} />
      ))}
      {range(6).map((i) => (
        <path key={i} className={i === 2 || i === 3 ? 'sk-accent' : 'sk-tint'} d={`${arch(x + 25 + i * 31.5, 74, 13, 104)}Z`} />
      ))}
      <path className="sk-sheet" d={`M${x + 2} 104H${x + 218}v3H${x + 222}v3H${x - 2}v-3h4Z`} />
    </g>
  )
}

function ClockGate({ x }: { x: number }) {
  return (
    <g>
      <path className="sk-sheet" d={`M${x} ${GROUND}V52H${x + 110}V${GROUND}Z`} />
      <path className="sk-sheet" d={`M${x + 38} 52V14H${x + 72}V52Z`} />
      <path className="sk-brand" d={`M${x + 34} 14 ${x + 55} 2 ${x + 76} 14Z`} />
      <circle className="sk-accent" cx={x + 55} cy="31" r="10" />
      <path d={`M${x + 55} 25v6l4 3M${x - 4} 52H${x + 114}M${x} 60H${x + 110}`} />
      <path className="sk-tint" d={arch(x + 36, 86, 38)} />
      <path className="sk-tint" d={`${arch(x + 10, 92, 15)}M${x + 85} ${GROUND}V92a7.5 7.5 0 0 1 15 0V${GROUND}`} />
      <path d={`M${x + 45} ${GROUND}V69M${x + 55} ${GROUND}V67M${x + 65} ${GROUND}V69M${x + 36} 92h38`} />
    </g>
  )
}

function Arcade({ x }: { x: number }) {
  return (
    <g>
      <path className="sk-brand" d={`M${x - 6} 58 ${x + 10} 38H${x + 230}L${x + 246} 58Z`} />
      <path className="sk-sheet" d={`M${x} 58H${x + 240}V${GROUND}H${x}Z`} />
      <path d={`M${x} 64H${x + 240}`} />
      {range(7).map((i) => (
        <path key={i} className={i === 4 ? 'sk-accent' : 'sk-tint'} d={arch(x + 8 + i * 33, 84, 24)} />
      ))}
    </g>
  )
}

/** A glazed laboratory block. */
function Laboratory({ x }: { x: number }) {
  return (
    <g>
      <path className="sk-tint" d={`M${x} ${GROUND}V50H${x + 104}V${GROUND}Z`} />
      <path className="sk-sheet" d={`M${x - 6} 44H${x + 110}v6H${x - 6}Z`} />
      <path className="sk-accent" d={`M${x + 26} 70h26v20H${x + 26}Z`} />
      <path d={`${range(3).map((i) => `M${x + 26 + i * 26} 50V${GROUND}`).join('')}M${x} 70h104M${x} 90h104`} />
      <path className="sk-sheet" d={`M${x + 70} 44V32h18v12M${x + 14} 44v-7h30v7`} />
    </g>
  )
}

function WaterTower({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x + 8} ${GROUND} ${x + 14} 44M${x + 52} ${GROUND} ${x + 46} 44M${x + 10} 88 ${x + 48} 66M${x + 50} 88 ${x + 12} 66M${x + 10} 88h40M${x + 12} 66h36`} />
      <path className="sk-sheet" d={`M${x + 4} 44V20H${x + 56}V44Z`} />
      <path className="sk-brand" d={`M${x} 20 ${x + 30} 6 ${x + 60} 20Z`} />
      <path d={`M${x + 4} 32h52`} />
    </g>
  )
}

function Bicycle({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="100" r="9.5" />
      <circle cx={x + 28} cy="100" r="9.5" />
      <path
        className="sk-frame"
        d={`M${x} 100 ${x + 8} 86H${x + 23}L${x + 13} 100H${x}M${x + 13} 100 ${x + 6} 82M${x + 2} 82h8M${x + 28} 100 ${x + 22} 80h6`}
      />
    </g>
  )
}

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} ${GROUND}V50M${x - 4} ${GROUND}h8`} />
      <path className="sk-accent" d={`M${x - 5} 50 ${x - 7} 37H${x + 7}L${x + 5} 50Z`} />
      <path d={`M${x - 9} 37 ${x} 30 ${x + 9} 37Z`} />
    </g>
  )
}

function Bench({ x }: { x: number }) {
  return <path d={`M${x} 88h46M${x} 93h46M${x - 2} 99h50M${x + 5} 86v24M${x + 41} 86v24`} />
}

function NoticeBoard({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x + 6} ${GROUND}V60M${x + 58} ${GROUND}V60`} />
      <path className="sk-sheet" d={`M${x} 60H${x + 64}V94H${x}Z`} />
      <path className="sk-brand" d={`M${x - 4} 54H${x + 68}v6H${x - 4}Z`} />
      <path className="sk-tint" d={`M${x + 7} 66h13v18H${x + 7}ZM${x + 44} 66h13v14H${x + 44}Z`} />
      <path className="sk-accent" d={`M${x + 25} 66h14v21H${x + 25}Z`} />
    </g>
  )
}

const TREES = [
  [40, 20], [368, 26], [500, 24], [806, 20], [930, 26], [1066, 22], [1334, 22], [1560, 26], [1704, 22], [2016, 26], [2196, 20], [2370, 24],
]
const GUIDES = [90, 330, 500, 660, 770, 945, 1090, 1200, 1310, 1424, 1590, 1650, 1744, 1984, 2100, 2240]

/** The hero's copy sits on a drawing sheet: campus details in outline, with their setting-out lines running up behind the text. */
export default function Sketch() {
  return (
    <div className="ed-sketch" aria-hidden="true">
      <svg viewBox="0 0 2400 110">
        <path className="sk-guide" d={GUIDES.map((x) => `M${x} ${GROUND}V-900`).join('')} />
        {TREES.map(([x, r]) => (
          <Tree key={x} x={x} r={r} />
        ))}
        <Arcade x={90} />
        <Lamp x={430} />
        <Bench x={546} />
        <Lamp x={624} />
        <ClockGate x={660} />
        <Bicycle x={834} />
        <Bicycle x={888} />
        <Laboratory x={952} />
        <Library x={1090} />
        <Bench x={1366} />
        <Lamp x={1440} />
        <NoticeBoard x={1472} />
        <WaterTower x={1610} />
        <Arcade x={1744} />
        <Bicycle x={2062} />
        <Lamp x={2130} />
        <Laboratory x={2240} />
      </svg>
    </div>
  )
}
