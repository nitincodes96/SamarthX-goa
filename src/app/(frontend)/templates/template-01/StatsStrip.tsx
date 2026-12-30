import React from 'react'
import Icon from './icons'
import Reveal from './Reveal'
import { cellColumns } from './shared'

/** A ruled row of features; items with a description show it under the label. */
export default function StatsStrip({ items, columns, backgroundColor }: any) {
  if (!items?.length) return null
  const detailed = items.some((item: any) => item.description)
  const count = columns && columns !== 'auto' ? Number(columns) : Math.min(6, items.length)

  return (
    <section
      className={`ed-strip ${detailed ? 'ed-strip--detailed' : ''}`}
      style={{ backgroundColor: backgroundColor || undefined }}
    >
      <Reveal className="ed-container">
        <ul className="ed-cells" style={cellColumns(count, items.length)}>
          {items.map((item: any, i: number) => (
            <li key={item.id || i} className="ed-cell">
              <Icon name={item.icon} size={detailed ? 32 : 26} />
              <div>
                {item.value?.trim() && <p className="ed-cell__value">{item.value}</p>}
                <h2 className="ed-cell__title">{item.label}</h2>
                {item.description && <p className="ed-cell__text">{item.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
