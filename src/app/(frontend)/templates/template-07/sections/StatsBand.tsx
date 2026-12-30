import React from 'react'
import Climb from '../motion/Climb'
import { Icon } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
export type StatsItem = NonNullable<StatsBar['items']>[number]

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

const itemLabel = (item: StatsItem) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare labels as one divided row; items with descriptions as outlined cards. */
export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null

  if (isHighlights(block)) {
    return (
      <section className="t7-wrap">
        <ul className="t7-row">
          {items.map((item, i) => (
            <li key={item.id || i}>
              <Icon name={item.icon} size={22} />
              <span>{itemLabel(item)}</span>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  return (
    <section className="t7-section">
      <div className="t7-wrap">
        <Climb className={`t7-cards t7-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i}>
              <div className="t7-card">
                <Icon name={item.icon} size={36} />
                <h3 className="t7-card__title">{itemLabel(item)}</h3>
                {item.description && <p className="t7-card__text">{item.description}</p>}
              </div>
            </li>
          ))}
        </Climb>
      </div>
    </section>
  )
}
