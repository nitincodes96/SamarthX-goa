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

/** Bare labels in one row, each beside an accent square. */
export function Badges({ items }: { items: StatsItem[] }) {
  return (
    <ul className="t9-badges">
      {items.map((item, i) => (
        <li key={item.id || i}>
          <span className="t9-sq">
            <Icon name={item.icon} size={20} />
          </span>
          <span>{itemLabel(item)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Bare labels as a row; items with descriptions as cards with the icon in their stepped corner. */
export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null

  if (isHighlights(block)) {
    return (
      <section className="t9-wrap t9-badges-row">
        <Badges items={items} />
      </section>
    )
  }

  return (
    <section className="t9-section">
      <div className="t9-wrap">
        <Reveal as="ul" stagger className={`t9-cards t9-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i} className="t9-card t9-cut">
              <span className="t9-sq">
                <Icon name={item.icon} size={20} />
              </span>
              <h3 className="t9-card__title">{itemLabel(item)}</h3>
              {item.description && <p className="t9-card__text">{item.description}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
