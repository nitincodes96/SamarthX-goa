import React from 'react'
import { FigureChart } from '../Decor'
import { Drift } from '../motion/Parallax'
import Odometer from '../motion/Odometer'
import { Icon, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type Statistics = BlockOf<'statistics'>

/**
 * Figures as one row of colour-blocked cards: the first on the brand colour
 * with a drawn chart beside its icon, the rest on the tints. Digits roll into place and
 * alternate cards drift at different speeds.
 */
export default function ImpactLedger(block: Statistics) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <section className="t5-section">
      <div className="t5-wrap">
        <SectionTitle split heading={block.sectionHeading} description={block.sectionDescription} />

        <ol className={`t5-figures t5-figures--${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <Drift y={i % 2 ? 36 : 12} className={`t5-figure t5-figure--${i === 0 ? 'brand' : ['one', 'two', 'surface'][(i - 1) % 3]}`}>
                <div className="t5-figure__top">
                  <span className="t5-ico">
                    <Icon name={stat.icon} size={24} />
                  </span>
                  {i === 0 && <FigureChart />}
                </div>
                <p className="t5-figure__value">
                  {stat.prefix}
                  {typeof stat.numericValue === 'number' && (
                    <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                  )}
                  {stat.suffix}
                </p>
                <h3 className="t5-figure__label">{stat.label?.trim()}</h3>
                {stat.description && <p className="t5-figure__note">{stat.description}</p>}
              </Drift>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
