import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { formatDate, ratioOf } from '../../shared/media'
import { latestFirst } from '../../shared/archive-utils'
import { Tracery } from '../Decor'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import type { StageImage } from './HeroRail'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t8-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb, title and facts, with a row of windows standing on its lower edge. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="t8-banner">
      <div className="t8-wrap t8-banner__grid">
        <Reveal immediate className="t8-banner__copy">
          <Crumbs title={title} />
          <h1 className="t8-h t8-h--page">{title}</h1>
          {children}
        </Reveal>
        <Drift y={-50} className="t8-banner__windows">
          <Tracery bays={3} />
        </Drift>
      </div>
    </header>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons on the left; on the right a CMS image (from the site's
 * hero) with the row's data chips under it, or the windows when there is no image.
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
    <section className="t8-banner t8-banner--about">
      <div className="t8-wrap t8-banner__grid">
        <Reveal immediate className="t8-banner__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t8-rich--page" />
          ) : (
            <h1 className="t8-h t8-h--page">{title}</h1>
          )}
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
          ))}
        </Reveal>

        <div className="t8-banner__visual">
          {image ? (
            <Drift y={60}>
              <div className="t8-photo" style={{ aspectRatio: ratioOf(image) }}>
                <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="t8-contain" />
              </div>
            </Drift>
          ) : (
            <Tracery bays={2} />
          )}
          {chips.length > 0 && (
            <Drift y={20} className="t8-banner__chips">
              {chips.map((b, i) => (
                <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
              ))}
            </Drift>
          )}
        </div>
      </div>
    </section>
  )
}

/** Documents page: the banner with figures drawn from the documents themselves. */
export function ArchiveHero({ title, documents }: { title: string; documents: CmsDocument[] }) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title}>
      <dl className="t8-facts">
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
