import React from 'react'

const GROUND = 196
const arch = (x: number, top: number, w: number) =>
  `M${x} ${GROUND}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${GROUND}Z`
const tree = (x: number, h: number) =>
  `M${x} ${GROUND - h}C${x + 20} ${GROUND - h * 0.5} ${x + 16} ${GROUND} ${x} ${GROUND}S${x - 20} ${GROUND - h * 0.5} ${x} ${GROUND - h}Z`

const TREES = [
  [50, 62],
  [86, 84],
  [554, 84],
  [590, 62],
]

/** The front of a college in a few flat shapes: clock tower, entrance and two arcaded wings. */
export default function CollegeArt() {
  return (
    <svg className="ed-college" viewBox="0 0 640 220" aria-hidden="true" focusable="false">
      <path className="co-wall" d={`M120 116h400v${GROUND - 116}H120Z`} />
      <path className="co-roof" d="M110 116 126 98H514L530 116Z" />
      {[136, 172, 208, 404, 440, 476].map((x, i) => (
        <path key={x} className={i === 1 || i === 4 ? 'co-lit' : 'co-glass'} d={arch(x, 136, 24)} />
      ))}

      <path className="co-front" d="M292 34h56v70H292Z" />
      <path className="co-roof" d="M286 34 320 12l34 22Z" />
      <circle className="co-clock" cx="320" cy="60" r="14" />
      <path className="co-hand" d="M320 60v-8M320 60l6 4" />

      <path className="co-front" d={`M250 112h140v${GROUND - 112}H250Z`} />
      <path className="co-front" d="M240 112 320 80l80 32Z" />
      <path className="co-wall" d="M264 107 320 85l56 22Z" />
      <path className="co-glass" d={`${arch(264, 136, 24)}${arch(352, 136, 24)}`} />
      <path className="co-lit" d={arch(303, 128, 34)} />

      {TREES.map(([x, h]) => (
        <path key={x} className="co-tree" d={tree(x, h)} />
      ))}
      <path className="co-ground" d={`M0 ${GROUND}h640v24H0Z`} />
    </svg>
  )
}
