import React from 'react'
import { Drift } from '../motion/Parallax'
import Odometer from '../motion/Odometer'
import { Icon, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type Statistics = BlockOf<'statistics'>

/**
 * Figures as tall pill cards, each with an icon circle and a number that rolls
 * into place digit by digit. Alternate pills drift at different speeds.
 */
export default function ImpactLedger(block: Statistics) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <section className="t2-section t2-screen">
      <div className="t2-wrap">
        <SectionTitle tagline="In numbers" heading={block.sectionHeading} description={block.sectionDescription} />

        <ol className={`t2-pills t2-cols--${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <Drift y={i % 2 ? 90 : 30} className="t2-pill">
                <span className="t2-circle t2-circle--lg">
                  <Icon name={stat.icon} size={34} />
                </span>
                <p className="t2-pill__value">
                  {stat.prefix}
                  {typeof stat.numericValue === 'number' && (
                    <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                  )}
                  {stat.suffix}
                </p>
                <h3 className="t2-pill__label">{stat.label?.trim()}</h3>
                {stat.description && <p className="t2-pill__note">{stat.description}</p>}
              </Drift>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
