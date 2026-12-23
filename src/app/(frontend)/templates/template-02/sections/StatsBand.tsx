import React from 'react'
import Reveal from '../motion/Reveal'
import { Icon, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type StatsBar = BlockOf<'statsBar'>
export type StatsItem = NonNullable<StatsBar['items']>[number]

export const statsItems = (block: StatsBar) => (block.items || []).filter((item) => item.label || item.value)

/** Items with descriptions read as principles; bare labels are highlights. */
export const isHighlights = (block: StatsBar) => !statsItems(block).some((item) => item.description?.trim())

const itemLabel = (item: StatsItem) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare labels on their own: a row of chips. (After the hero they join its orbit instead.) */
function Highlights({ items }: { items: StatsItem[] }) {
  return (
    <section className="t2-band">
      <div className="t2-wrap">
        <Reveal as="ul" stagger className="t2-chips">
          {items.map((item, i) => (
            <li key={item.id || i} className="t2-chip">
              <Icon name={item.icon} size={22} />
              <span>{itemLabel(item)}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/** Principles as service cards: tinted, bordered, with alternating icon circles. */
function Principles({ items }: { items: StatsItem[] }) {
  return (
    <section className="t2-section t2-screen">
      <div className="t2-wrap">
        <SectionTitle tagline="What guides us" />
        <Reveal as="ul" stagger className={`t2-services t2-cols--${Math.min(items.length, 4)}`}>
          {items.map((item, i) => (
            <li key={item.id || i} className="t2-service">
              <span className="t2-circle">
                <Icon name={item.icon} size={28} />
              </span>
              <h3 className="t2-service__name">{itemLabel(item)}</h3>
              {item.description && <p className="t2-service__text">{item.description}</p>}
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
