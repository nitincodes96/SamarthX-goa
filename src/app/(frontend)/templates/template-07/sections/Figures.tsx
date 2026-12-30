import React from 'react'
import Climb from '../motion/Climb'
import Odometer from '../motion/Odometer'
import ScrollVar from '../motion/ScrollVar'
import { Icon, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

/** Figures on a brand-colour panel that opens to the full width of the screen as it scrolls in. */
export default function Figures(block: BlockOf<'statistics'>) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <ScrollVar as="section" className="t7-section t7-ink t7-widen" end="top 45%">
      <div className="t7-wrap">
        <SectionTitle heading={block.sectionHeading} description={block.sectionDescription} />
        <Climb className={`t7-figures t7-cols--${Math.min(stats.length, 4)}`} step={56}>
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <Icon name={stat.icon} size={32} />
              <p className="t7-figure__value">
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix}
              </p>
              <h3 className="t7-card__title">{stat.label?.trim()}</h3>
              {stat.description && <p className="t7-card__text">{stat.description}</p>}
            </li>
          ))}
        </Climb>
      </div>
    </ScrollVar>
  )
}
