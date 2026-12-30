import React from 'react'
import Icon from './icons'
import Reveal from './Reveal'

const BARS = [
  [34, 52, 44, 70, 88],
  [60, 42, 66, 54, 78],
  [28, 46, 64, 58, 92],
  [50, 72, 40, 84, 66],
]
const TREND = 'M0 96C50 92 70 60 120 66s70 26 120-6 90-44 160-48'

/** Records travelling from schools to the UDISE+ cloud. */
function SyncPanel({ count, caption }: { count: number; caption?: string | null }) {
  return (
    <div className="ed-sync">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="ed-sync__row">
          <Icon name="School" size={34} />
          <svg className="ed-sync__line" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6h200" style={{ animationDuration: `${1.4 + i * 0.35}s` }} />
          </svg>
          <span className="ed-sync__status">
            <Icon name="Check" size={16} />
          </span>
        </div>
      ))}
      {caption && (
        <p className="ed-sync__foot">
          <Icon name="DatabaseZap" size={26} />
          {caption}
        </p>
      )}
    </div>
  )
}

export default function DashboardArt(props: any) {
  const count = Math.max(1, Math.min(4, Number(props.chartCount) || 3))

  if (props.layoutVariant === 'syncStatusPanel') {
    return (
      <Reveal>
        <SyncPanel count={count} caption={props.syncFooterText} />
      </Reveal>
    )
  }

  return (
    <Reveal className="ed-dash">
      <div className={`ed-dash__frame ${props.theme === 'dark' ? 'ed-dash__frame--dark' : ''}`}>
        {props.topBadgeValue && (
          <p className="ed-dash__top">
            <span>{props.topBadgeLabel}</span>
            <strong>{props.topBadgeValue}</strong>
          </p>
        )}
        <div aria-hidden="true">
          <div className="ed-dash__charts" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
            {BARS.slice(0, count).map((bars, i) => (
              <svg key={i} viewBox="0 0 100 100" preserveAspectRatio="none">
                {bars.map((height, j) => (
                  <rect
                    key={j}
                    x={4 + j * 19}
                    y={100 - height}
                    width="13"
                    height={height}
                    className={j === bars.length - 1 ? 'is-peak' : undefined}
                    style={{ animationDelay: `${300 + (i * 3 + j) * 60}ms` }}
                  />
                ))}
              </svg>
            ))}
          </div>
          <svg className="ed-dash__trend" viewBox="0 0 400 120" preserveAspectRatio="none">
            <path d={`${TREND}v108H0Z`} className="ed-dash__area" />
            <path d={TREND} className="ed-dash__line" />
          </svg>
        </div>
      </div>
      {(props.bottomSummary || props.bottomChipPrimary) && (
        <div className="ed-dash__note">
          <p className="ed-dash__chips">
            {props.bottomChipPrimary && <span>{props.bottomChipPrimary}</span>}
            {props.bottomChipSecondary && <span>{props.bottomChipSecondary}</span>}
          </p>
          <p style={{ color: props.bottomSummaryColor || undefined }}>{props.bottomSummary}</p>
        </div>
      )}
    </Reveal>
  )
}
