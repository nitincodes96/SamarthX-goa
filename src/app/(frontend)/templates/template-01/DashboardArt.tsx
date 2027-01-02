import React from 'react'
import Icon from './icons'
import CollegeArt from './CollegeArt'
import Reveal from './Reveal'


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
  if (props.layoutVariant === 'syncStatusPanel') {
    const count = Math.max(1, Math.min(4, Number(props.chartCount) || 3))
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
        <CollegeArt />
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
