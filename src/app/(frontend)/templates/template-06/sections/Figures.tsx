import React from 'react'
import { DepthCard } from '../motion/Parallax'
import Odometer from '../motion/Odometer'
import { CardArt, SectionTitle, tintAt } from '../ui'
import type { BlockOf } from '../types'

type Statistics = BlockOf<'statistics'>

/**
 * Figures on the brand colour: the title holds still on the left while two
 * columns of tinted cards pass it at different speeds.
 */
export default function Figures(block: Statistics) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <section className="t6-section t6-ink">
      <div className="t6-wrap t6-figures">
        <div className="t6-figures__title">
          <SectionTitle layout="stack" heading={block.sectionHeading} description={block.sectionDescription} />
        </div>
        <ul className="t6-figures__grid">
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <DepthCard y={i % 2 ? 44 : 8} className={`t6-card t6-figure ${tintAt(i)}`}>
                <p className="t6-figure__value">
                  {stat.prefix}
                  {typeof stat.numericValue === 'number' && (
                    <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                  )}
                  {stat.suffix}
                </p>
                <h3 className="t6-card__title">{stat.label?.trim()}</h3>
                {stat.description && <p className="t6-card__text">{stat.description}</p>}
                <CardArt icon={stat.icon} depth={34} />
              </DepthCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
