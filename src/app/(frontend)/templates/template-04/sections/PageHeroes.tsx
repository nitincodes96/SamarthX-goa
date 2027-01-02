import React from 'react'
import Link from 'next/link'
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

/** Inner-page banner on the cream band: breadcrumb and serif title, an arcade along its foot. */
export function PageHero({ title }: { title: string }) {
  return (
    <header className="t4-banner">
      <div className="t4-wrap t4-banner__grid">
        <div data-t4-reveal>
          <Crumbs title={title} />
          <h1 className="t4-h t4-h--display">{title}</h1>
        </div>
      </div>
      <Arcade />
    </header>
  )
}

/**
 * A page whose first row opens with an h1: the row's heading and side blocks
 * beside the drawn college front. The row's data card is left out.
 */
export function AboutHero({ row, title }: { row: BlockOf<'flexibleRow'>; title: string }) {
  const blocks = row.columns.flatMap((col) => col.blocks || [])
  const [lead, ...side] = blocks.filter((b) => b.blockType !== 'flexDashboardMock')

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
          {side.map((b, i) => (
            <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
          ))}
        </div>
        <Campus />
      </div>
    </header>
  )
}
