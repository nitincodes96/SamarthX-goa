import React from 'react'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { latestFirst } from '../../shared/archive-utils'
import { formatDate } from '../../shared/media'
import { renderFlexBlock } from '../flex/FlexBlocks'
import Gallery, { type GalleryImage } from './Gallery'
import { Landscape } from '../Decor'
import { Icon, RichText } from '../ui'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t4-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <Icon name="ChevronRight" size={14} />
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner on the cream band: breadcrumb and serif title, optional facts on the right, the drawn countryside along its foot. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="t4-banner">
      <div className="t4-wrap t4-banner__grid">
        <div data-t4-reveal>
          <Crumbs title={title} />
          <h1 className="t4-h t4-h--display">{title}</h1>
        </div>
        {children && (
          <div data-t4-reveal className="t4-banner__aside">
            {children}
          </div>
        )}
      </div>
      <Landscape />
    </header>
  )
}

/**
 * A page whose first row opens with an h1: the row's heading and side blocks
 * as the banner, then the site's hero image full width, with the
 * row's data cards beside it.
 */
export function AboutHero({ row, title, image }: { row: BlockOf<'flexibleRow'>; title: string; image: GalleryImage | null }) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const cards = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const copy = blocks.filter((b) => b.blockType !== 'flexDashboardMock')
  const [lead, ...side] = copy

  return (
    <header className="t4-banner t4-banner--about">
      <div className="t4-wrap">
        <div className="t4-banner__grid">
          <div data-t4-reveal>
            <Crumbs title={title} />
            {lead?.blockType === 'flexRichText' ? (
              <RichText data={lead.content} demoteHeadings={false} className="t4-rich--display" />
            ) : (
              <h1 className="t4-h t4-h--display">{title}</h1>
            )}
          </div>
          {side.length > 0 && (
            <div data-t4-reveal className="t4-banner__aside">
              {side.map((b, i) => (
                <div key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</div>
              ))}
            </div>
          )}
        </div>

        {(image || cards.length > 0) && (
          <div className={`t4-banner__visual ${image && cards.length ? '' : 't4-banner__visual--solo'}`}>
            {image && (
              <div data-t4-reveal className="t4-banner__media">
                <Gallery images={[image]} variant="hero" priority sizes="(min-width: 1024px) 64vw, 92vw" />
              </div>
            )}
            {cards.length > 0 && (
              <div className="t4-banner__cards">
                {cards.map((b, i) => (
                  <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <Landscape />
    </header>
  )
}

export function ArchiveHero({ title, documents }: { title: string; documents: CmsDocument[] }) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title}>
      <dl className="t4-facts">
        <div>
          <dt>Documents</dt>
          <dd>{documents.length}</dd>
        </div>
        {latest && (
          <div>
            <dt>Last updated</dt>
            <dd>
              <time dateTime={latest}>{formatDate(latest, 'long')}</time>
            </dd>
          </div>
        )}
      </dl>
    </PageHero>
  )
}
