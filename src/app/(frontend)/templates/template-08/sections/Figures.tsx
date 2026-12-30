import React from 'react'
import Odometer from '../motion/Odometer'
import Reveal from '../motion/Reveal'
import { Icon, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

/** Figures on the brand colour. */
export default function Figures(block: BlockOf<'statistics'>) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <section className="t8-section t8-ink">
      <div className="t8-wrap">
        <SectionTitle heading={block.sectionHeading} description={block.sectionDescription} />
        <Reveal as="ul" stagger className={`t8-figures t8-cols--${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <p className="t8-figure__value">
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix}
              </p>
              <h3 className="t8-figure__label">
                <Icon name={stat.icon} size={20} />
                {stat.label?.trim()}
              </h3>
              {stat.description && <p className="t8-card__text">{stat.description}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
