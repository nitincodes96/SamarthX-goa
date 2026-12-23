import React from 'react'
import { getMedia } from '../../shared/media'
import { richTextToPlain } from '../../shared/RichText'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import HeroCards, { type StageImage } from './HeroCards'
import { Buttons, Icon, RichText, Tagline } from '../ui'
import type { BlockOf } from '../types'

type Hero = BlockOf<'hero'>
type Highlight = NonNullable<BlockOf<'statsBar'>['items']>[number]

/** Template 02 renders the split-showcase hero; other hero layouts keep the standard block. */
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
 * Where a chip sits on the orbit ring: alternating left and right, walking
 * down the arc. Returned as percentages of the (square) ring.
 */
function orbitPoint(i: number, count: number) {
  const perSide = Math.ceil(count / 2)
  const step = perSide > 1 ? 40 / (perSide - 1) : 0
  const angle = ((42 + Math.floor(i / 2) * step) * Math.PI) / 180
  const side = i % 2 ? 1 : -1
  return { left: `${50 + side * 50 * Math.sin(angle)}%`, top: `${50 - 50 * Math.cos(angle)}%` }
}

/**
 * The eyebrow, headline, subtitle and buttons centred in the first screen,
 * then the CMS images as large tilted cards just below the fold. A large ring
 * circles the stage with the highlights (the bare-label bar that follows the
 * hero) pinned to its arc.
 */
export default function HomeHero({ highlights = [], ...block }: Hero & { highlights?: Highlight[] }) {
  const title = richTextToPlain(block.showcaseTitle) || 'SamarthX'
  const images = heroImages(block, title)
  const eyebrow = block.showcaseEyebrow

  return (
    <section className="t2-hero t2-screen" aria-label="Introduction">
      <div className="t2-hero__orbit" aria-hidden={highlights.length ? undefined : true}>
        {highlights.length > 0 && (
          <ul className="t2-orbit-chips">
            {highlights.map((item, i) => (
              <li key={item.id || i} style={orbitPoint(i, highlights.length)}>
                <Drift y={i % 2 ? 70 : 40}>
                  <Reveal immediate delay={500 + i * 90} className="t2-chip">
                    <Icon name={item.icon} size={22} />
                    <span>{[item.value, item.label].filter((v) => v?.trim()).join(' ')}</span>
                  </Reveal>
                </Drift>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="t2-wrap t2-hero__inner">
        <Drift range="exit" y={120} fade className="t2-hero__lead">
          <Reveal immediate stagger delay={100} className="t2-hero__content">
            {eyebrow?.enabled !== false && eyebrow?.text && <Tagline dot={false}>{eyebrow.text}</Tagline>}
            <RichText data={block.showcaseTitle} demoteHeadings={false} className="t2-rich--hero" />
            <RichText data={block.showcaseSubtitle} className="t2-rich--lead" />
            <Buttons buttons={block.showcaseButtons} />
          </Reveal>
        </Drift>
        {images.length > 0 && <HeroCards images={images} />}
      </div>
    </section>
  )
}
