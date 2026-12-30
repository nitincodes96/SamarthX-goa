import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import type { GalleryImage } from './Gallery'
import HeroBoards from './HeroBoards'
import { Campus, Garden } from '../Decor'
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

/** Navy bar of short highlights. */
export function HighlightStrip({ items }: { items: Highlight[] }) {
  return (
    <div className="t4-navy t4-strip">
      <div className="t4-wrap t4-strip__row">
        <ul className="t4-strip__list">
          {items.map((item, i) => (
            <li key={item.id || i} className="t4-strip__item">
              <Icon name={item.icon} size={22} />
              {highlightLabel(item)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** A college lawn: copy above the drawn campus, the CMS images on display boards beside it. */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title).slice(0, 4)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t4-hero" aria-label="Introduction">
      <div className="t4-hero__stage">
        <div className={`t4-wrap t4-hero__grid ${images.length > 0 ? 't4-hero__grid--boards' : ''}`}>
          <div className="t4-hero__copy">
            {eyebrow?.enabled !== false && eyebrow?.text && <Label>{eyebrow.text}</Label>}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t4-rich--display" />
            <RichText data={block.showcaseSubtitle} className="t4-rich--lead" />
            <Buttons buttons={block.showcaseButtons} />
          </div>
          {images.length > 0 && (
            <div className="t4-lawn">
              <Garden />
              <HeroBoards images={images} />
            </div>
          )}
          <Campus />
        </div>
      </div>
      {highlights.length > 0 && <HighlightStrip items={highlights} />}
    </section>
  )
}
