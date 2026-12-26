import React from 'react'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { latestFirst } from '../../shared/archive-utils'
import { formatDate } from '../../shared/media'
import { renderFlexBlock } from '../flex/FlexBlocks'
import Gallery, { type GalleryImage } from './Gallery'
import { ShapeRow } from '../Decor'
import { Icon, RichText } from '../ui'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t3-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <Icon name="ChevronRight" size={14} />
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb and display title, optional facts on the right, closed by a hairline with shapes standing on it. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="t3-banner">
      <div className="t3-wrap t3-banner__grid">
        <div data-t3-reveal>
          <Crumbs title={title} />
          <h1 className="t3-h t3-h--display">{title}</h1>
        </div>
        {children && (
          <div data-t3-reveal className="t3-banner__aside">
            {children}
          </div>
        )}
      </div>
      <div className="t3-wrap">
        <ShapeRow />
      </div>
    </header>
  )
}

/**
 * A page whose first row opens with an h1: the row's heading and side blocks
 * as the banner, then the site's hero image on a periwinkle panel, with the
 * row's data cards beside it.
 */
export function AboutHero({ row, title, image }: { row: BlockOf<'flexibleRow'>; title: string; image: GalleryImage | null }) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const cards = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const copy = blocks.filter((b) => b.blockType !== 'flexDashboardMock')
  const [lead, ...side] = copy

  return (
    <header className="t3-banner t3-banner--about">
      <div className="t3-wrap">
        <div className="t3-banner__grid">
          <div data-t3-reveal>
            <Crumbs title={title} />
            {lead?.blockType === 'flexRichText' ? (
              <RichText data={lead.content} demoteHeadings={false} className="t3-rich--display" />
            ) : (
              <h1 className="t3-h t3-h--display">{title}</h1>
            )}
          </div>
          {side.length > 0 && (
            <div data-t3-reveal className="t3-banner__aside">
              {side.map((b, i) => (
                <div key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</div>
              ))}
            </div>
          )}
        </div>

        {(image || cards.length > 0) && (
          <div className={`t3-banner__visual ${image && cards.length ? '' : 't3-banner__visual--solo'}`}>
            {image && (
              <div data-t3-reveal className="t3-banner__media">
                <Gallery images={[image]} variant="hero" priority sizes="(min-width: 1024px) 64vw, 92vw" />
              </div>
            )}
            {cards.length > 0 && (
              <div className="t3-banner__cards">
                {cards.map((b, i) => (
                  <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
                ))}
              </div>
            )}
          </div>
        )}
        <ShapeRow />
      </div>
    </header>
  )
}

export function ArchiveHero({ title, documents }: { title: string; documents: CmsDocument[] }) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title}>
      <dl className="t3-facts">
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
