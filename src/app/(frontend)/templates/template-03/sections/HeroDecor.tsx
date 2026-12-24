import React from 'react'
import Icon from '../../shared/icons'

const TILES = [
  { icon: 'GraduationCap', place: 'tl', tone: 'accent' },
  { icon: 'BookOpen', place: 'tr', tone: 'canvas' },
  { icon: 'School', place: 'bl', tone: 'canvas' },
  { icon: 'ChartColumn', place: 'br', tone: 'info' },
] as const

/**
 * Behind the hero text: a faint grid that fades towards the edges, and four
 * small education icon tiles around the copy, slightly tilted and floating.
 */
export function HeroBackdrop() {
  return (
    <div className="t3-decor" aria-hidden="true">
      <svg className="t3-decor__grid" width="100%" height="100%">
        <defs>
          <pattern id="t3-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#t3-hero-grid)" />
      </svg>
      {TILES.map((tile) => (
        <span key={tile.place} className={`t3-decor__tile t3-decor__tile--${tile.place} t3-decor__tile--${tile.tone}`}>
          <Icon name={tile.icon} size={28} />
        </span>
      ))}
    </div>
  )
}
