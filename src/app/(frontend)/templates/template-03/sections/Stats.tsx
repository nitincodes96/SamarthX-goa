import React from 'react'
import CountUp from '../motion/CountUp'
import { Trend } from '../Decor'
import { HighlightStrip, highlightLabel } from './HomeHero'
import { Icon, SectionHead } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
type Statistics = BlockOf<'statistics'>

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

/**
 * Principles as rows in two columns: the icon in a square in the left gutter,
 * then title and text, each row closed by a hairline.
 */
export function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null
  if (isHighlights(block)) return <HighlightStrip items={items} />
  return (
    <section className="t3-section">
      <div className="t3-wrap">
        <ul data-t3-reveal="stagger" className="t3-rows t3-rows--two">
          {items.map((item, i) => (
            <li key={item.id || i} className="t3-row">
              <span className="t3-square">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="t3-row__title">{highlightLabel(item)}</h3>
              {item.description && <p className="t3-row__text">{item.description}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Figures as a ruled row: a navy bar on top of each, the number at display size, label and note below, a drawn trend line under the row. */
export function Figures(block: Statistics) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null
  return (
    <section className="t3-section">
      <div className="t3-wrap">
        <SectionHead heading={block.sectionHeading} description={block.sectionDescription} />
        <ol data-t3-reveal="stagger" className={`t3-figures t3-figures--n${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i} className="t3-figure">
              <Icon name={stat.icon} size={26} className="t3-figure__icon" />
              <p className="t3-figure__value">
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <CountUp value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix}
              </p>
              <h3 className="t3-figure__label">{stat.label?.trim()}</h3>
              {stat.description && <p className="t3-figure__note">{stat.description}</p>}
            </li>
          ))}
        </ol>
        <Trend />
      </div>
    </section>
  )
}
