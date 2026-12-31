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

/** Template 10 renders the split-showcase hero; other hero layouts keep the standard block. */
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

/** Headline, text and buttons, with the CMS images beside them over one large petal of brand colour. */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t10-hero" aria-label="Introduction">
      <span className="t10-hero__petal" aria-hidden="true" />
      <div className={`t10-hero__row ${images.length ? '' : 't10-hero__row--plain'}`}>
        <div className="t10-hero__copy">
          <Reveal immediate className={`t10-hero__head t10-hero__head--${titleSize(title.length)}`}>
            {eyebrow?.enabled !== false && eyebrow?.text && (
              <p className="t10-hero__eyebrow">{eyebrow.text}</p>
            )}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t10-rich--hero" />
          </Reveal>
          <Reveal immediate delay={140} className="t10-hero__text">
            <RichText data={block.showcaseSubtitle} className="t10-lead" />
            <Buttons buttons={block.showcaseButtons} />
          </Reveal>
        </div>
        {images.length > 0 && (
          <Drift y={44} className="t10-hero__visual">
            <Reveal immediate delay={200} y={44}>
              <HeroStage images={images} />
            </Reveal>
          </Drift>
        )}
      </div>
      {highlights.length > 0 && (
        <div className="t10-wrap">
          <Badges items={highlights} />
        </div>
      )}
    </section>
  )
}
