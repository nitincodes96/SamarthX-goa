import React from 'react'
import Icon from './icons'
import Reveal from './Reveal'
import Parallax from './Parallax'
import { themeColors } from './shared'

/** Alternate cards drift up and down at different rates, so the row ripples as it scrolls. */
const DRIFT = [0.05, -0.04, 0.07, -0.02, 0.04, -0.05]

/** A row of numbered feature cards; items with a description show it under the label. */
export default function StatsStrip({ items, columns, backgroundColor }: any) {
  if (!items?.length) return null
  const detailed = items.some((item: any) => item.description)
  const count = columns && columns !== 'auto' ? Number(columns) : Math.min(6, items.length)

  return (
    <section
      className={`ed-strip ed-strip--cards ${detailed ? 'ed-strip--detailed' : ''}`}
      style={{ backgroundColor: backgroundColor || undefined }}
    >
      <ul
        className="ed-container ed-strip__grid"
        style={{ '--cols': count } as React.CSSProperties}
      >
        {items.map((item: any, i: number) => {
          const tone = themeColors[item.colorTheme || 'blue']
          return (
            <li key={item.id || i}>
              <Parallax speed={DRIFT[i % DRIFT.length]}>
                <Reveal delay={i * 110}>
                  <div className="ed-feat" style={{ '--tone': tone } as React.CSSProperties}>
                    <span className="ed-feat__index" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="ed-feat__icon">
                      <Icon name={item.icon} size={34} color={tone} />
                    </span>
                    <div className="ed-feat__body">
                      {item.value?.trim() && <p className="ed-strip__value">{item.value}</p>}
                      <h2 className="ed-feat__label">{item.label}</h2>
                      {item.description && <p className="ed-feat__text">{item.description}</p>}
                    </div>
                    <svg className="ed-feat__corner" viewBox="0 0 60 60" aria-hidden="true">
                      <path d="M60 0v60H0C33 60 60 33 60 0Z" />
                    </svg>
                  </div>
                </Reveal>
              </Parallax>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
