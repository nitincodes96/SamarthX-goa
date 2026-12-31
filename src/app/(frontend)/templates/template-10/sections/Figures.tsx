import React from 'react'
import Aura from '../motion/Aura'
import Odometer from '../motion/Odometer'
import { SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import Capsules from './Capsules'

/** Figures in capsules under a centred title. */
export default function Figures(block: BlockOf<'statistics'>) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <section className="t10-section t10-alt">
      <Aura className="t10-aura--quiet" />
      <div className="t10-wrap">
        <SectionTitle layout="center" heading={block.sectionHeading} description={block.sectionDescription} />
        <Capsules
          items={stats.map((stat, i) => ({
            key: stat.id || String(i),
            icon: stat.icon,
            label: stat.label?.trim(),
            note: stat.description,
            value: (
              <>
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix}
              </>
            ),
          }))}
        />
      </div>
    </section>
  )
}
