import React from 'react'
import Link from 'next/link'
import { FlexDataChips, renderFlexBlock } from '../flex/FlexBlocks'
import Gallery, { type GalleryImage } from './Gallery'
import { CampusTiles, ShapeRow } from '../Decor'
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

/** Inner-page banner: breadcrumb and display title, closed by a hairline with shapes, or the given art, standing on it. */
export function PageHero({ title, art }: { title: string; art?: React.ReactNode }) {
  return (
    <header className="t3-banner">
      <div className={`t3-wrap t3-banner__grid ${art ? 't3-banner__grid--art' : ''}`}>
        <div data-t3-reveal>
          <Crumbs title={title} />
          <h1 className="t3-h t3-h--display">{title}</h1>
        </div>
        {art}
      </div>
      {!art && (
        <div className="t3-wrap">
          <ShapeRow />
        </div>
      )}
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
                  <React.Fragment key={b.id || i}>{b.blockType === 'flexDashboardMock' && (
                      <FlexDataChips block={b} dark={false} art={image && i === cards.length - 1 && <CampusTiles />} />
                    )}</React.Fragment>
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
