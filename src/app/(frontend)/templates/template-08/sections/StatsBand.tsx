import React from 'react'
import Reveal from '../motion/Reveal'
import { Icon } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
export type StatsItem = NonNullable<StatsBar['items']>[number]

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

const itemLabel = (item: StatsItem) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare labels as one row of outlined boxes. */
export function Badges({ items }: { items: StatsItem[] }) {
  return (
    <ul className="t8-badges">
      {items.map((item, i) => (
        <li key={item.id || i}>
          <Icon name={item.icon} size={22} />
          <span>{itemLabel(item)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Bare labels as boxes; items with descriptions as open columns under a rule. */
export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null

  if (isHighlights(block)) {
    return (
      <section className="t8-wrap t8-badges-row">
        <Badges items={items} />
      </section>
    )
  }

  return (
    <section className="t8-section">
      <div className="t8-wrap">
        <Reveal as="ul" stagger className={`t8-cards t8-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i} className="t8-card">
              <Icon name={item.icon} size={32} />
              <h3 className="t8-card__title">{itemLabel(item)}</h3>
              {item.description && <p className="t8-card__text">{item.description}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
