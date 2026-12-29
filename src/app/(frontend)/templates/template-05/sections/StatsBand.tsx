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

/** Bare labels on their own: a row of chips. (After the hero they sit under its frame instead.) */
function Highlights({ items }: { items: StatsItem[] }) {
  return (
    <section className="t5-band">
      <div className="t5-wrap">
        <Reveal as="ul" stagger className="t5-chips">
          {items.map((item, i) => (
            <li key={item.id || i} className="t5-chip">
              <Icon name={item.icon} size={20} />
              <span>{itemLabel(item)}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/** Principles as colour-blocked feature cards. */
function Principles({ items }: { items: StatsItem[] }) {
  return (
    <section className="t5-section">
      <div className="t5-wrap">
        <Reveal as="ul" stagger className={`t5-services t5-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i} className="t5-service">
              <span className="t5-ico">
                <Icon name={item.icon} size={24} />
              </span>
              <h3 className="t5-service__name">{itemLabel(item)}</h3>
              {item.description && <p className="t5-service__text">{item.description}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function StatsBand(block: StatsBar) {
  const items = statsItems(block)
  if (!items.length) return null
  return isHighlights(block) ? <Highlights items={items} /> : <Principles items={items} />
}
