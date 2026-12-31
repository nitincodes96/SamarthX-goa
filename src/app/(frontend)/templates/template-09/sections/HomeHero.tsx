import React from 'react'
import Image from 'next/image'
import { getMedia, type MediaInfo } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import { PixelEdge } from '../Decor'
import { Drift, ParallaxMedia } from '../motion/Parallax'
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

/** Headline, text and buttons beside the CMS images, over a site photo that breaks up into the brand colour. */
export default function HomeHero({
  highlights = [],
  photo,
  ...block
}: Hero & { highlights?: Highlight[]; photo?: MediaInfo | null }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t9-hero" aria-label="Introduction">
      <div className="t9-hero__band t9-ink">
        {photo && (
          <div className="t9-hero__photo" aria-hidden="true">
            <ParallaxMedia amount={10}>
              <Image
                src={photo.url}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="t9-cover"
              />
            </ParallaxMedia>
            <PixelEdge />
          </div>
        )}
        <div className={`t9-hero__row ${images.length ? '' : 't9-hero__row--plain'}`}>
          <div className="t9-hero__copy">
            <Reveal immediate className={`t9-hero__head t9-hero__head--${titleSize(title.length)}`}>
              {eyebrow?.enabled !== false && eyebrow?.text && (
                <p className="t9-hero__eyebrow">{eyebrow.text}</p>
              )}
              <RichText data={block.showcaseTitle} demoteHeadings={false} className="t9-rich--hero" />
            </Reveal>
            <Reveal immediate delay={140} className="t9-hero__text">
              <RichText data={block.showcaseSubtitle} className="t9-lead" />
              <Buttons buttons={block.showcaseButtons} />
            </Reveal>
          </div>
          {images.length > 0 && (
            <Drift y={56} className="t9-hero__visual">
              <Reveal immediate delay={220} y={48}>
                <HeroStage images={images} />
              </Reveal>
            </Drift>
          )}
        </div>
      </div>
      {highlights.length > 0 && (
        <div className="t9-hero__foot">
          <div className="t9-wrap">
            <Badges items={highlights} />
          </div>
        </div>
      )}
    </section>
  )
}
