import React from 'react'
import ScrollVar from '../motion/ScrollVar'
import { Icon } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
export type StatsItem = NonNullable<StatsBar['items']>[number]

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

const itemLabel = (item: StatsItem) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare labels in one capsule of brand colour. */
export function Badges({ items }: { items: StatsItem[] }) {
  return (
    <ul className="t10-badges">
      {items.map((item, i) => (
        <li key={item.id || i}>
          <Icon name={item.icon} size={20} />
          <span>{itemLabel(item)}</span>
        </li>
      ))}
    </ul>
  )
}

/** Bare labels in one capsule; items with descriptions as the petals of one large flower. */
export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null

  if (isHighlights(block)) {
    return (
      <section className="t10-wrap">
        <Badges items={items} />
      </section>
    )
  }

  return (
    <section className="t10-section">
      <div className="t10-wrap">
        <ScrollVar as="ul" className="t10-petals" start="top 95%" end="center 60%">
          {items.map((item, i) => (
            <li key={item.id || i}>
              <span className="t10-petals__icon">
                <Icon name={item.icon} size={30} />
              </span>
              <div>
                <h3>{itemLabel(item)}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </li>
          ))}
        </ScrollVar>
      </div>
    </section>
  )
}
