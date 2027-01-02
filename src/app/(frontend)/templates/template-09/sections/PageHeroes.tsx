import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ratioOf, type MediaInfo } from '../../shared/media'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import type { StageImage } from './HeroStage'
import PhotoBand from './PhotoBand'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t9-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb and title over a photo, or beside the given art. */
export function PageHero({ title, photo, art }: {
  title: string
  photo?: MediaInfo | null
  art?: React.ReactNode
}) {
  return (
    <PhotoBand as="header" photo={photo} className="t9-banner">
      <div className={`t9-wrap ${art ? 't9-banner__grid' : ''}`}>
        <Reveal immediate className="t9-banner__copy">
          <Crumbs title={title} />
          <h1 className="t9-h t9-h--page">{title}</h1>
        </Reveal>
        {art && (
          <Reveal immediate className="t9-banner__art">
            {art}
          </Reveal>
        )}
      </div>
    </PhotoBand>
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
    <section className="t9-about">
      <div className={`t9-wrap t9-about__grid ${image || chips.length ? '' : 't9-about__grid--solo'}`}>
        <Reveal immediate className="t9-about__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t9-rich--page" />
          ) : (
            <h1 className="t9-h t9-h--page">{title}</h1>
          )}
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
          ))}
        </Reveal>

        {(image || chips.length > 0) && (
          <Drift y={48} className="t9-about__visual">
            <Reveal immediate delay={120}>
              {image && (
                <div className="t9-about__image t9-wipe" style={{ aspectRatio: ratioOf(image) }}>
                  <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="t9-contain" />
                </div>
              )}
              {chips.length > 0 && (
                <div className="t9-about__chips">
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
