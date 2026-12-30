import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { formatDate, ratioOf, type MediaInfo } from '../../shared/media'
import { latestFirst } from '../../shared/archive-utils'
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

/** Inner-page banner: breadcrumb and title over a photo, with an accent card of facts on its lower edge. */
export function PageHero({ title, photo, children }: {
  title: string
  photo?: MediaInfo | null
  children?: React.ReactNode
}) {
  return (
    <PhotoBand as="header" photo={photo} className="t9-banner">
      <div className="t9-wrap t9-banner__grid">
        <Reveal immediate className="t9-banner__copy">
          <Crumbs title={title} />
          <h1 className="t9-h t9-h--page">{title}</h1>
        </Reveal>
        {children && (
          <Reveal immediate delay={160} y={60} className="t9-banner__facts">
            {children}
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

/** Documents page: the banner with figures drawn from the documents themselves. */
export function ArchiveHero({ title, documents, photo }: {
  title: string
  documents: CmsDocument[]
  photo?: MediaInfo | null
}) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title} photo={photo}>
      <dl className="t9-facts t9-cut">
        <div>
          <dt>Documents</dt>
          <dd>{documents.length}</dd>
        </div>
        {latest && (
          <div>
            <dt>Last updated</dt>
            <dd>
              <time dateTime={latest}>{formatDate(latest)}</time>
            </dd>
          </div>
        )}
      </dl>
    </PageHero>
  )
}
