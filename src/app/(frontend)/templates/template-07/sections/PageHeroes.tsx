import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { formatDate, ratioOf } from '../../shared/media'
import { latestFirst } from '../../shared/archive-utils'
import { Steps } from '../Decor'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import ScrollVar from '../motion/ScrollVar'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import type { StageImage } from './HeroMosaic'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t7-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb, title and facts, with the steps standing on its lower edge. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <ScrollVar as="header" name="--t7-exit" start="top top" end="bottom top" className="t7-banner">
      <div className="t7-wrap t7-banner__grid">
        <Reveal immediate className="t7-banner__copy">
          <Crumbs title={title} />
          <h1 className="t7-h t7-h--page">{title}</h1>
          {children}
        </Reveal>
        <Steps />
      </div>
    </ScrollVar>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons on the left; on the right a CMS image (from the site's
 * hero) with the row's data chips under it, or the steps when there is no image.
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
    <ScrollVar as="section" name="--t7-exit" start="top top" end="bottom top" className="t7-banner t7-banner--about">
      <div className="t7-wrap t7-banner__grid">
        <Reveal immediate className="t7-banner__copy">
          <Crumbs title={title} />
          {lead?.blockType === 'flexRichText' ? (
            <RichText data={lead.content} demoteHeadings={false} className="t7-rich--page" />
          ) : (
            <h1 className="t7-h t7-h--page">{title}</h1>
          )}
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
          ))}
        </Reveal>

        <div className="t7-banner__visual">
          {image ? (
            <Drift y={60}>
              <div className="t7-photo" style={{ aspectRatio: ratioOf(image) }}>
                <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="t7-contain" />
              </div>
            </Drift>
          ) : (
            <Steps />
          )}
          {chips.length > 0 && (
            <Drift y={20} className="t7-banner__chips">
              {chips.map((b, i) => (
                <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false })}</React.Fragment>
              ))}
            </Drift>
          )}
        </div>
      </div>
    </ScrollVar>
  )
}

/** Documents page: the banner with figures drawn from the documents themselves. */
export function ArchiveHero({ title, documents }: { title: string; documents: CmsDocument[] }) {
  const latest = latestFirst(documents).find((d) => d.file?.uploadedAt)?.file?.uploadedAt
  return (
    <PageHero title={title}>
      <dl className="t7-facts">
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
