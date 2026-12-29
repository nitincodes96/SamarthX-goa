import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import { Pendant } from '../Decor'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import HeroDeck, { type StageImage } from './HeroDeck'
import { Buttons, Icon, RichText } from '../ui'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

/** Template 06 renders the split-showcase hero; other hero layouts keep the standard block. */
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
 * The headline, text and buttons on the left; beside them the CMS images as cards
 * in the light of a hanging lamp. The highlights bar that follows the hero closes the screen.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className={`t6-hero ${images.length ? '' : 't6-hero--plain'}`} aria-label="Introduction">
      {images.length > 0 && (
        <Pendant className="t6-hero__lamp" cord={104} beam={[-60, 1060]} height={900} />
      )}
      <div className="t6-wrap t6-hero__row">
        <Drift range="exit" y={-40} className="t6-hero__copy">
          <Reveal immediate className={`t6-hero__head t6-hero__head--${titleSize(title.length)}`}>
            {eyebrow?.enabled !== false && eyebrow?.text && <p className="t6-hero__eyebrow">{eyebrow.text}</p>}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t6-rich--hero" />
          </Reveal>
          <Reveal immediate delay={120} className="t6-hero__text">
            <RichText data={block.showcaseSubtitle} className="t6-lead" />
            <Buttons buttons={block.showcaseButtons} />
          </Reveal>
        </Drift>
        {images.length > 0 && <HeroDeck images={images} />}
      </div>

      {highlights.length > 0 && (
        <div className="t6-hero__strip">
          <ul className="t6-wrap t6-row">
            {highlights.map((item, i) => (
              <li key={item.id || i}>
                <Icon name={item.icon} size={22} />
                <span>{[item.value, item.label].filter((v) => v?.trim()).join(' ')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
