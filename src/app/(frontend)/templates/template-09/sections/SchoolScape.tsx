import React from 'react'
import ScrollVar from '../motion/ScrollVar'

function Palm({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path className="t9-scape__trunk" d="M0 0C5-32 2-62 11-94" />
      <path d="M11-94q-20-22-46-8 25-3 46 8zM11-94q-26-6-40 19 19-15 40-19zM11-94q-4-26-28-31 18 10 28 31zM11-94q20-22 46-8-25-3-46 8zM11-94q26-6 40 19-19-15-40-19zM11-94q4-26 28-31-18 10-28 31z" />
    </g>
  )
}

/** A low house with a tiled roof and two lit windows. */
function House({ x, y, width = 92 }: { x: number; y: number; width?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="is-wall" d={`M8-40H${width - 8}V0H8z`} />
      <path className="is-roof" d={`M0-38 18-62H${width - 18}L${width}-38z`} />
      <path className="is-light" d={`M20-28h12v14H20zM${width - 32}-28h12v14h-12z`} />
    </g>
  )
}

const WINDOWS = [578, 603, 628, 653, 775, 800, 825, 850]

/**
 * A school among hills, houses and palms, in tones of the brand colour. Each layer
 * moves at its own speed with the scroll, and the bus drives along the road.
 */
export default function SchoolScape() {
  return (
    <ScrollVar className="t9-scape" start="top bottom" end="bottom top" aria-hidden="true">
      <svg viewBox="0 0 1440 300" focusable="false">
        <circle className="t9-scape__sun" cx="1130" cy="146" r="38" />
        <path
          className="t9-scape__far"
          d="M0 176C170 96 300 104 470 158S770 78 960 140s320-74 480-16v336H0z"
        />
        <path className="t9-scape__near" d="M0 214c200-56 380-26 560-14s340-54 540-14 250-22 340-12v286H0z" />

        <g className="t9-scape__village">
          <Palm x={64} y={262} size={1.15} />
          <House x={96} y={262} />
          <House x={206} y={262} width={112} />
          <Palm x={348} y={262} size={1.3} />
          <Palm x={392} y={262} size={0.95} />
          <Palm x={1016} y={262} size={1.2} />
          <House x={1062} y={262} width={112} />
          <Palm x={1204} y={262} />
          <House x={1236} y={262} />
          <Palm x={1370} y={262} size={1.3} />
          <path d="M-80 262h1600v90H-80z" />
        </g>

        <g className="t9-scape__school">
          <circle className="is-tree" cx="522" cy="222" r="26" />
          <circle className="is-tree" cx="494" cy="236" r="19" />
          <circle className="is-tree" cx="918" cy="222" r="26" />
          <circle className="is-tree" cx="946" cy="236" r="19" />
          <path className="is-roof" d="M552 172 568 152H872l16 20z" />
          <path className="is-wall" d="M560 172H880v96H560z" />
          <path className="is-front" d="M680 148h80v120h-80z" />
          <path className="is-roof" d="m668 150 52-34 52 34z" />
          <circle className="is-light" cx="720" cy="138" r="6" />
          <path className="is-light" d="M710 226q0-10 10-10t10 10v36h-20z" />
          <path className="is-light" d="M694 166h12v18h-12zM714 166h12v18h-12zM734 166h12v18h-12z" />
          <path
            className="is-light"
            d={WINDOWS.map((x) => `M${x} 184h13v18h-13zM${x} 220h13v18h-13z`).join('')}
          />
          <path className="is-roof" d="M560 208h120v4H560zM760 208h120v4H760z" />
          <path className="is-front" d="M688 256h64v6h-64zM680 262h80v8h-80z" />
          <path className="t9-scape__pole" d="M720 118V72" />
          <path className="is-light" d="M721 73q10-5 18 0t16 0v18q-8 5-16 0t-18 0z" />
        </g>

        <path className="t9-scape__road" d="M0 262h1440v80H0z" />
        <path className="t9-scape__lane" d="M0 286h1440" />
        <g className="t9-scape__bus">
          <path className="is-body" d="M400 242q0-6 6-6h74q5 0 7 5l5 13q1 2 1 5v17H400z" />
          <path
            className="is-pane"
            d="M407 243h14v12h-14zM426 243h14v12h-14zM445 243h14v12h-14zM465 243h15l5 12h-20z"
          />
          <path className="is-pane" d="M400 262h93v3h-93z" />
          <circle className="is-wheel" cx="419" cy="277" r="8" />
          <circle className="is-wheel" cx="474" cy="277" r="8" />
        </g>
      </svg>
    </ScrollVar>
  )
}
