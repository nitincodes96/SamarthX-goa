import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import Reveal from '../motion/Reveal'
import ScrollVar from '../motion/ScrollVar'
import HeroMosaic, { type StageImage } from './HeroMosaic'
import { Buttons, Icon, RichText } from '../ui'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

/** Template 07 renders the split-showcase hero; other hero layouts keep the standard block. */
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

/**
 * Headline, text and buttons on the brand colour beside the CMS images. The
 * panel fills the screen, then draws in to a rounded card as the page scrolls.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <>
      <ScrollVar
        as="section"
        name="--t7-exit"
        start="top top"
        end="bottom top"
        className={`t7-hero t7-ink ${images.length ? '' : 't7-hero--plain'}`}
        aria-label="Introduction"
      >
        <div className="t7-wrap t7-hero__row">
          <div className="t7-hero__copy">
            <Reveal immediate className={`t7-hero__head t7-hero__head--${titleSize(title.length)}`}>
              {eyebrow?.enabled !== false && eyebrow?.text && <p className="t7-hero__eyebrow">{eyebrow.text}</p>}
              <RichText data={block.showcaseTitle} demoteHeadings={false} className="t7-rich--hero" />
            </Reveal>
            <Reveal immediate delay={120} className="t7-hero__text">
              <RichText data={block.showcaseSubtitle} className="t7-lead" />
              <Buttons buttons={block.showcaseButtons} />
            </Reveal>
          </div>
          {images.length > 0 && <HeroMosaic images={images} />}
        </div>
      </ScrollVar>

      {highlights.length > 0 && (
        <div className="t7-wrap">
          <ul className="t7-row">
            {highlights.map((item, i) => (
              <li key={item.id || i}>
                <Icon name={item.icon} size={22} />
                <span>{[item.value, item.label].filter((v) => v?.trim()).join(' ')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
