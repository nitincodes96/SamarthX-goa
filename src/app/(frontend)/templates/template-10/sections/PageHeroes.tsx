import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ratioOf, type MediaInfo } from '../../shared/media'
import { Rings } from '../Decor'
import Aura from '../motion/Aura'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import CircularArt from './CircularArt'
import type { StageImage } from './HeroStage'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t10-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Two photos in capsules standing on the banner's lower edge, one taller than the other. */
function Pair({ photos, side }: { photos: MediaInfo[]; side: 'left' | 'right' }) {
  return (
    <Drift y={36} className={`t10-pair t10-pair--${side}`}>
      {photos.map((photo, i) => (
        <Reveal key={photo.url} immediate delay={150 + i * 120}>
          <div className="t10-capsule-photo t10-bloom">
            <Image src={photo.url} alt="" fill sizes="160px" className="t10-cover" />
          </div>
        </Reveal>
      ))}
    </Drift>
  )
}

/** Inner-page banner: breadcrumb and title in the middle, photos in capsules on both sides. */
export function PageHero({ title, photos = [] }: { title: string; photos?: MediaInfo[] }) {
  const half = Math.floor(Math.min(photos.length, 4) / 2)
  return (
    <header className="t10-banner">
      <Aura />
      <div className="t10-wrap t10-banner__row">
        {half > 0 && <Pair photos={photos.slice(0, half)} side="left" />}
        <Reveal immediate className="t10-banner__copy">
          <Crumbs title={title} />
          <h1 className="t10-h t10-h--page">{title}</h1>
        </Reveal>
        {half > 0 && <Pair photos={photos.slice(half, half * 2)} side="right" />}
      </div>
    </header>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons on the left; on the right a CMS image (from the site's
 * hero) with the row's data chips under it.
 */
export function AboutHero({ row, title, image }: {
  row: BlockOf<'flexibleRow'>
  title: string
  image: StageImage | null
}) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const chips = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const [lead, ...side] = blocks.filter((b) => b.blockType !== 'flexDashboardMock')

  return (
    <section className="t10-about">
      <Aura />
      <div className={`t10-wrap t10-about__grid ${image || chips.length ? '' : 't10-about__grid--solo'}`}>
        <Reveal immediate className="t10-about__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t10-rich--page" />
          ) : (
            <h1 className="t10-h t10-h--page">{title}</h1>
          )}
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
          ))}
        </Reveal>

        {(image || chips.length > 0) && (
          <Drift y={48} className="t10-about__visual">
            {image && <Rings immediate />}
            <Reveal immediate delay={120}>
              {image && (
                <div className="t10-about__image t10-bloom" style={{ aspectRatio: ratioOf(image) }}>
                  <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="t10-contain" />
                </div>
              )}
              {chips.length > 0 && (
                <div className="t10-about__chips">
                  {chips.map((b, i) => (
                    <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
                  ))}
                </div>
              )}
            </Reveal>
          </Drift>
        )}
      </div>
    </section>
  )
}

/** Documents page: the title beside a drawn circular on the same pale petal as the home hero. */
export function ArchiveHero({ title }: { title: string }) {
  return (
    <header className="t10-hero t10-dochero">
      <span className="t10-hero__petal" aria-hidden="true" />
      <div className="t10-wrap t10-archive__row">
        <Reveal immediate className="t10-archive__copy">
          <Crumbs title={title} />
          <h1 className="t10-h t10-h--page">{title}</h1>
        </Reveal>
        <CircularArt />
      </div>
    </header>
  )
}
