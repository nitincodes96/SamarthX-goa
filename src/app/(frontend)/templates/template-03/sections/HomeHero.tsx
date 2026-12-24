import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import type { GalleryImage } from './Gallery'
import HeroStage from './HeroStage'
import { HeroBackdrop } from './HeroDecor'
import { Buttons, Icon, Label, RichText } from '../ui'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
export type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

export const supportsHomeHero = (block: Hero) => block.layout === 'splitShowcase'

export function heroImages(block: Hero, altBase: string): GalleryImage[] {
  const slides = block.showcaseVisualSlides || []
  return slides.flatMap((slide, i) => {
    if (slide.mediaType !== 'image') return []
    const media = getMedia(slide.image, `${altBase} — image ${i + 1} of ${slides.length}`)
    return media ? [{ ...media, key: slide.id || String(i) }] : []
  })
}

export const highlightLabel = (item: Highlight) => [item.value, item.label].filter((v) => v?.trim()).join(' ')

/** Bare-label highlights as a light band of their own, ruled above and below and divided by hairlines. */
export function HighlightStrip({ items }: { items: Highlight[] }) {
  return (
    <div className="t3-wrap t3-strip">
      <ul data-t3-reveal="stagger" className={`t3-strip__list t3-strip__list--n${Math.min(items.length, 4)}`}>
        {items.map((item, i) => (
          <li key={item.id || i} className="t3-strip__item">
            <span className="t3-strip__icon">
              <Icon name={item.icon} size={22} />
            </span>
            {highlightLabel(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Centred hero on the white canvas: eyebrow, display title, subtitle and
 * buttons, then the CMS images rising out of a brand panel as the page
 * scrolls. Highlights that follow the hero close it as a navy strip.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t3-hero" aria-label="Introduction">
      <HeroBackdrop />
      <div className="t3-wrap t3-hero__copy">
        {eyebrow?.enabled !== false && eyebrow?.text && <Label>{eyebrow.text}</Label>}
        <RichText data={block.showcaseTitle} demoteHeadings={false} className="t3-rich--display" />
        <RichText data={block.showcaseSubtitle} className="t3-rich--lead" />
        <Buttons buttons={block.showcaseButtons} />
      </div>
      {images.length > 0 && <HeroStage images={images} />}
      {highlights.length > 0 && <HighlightStrip items={highlights} />}
    </section>
  )
}
