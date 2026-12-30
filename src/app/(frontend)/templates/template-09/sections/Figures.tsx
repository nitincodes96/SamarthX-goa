import React from 'react'
import Odometer from '../motion/Odometer'
import Reveal from '../motion/Reveal'
import type { MediaInfo } from '../../shared/media'
import { Icon, SectionTitle } from '../ui'
import PhotoBand from './PhotoBand'
import type { BlockOf } from '../types'

/** Figures over a photo in the brand colour. */
export default function Figures({ photo, ...block }: BlockOf<'statistics'> & { photo?: MediaInfo | null }) {
  const stats = (block.stats || []).filter((s) => s.label || s.numericValue != null)
  if (!stats.length) return null

  return (
    <PhotoBand photo={photo} className="t9-section">
      <div className="t9-wrap">
        <SectionTitle heading={block.sectionHeading} description={block.sectionDescription} />
        <Reveal as="ul" stagger className={`t9-figures t9-cols--${Math.min(stats.length, 4)}`}>
          {stats.map((stat, i) => (
            <li key={stat.id || i}>
              <p className="t9-figure__value">
                {stat.prefix}
                {typeof stat.numericValue === 'number' && (
                  <Odometer value={stat.numericValue} enabled={block.enableCountUp !== false} />
                )}
                {stat.suffix && <span className="t9-figure__suffix">{stat.suffix}</span>}
              </p>
              <h3 className="t9-figure__label">
                <Icon name={stat.icon} size={20} />
                {stat.label?.trim()}
              </h3>
              {stat.description && <p className="t9-card__text">{stat.description}</p>}
            </li>
          ))}
        </Reveal>
      </div>
    </PhotoBand>
  )
}
