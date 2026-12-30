import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import HeroStage, { type StageImage } from './HeroStage'
import { Buttons, RichText } from '../ui'
import { Badges } from './StatsBand'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

/** Template 09 renders the split-showcase hero; other hero layouts keep the standard block. */
export const supportsHomeHero = (block: Hero) => block.layout === 'splitShowcase'

/** The hero's CMS images, in order. Videos and animations are left out. */
export function heroImages(block: Hero, altBase: string): StageImage[] {
  const slides = block.showcaseVisualSlides || []
  return slides.flatMap((slide, i) => {
    if (slide.mediaType !== 'image') return []
    const media = getMedia(slide.image, `${altBase} — image ${i + 1} of ${slides.length}`)
    return media ? [{ ...media, key: slide.id || String(i) }] : []
  })
}

/** Long headlines step down a size so the hero still fits its screen. */
const titleSize = (length: number) => (length <= 44 ? 'xl' : length <= 80 ? 'lg' : 'md')

/** Headline, text and buttons on the brand colour; the CMS images on the pale block beside it. */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t9-hero" aria-label="Introduction">
      <div className={`t9-hero__row ${images.length ? '' : 't9-hero__row--plain'}`}>
        <div className="t9-hero__copy t9-ink">
          <Reveal immediate className={`t9-hero__head t9-hero__head--${titleSize(title.length)}`}>
            {eyebrow?.enabled !== false && eyebrow?.text && <p className="t9-hero__eyebrow">{eyebrow.text}</p>}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t9-rich--hero" />
          </Reveal>
          <Reveal immediate delay={140} className="t9-hero__text">
            <RichText data={block.showcaseSubtitle} className="t9-lead" />
            <Buttons buttons={block.showcaseButtons} />
          </Reveal>
          <span className="t9-hero__edge" aria-hidden="true" />
        </div>
        {images.length > 0 && (
          <div className="t9-hero__visual">
            <Drift y={48}>
              <HeroStage images={images} />
            </Drift>
          </div>
        )}
      </div>
      {highlights.length > 0 && (
        <div className="t9-wrap">
          <Badges items={highlights} />
        </div>
      )}
    </section>
  )
}
