import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import type { GalleryImage } from './Gallery'
import HeroVisual from './HeroVisual'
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

/** Bare-label highlights as small white cards, the icon in a yellow circle. */
export function HighlightStrip({ items }: { items: Highlight[] }) {
  return (
    <div className="t4-wrap t4-strip">
      <ul data-t4-reveal="stagger" className={`t4-strip__list t4-strip__list--n${Math.min(items.length, 4)}`}>
        {items.map((item, i) => (
          <li key={item.id || i} className="t4-strip__item">
            <span className="t4-strip__dot">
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
 * Split hero: eyebrow, serif display title, subtitle and buttons on the left;
 * the CMS images as soft-cornered cards on a sage shape on the right. The
 * band fades to sage at its foot, where any highlights sit as cards.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t4-hero" aria-label="Introduction">
      <div className={`t4-wrap t4-hero__grid ${images.length ? '' : 't4-hero__grid--solo'}`}>
        <div className="t4-hero__copy">
          {eyebrow?.enabled !== false && eyebrow?.text && <Label>{eyebrow.text}</Label>}
          <RichText data={block.showcaseTitle} demoteHeadings={false} className="t4-rich--display" />
          <RichText data={block.showcaseSubtitle} className="t4-rich--lead" />
          <Buttons buttons={block.showcaseButtons} />
        </div>
        {images.length > 0 && <HeroVisual images={images} />}
      </div>
      {highlights.length > 0 && <HighlightStrip items={highlights} />}
    </section>
  )
}
