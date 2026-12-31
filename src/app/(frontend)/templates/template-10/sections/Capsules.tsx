import React from 'react'
import ScrollVar from '../motion/ScrollVar'
import { Icon } from '../ui'

export interface Capsule {
  key: string
  icon?: string | null
  value: React.ReactNode
  /** Words instead of a number, set smaller. */
  long?: boolean
  label?: string | null
  note?: string | null
}

/** Figures in tall tinted capsules that rise into line, one after another, with the scroll. */
export default function Capsules({ items }: { items: Capsule[] }) {
  return (
    <ScrollVar as="ul" className={`t10-capsules t10-cols--${Math.min(items.length, 4)}`} start="top 100%" end="top 45%">
      {items.map((item, i) => (
        <li key={item.key} style={{ '--i': i % 4 } as React.CSSProperties}>
          {item.icon && (
            <span className="t10-dot t10-dot--lg">
              <Icon name={item.icon} size={22} />
            </span>
          )}
          <p className={`t10-capsule__value ${item.long ? 't10-capsule__value--long' : ''}`}>{item.value}</p>
          {item.label && <h3 className="t10-capsule__label">{item.label}</h3>}
          {item.note && <p className="t10-capsule__note">{item.note}</p>}
        </li>
      ))}
    </ScrollVar>
  )
}
