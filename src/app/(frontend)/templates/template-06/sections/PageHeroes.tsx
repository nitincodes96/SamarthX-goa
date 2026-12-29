import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { latestFirst } from '../../shared/archive-utils'
import { Pendant } from '../Decor'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import type { StageImage } from './HeroDeck'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t6-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb and title, with facts standing in the lamp's light. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="t6-banner">
      <Pendant className="t6-banner__lamp" x={500} cord={130} beam={[-120, 1120]} height={420} />
      <div className="t6-wrap t6-banner__grid">
        <Reveal immediate>
          <Crumbs title={title} />
          <h1 className="t6-h t6-h--page">{title}</h1>
        </Reveal>
        {children}
      </div>
    </header>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons on the left; on the right a CMS image (from the site's
 * hero) under the lamp, with the row's data chips on cards in front of it.
 */
export function AboutHero({ row, title, image }: {
  row: BlockOf<'flexibleRow'>
  title: string
  image: StageImage | null
}) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const chips = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const [lead, ...side] = blocks.filter((b) => b.blockType !== 'flexDashboardMock')
  const visual = Boolean(image || chips.length)

  return (
    <section className={`t6-banner t6-banner--about ${visual ? '' : 't6-banner--plain'}`}>
      {visual && <Pendant className="t6-banner__lamp" x={500} cord={120} beam={[-40, 1040]} height={860} />}
      <div className="t6-wrap t6-banner__grid">
        <Reveal immediate className="t6-banner__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t6-rich--page" />
          ) : (
            <h1 className="t6-h t6-h--page">{title}</h1>
          )}
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
          ))}
        </Reveal>

        {visual && (
          <div className="t6-banner__visual">
            {image && (
              <Drift range="exit" y={20}>
                <div className="t6-photo">
                  <span
                    className="t6-photo__view"
                    style={{ aspectRatio: image.width && image.height ? `${image.width} / ${image.height}` : '4 / 3' }}
                  >
                    <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="t6-contain" />
                  </span>
                </div>
              </Drift>
            )}
            {chips.length > 0 && (
              <Drift range="exit" y={80} className="t6-banner__chips">
                {chips.map((b, i) => (
                  <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
                ))}
              </Drift>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/** Documents page: the banner with figures drawn from the documents themselves. */
export function ArchiveHero({ title, documents }: { title: string; documents: CmsDocument[] }) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title}>
      <dl className="t6-facts">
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
