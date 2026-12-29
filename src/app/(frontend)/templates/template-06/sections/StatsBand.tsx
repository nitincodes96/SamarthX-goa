import React from 'react'
import { DepthCard } from '../motion/Parallax'
import { CardArt, Icon, stepAt, tintAt } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
export type StatsItem = NonNullable<StatsBar['items']>[number]

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

const itemLabel = (item: StatsItem) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare labels as one divided row; items with descriptions as tinted cards. */
export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null

  if (isHighlights(block)) {
    return (
      <section className="t6-section t6-section--slim">
        <div className="t6-wrap">
          <ul className="t6-row">
            {items.map((item, i) => (
              <li key={item.id || i}>
                <Icon name={item.icon} size={22} />
                <span>{itemLabel(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section className="t6-section">
      <div className="t6-wrap">
        <ul className={`t6-cards t6-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i}>
              <DepthCard y={stepAt(i)} className={`t6-card ${tintAt(i)}`}>
                <h3 className="t6-card__title">{itemLabel(item)}</h3>
                {item.description && <p className="t6-card__text">{item.description}</p>}
                <CardArt icon={item.icon} />
              </DepthCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
