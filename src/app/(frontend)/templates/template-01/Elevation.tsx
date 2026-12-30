import React from 'react'
import Parallax from './Parallax'
import People from './People'

const GROUND = 400
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Which panes are lit; a fixed pattern, so server and client agree. */
const isLit = (floor: number, bay: number) => (bay * 7 + floor * 5) % 11 < 3

function Workshop() {
  return (
    <g>
      {range(5).map((i) => {
        const x = 84 + i * 72
        return (
          <g key={i}>
            <path className="el-roof" d={`M${x} 286V232L${x + 72} 270V286Z`} />
            <path className="el-glass" d={`M${x + 4} 280V242L${x + 16} 248V280Z`} />
          </g>
        )
      })}
      <rect className="el-wall" x="84" y="284" width="360" height={GROUND - 284} />
      {range(10).map((i) => (
        <g key={i}>
          <rect
            className={i % 4 === 1 ? 'el-lit' : 'el-glass'}
            x={94 + i * 35}
            y="304"
            width="25"
            height="44"
          />
          <path className="el-line" d={`M${94 + i * 35} 326h25`} />
        </g>
      ))}
      <path className="el-line" d="M84 362h360M84 374h360M84 386h360" />
      <rect className="el-lit" x="402" y="356" width="36" height={GROUND - 356} />
      <path className="el-line-dark" d="M420 356v44" />
    </g>
  )
}

function MainBlock() {
  return (
    <g>
      <rect className="el-wall-light" x="468" y="150" width="504" height={GROUND - 150} />
      <rect className="el-roof" x="456" y="140" width="528" height="12" />
      {range(3).map((floor) => {
        const y = 168 + floor * 56
        return (
          <g key={floor}>
            {range(14).map((bay) => {
              const x = 480 + bay * 34.6
              const lit = isLit(floor, bay)
              return (
                <g key={bay}>
                  <rect
                    className={lit ? 'el-lit' : 'el-glass'}
                    style={lit ? { animationDelay: `${500 + ((bay * 5 + floor * 3) % 9) * 130}ms` } : undefined}
                    x={x}
                    y={y}
                    width="28"
                    height="38"
                  />
                  <path className="el-line" d={`M${x + 14} ${y}v38M${x} ${y + 12}h28`} />
                </g>
              )
            })}
            <rect className="el-slab" x="462" y={y + 45} width="516" height="4" />
          </g>
        )
      })}
      <rect className="el-void" x="480" y="340" width="480" height={GROUND - 340} />
      <rect className="el-lit" x="672" y="350" width="96" height={GROUND - 350} />
      <path className="el-line-dark" d="M696 350v50M720 350v50M744 350v50M672 364h96" />
      {range(11).map((i) => (
        <rect key={i} className="el-wall-light" x={476 + i * 47.6} y="336" width="9" height={GROUND - 336} />
      ))}
    </g>
  )
}

function StairTower() {
  return (
    <g>
      <path className="el-mast" d="M1040 76V20" />
      <rect className="el-tower" x="996" y="76" width="88" height={GROUND - 76} />
      <rect className="el-glass" x="1012" y="96" width="24" height="284" />
      {range(9).map((i) => (
        <path key={i} className="el-line" d={`M1012 ${120 + i * 28}h24`} />
      ))}
      <rect className="el-lit" x="1012" y="180" width="24" height="24" />
      <rect className="el-lit" x="1012" y="292" width="24" height="24" />
      <path className="el-line" d="M1050 76v324M1060 76v324M1070 76v324" />
    </g>
  )
}

function ArcadeHall() {
  return (
    <g>
      <path className="el-roof" d="M1092 268 1120 224H1348L1376 268Z" />
      {range(10).map((i) => (
        <path key={i} className="el-line" d={`M${1132 + i * 23} 224 ${1112 + i * 27} 268`} />
      ))}
      <rect className="el-wall" x="1104" y="268" width="260" height={GROUND - 268} />
      {range(6).map((i) => {
        const x = 1114 + i * 41
        return (
          <path
            key={i}
            className={i === 2 || i === 3 ? 'el-lit' : 'el-void'}
            d={`M${x} ${GROUND}V318a16 16 0 0 1 32 0V${GROUND}Z`}
          />
        )
      })}
      <path className="el-line" d="M1104 284h260" />
    </g>
  )
}

/** A tree the way an architect draws one: trunk, branches and an outline. */
function Tree({ x, r }: { x: number; r: number }) {
  const cy = GROUND - r * 1.9
  return (
    <g className="el-tree">
      <circle cx={x} cy={cy} r={r} />
      <path
        d={`M${x} ${GROUND}V${cy - r * 0.6}M${x} ${cy + r * 0.5}l${r * 0.6} ${-r * 0.6}M${x} ${cy + r * 0.5}l${-r * 0.6} ${-r * 0.6}M${x} ${cy}l${r * 0.4} ${-r * 0.45}M${x} ${cy}l${-r * 0.4} ${-r * 0.45}`}
      />
    </g>
  )
}

/** Front elevation of a school at dusk: workshop, classroom block, stair tower and arcade. */
export default function Elevation({ className = '', people = false }: { className?: string; people?: boolean }) {
  return (
    <div className={`el ${className}`} aria-hidden="true">
      <Parallax className="el__layer" speed={0.12} fromTop>
        <svg viewBox="0 0 1440 420">
          <path className="el-axis" d={range(27).map((i) => `M${-516 + i * 96}-400V${GROUND}`).join('')} />
          <path className="el-far" d="M-600 400V318H-180V286H60V400M380 400V206H620V400M900 400V178H1180V400M1330 400V300H1640V262H2060V400" />
        </svg>
      </Parallax>
      <div className="el__layer">
        <svg viewBox="0 0 1440 420">
          <Workshop />
          <MainBlock />
          <StairTower />
          <ArcadeHall />
          {[
            [-250, 34],
            [-120, 44],
            [20, 38],
            [456, 26],
            [984, 30],
            [1412, 42],
            [1540, 34],
            [1660, 46],
          ].map(([x, r]) => (
            <Tree key={x} x={x} r={r} />
          ))}
          <rect className="el-ground" x="-1600" y={GROUND} width="4640" height="24" />
          <path className="el-kerb" d={`M-1600 ${GROUND}H3040`} />
        </svg>
      </div>
      {people && (
        <div className="el__layer">
          <People />
        </div>
      )}
    </div>
  )
}
