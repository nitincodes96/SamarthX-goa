import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CmsDocument } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { BannerNodes } from '../Decor'
import { Drift, ParallaxMedia } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import { latestFirst } from '../../shared/archive-utils'
import type { StageImage } from './HeroCards'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t5-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span className="t5-crumbs__sep" aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb and title on the left; facts, or the node graph, on the right. */
export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="t5-banner">
      {!children && <BannerNodes />}
      <div className="t5-wrap t5-banner__grid">
        <Reveal immediate>
          <Crumbs title={title} />
          <h1 className="t5-h t5-h--page">{title}</h1>
        </Reveal>
        {children && (
          <Reveal immediate delay={150} className="t5-banner__aside">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons as an inner banner, then a wide rounded CMS image
 * (from the site's hero) with the row's data chips as round badges over it.
 */
export function AboutHero({ row, title, image }: {
  row: BlockOf<'flexibleRow'>
  title: string
  image: StageImage | null
}) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const chips = blocks.filter((b) => b.blockType === 'flexDashboardMock')
  const copy = blocks.filter((b) => b.blockType !== 'flexDashboardMock')
  const [lead, ...side] = copy

  return (
    <section className="t5-banner t5-banner--about">
      <div className="t5-wrap">
        <div className="t5-banner__grid">
          <Reveal immediate>
            <Crumbs title={title} />
            {lead?.blockType === 'flexRichText' ? (
              <RichText data={lead.content} demoteHeadings={false} className="t5-rich--page" />
            ) : (
              <h1 className="t5-h t5-h--page">{title}</h1>
            )}
          </Reveal>
          {side.length > 0 && (
            <Reveal immediate stagger delay={150} className="t5-banner__aside">
              {side.map((b, i) => (
                <div key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</div>
              ))}
            </Reveal>
          )}
        </div>

        {(image || chips.length > 0) && (
          <Reveal immediate delay={300} y={48} className="t5-banner__visual">
            {image && (
              <ParallaxMedia className="t5-banner__media" amount={5}>
                <Image src={image.url} alt={image.alt} fill priority sizes="92vw" className="t5-contain" />
              </ParallaxMedia>
            )}
            {chips.length > 0 && (
              <Drift y={60} className="t5-banner__badges">
                {chips.map((b, i) => (
                  <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
                ))}
              </Drift>
            )}
          </Reveal>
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
      <dl className="t5-facts">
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
