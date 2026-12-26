import React from 'react'
import CountUp from '../motion/CountUp'
import { Shelf } from '../Decor'
import { HighlightStrip, highlightLabel } from './HomeHero'
import { Icon, SectionHead } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
type Statistics = BlockOf<'statistics'>

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

/** Principles as white cards on the cream band. */
export function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null
  if (isHighlights(block)) return <HighlightStrip items={items} />
  return (
    <section className="t4-section t4-surface">
      <div className="t4-wrap">
        <ul data-t4-reveal="stagger" className={`t4-cards t4-cards--n${Math.min(items.length, 3)}`}>
          {items.map((item, i) => (
            <li key={item.id || i} className="t4-card">
              <Icon name={item.icon} size={28} className="t4-card__icon" />
              <h3 className="t4-card__title">{highlightLabel(item)}</h3>
              {item.description && <p className="t4-card__text">{item.description}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figures on the navy band: serif numbers, label and note, divided by soft rules, a drawn shelf at its foot. */
export function Figures(block: Statistics) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null
  return (
    <section className="t4-section t4-navy t4-figures-band">
      <div className="t4-wrap">
        <SectionHead dark heading={block.sectionHeading} description={block.sectionDescription} />
        <ol data-t4-reveal="stagger" className={`t4-figures t4-figures--n${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i} className="t4-figure">
              <Icon name={stat.icon} size={26} className="t4-figure__icon" />
              <p className="t4-figure__value">
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <CountUp value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix}
              </p>
              <h3 className="t4-figure__label">{stat.label?.trim()}</h3>
              {stat.description && <p className="t4-figure__note">{stat.description}</p>}
            </li>
          ))}
        </ol>
      </div>
      <Shelf />
    </section>
  )
}
