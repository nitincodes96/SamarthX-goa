import React from 'react'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { latestFirst } from '../../shared/archive-utils'
import { formatDate } from '../../shared/media'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { Arcade, Campus } from '../Decor'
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

/** Inner-page banner on the cream band: breadcrumb and serif title, optional facts on the right, an arcade along its foot. */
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
      <Arcade />
    </header>
  )
}

/**
 * A page whose first row opens with an h1: the row's heading and side blocks
 * and data cards beside the drawn college front.
 */
export function AboutHero({ row, title }: { row: BlockOf<'flexibleRow'>; title: string }) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const cards = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const copy = blocks.filter((b) => b.blockType !== 'flexDashboardMock')
  const [lead, ...side] = copy

  return (
    <header className="t4-hero__stage t4-hero__stage--inner">
      <div className="t4-wrap t4-hero__grid">
        <div className="t4-hero__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t4-rich--display" />
          ) : (
            <h1 className="t4-h t4-h--display">{title}</h1>
          )}
          {[...side, ...cards].map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
          ))}
        </div>
        <Campus />
      </div>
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
