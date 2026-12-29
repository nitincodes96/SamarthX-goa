import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import { HeroNetwork } from '../Decor'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import HeroFrame, { type StageImage } from './HeroCards'
import { Buttons, Icon, RichText, Tagline } from '../ui'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

/** Template 05 renders the split-showcase hero; other hero layouts keep the standard block. */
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

/**
 * Centred badge, headline, subtitle and buttons over the network art, then the
 * CMS images in a product frame. The highlights bar that follows the hero
 * becomes a row of chips under the frame.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t5-hero" aria-label="Introduction">
      <HeroNetwork />
      <div className="t5-wrap t5-hero__inner">
        <Drift range="exit" y={90} fade className="t5-hero__lead">
          <Reveal immediate stagger delay={100} className="t5-hero__content">
            {eyebrow?.enabled !== false && eyebrow?.text && <Tagline dot>{eyebrow.text}</Tagline>}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t5-rich--hero" />
            <RichText data={block.showcaseSubtitle} className="t5-rich--lead" />
            <Buttons buttons={block.showcaseButtons} className="t5-hero__buttons" />
          </Reveal>
        </Drift>

        {images.length > 0 && <HeroFrame images={images} />}

        {highlights.length > 0 && (
          <Reveal as="ul" stagger delay={200} className="t5-hero__chips">
            {highlights.map((item, i) => (
              <li key={item.id || i} className="t5-chip">
                <Icon name={item.icon} size={20} />
                <span>{[item.value, item.label].filter((v) => v?.trim()).join(' ')}</span>
              </li>
            ))}
          </Reveal>
        )}
      </div>
    </section>
  )
}
