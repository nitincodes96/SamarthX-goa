import React from 'react'
import Icon from './icons'
import RichText from './RichText'
import Reveal from './Reveal'
import CountUp from './CountUp'
import { cellColumns, isDarkColor } from './shared'

export const supportsImpact = (block: any) => block.layout === 'impact'

export default function Impact(block: any) {
  if (!block.stats?.length) return null
  const light = Boolean(block.cardBgColor) && !isDarkColor(block.cardBgColor)

  return (
    <section className="ed-impact" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container">
        <Reveal className="ed-head">
          <RichText data={block.sectionHeading} />
          <RichText data={block.sectionDescription} className="ed-rich--lead" />
        </Reveal>
        <Reveal>
          <ul
            className={`ed-cells ed-board ${light ? 'ed-board--light' : ''}`}
            style={{
              ...cellColumns(Math.min(4, block.stats.length), block.stats.length),
              backgroundColor: block.cardBgColor || undefined,
            }}
          >
            {block.stats.map((stat: any, i: number) => (
              <li key={stat.id || i} className="ed-cell ed-stat">
                <Icon name={stat.icon} size={28} />
                <p className="ed-stat__value">
                  {stat.prefix}
                  <CountUp value={stat.numericValue} enabled={block.enableCountUp !== false} />
                  {stat.suffix}
                </p>
                <h3 className="ed-stat__label">{stat.label}</h3>
                {stat.description && <p className="ed-stat__note">{stat.description}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
