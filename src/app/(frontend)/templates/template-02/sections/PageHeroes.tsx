import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '../motion/Reveal'
import { renderFlexBlock } from '../flex/FlexBlocks'
import { RichText } from '../ui'
import type { StageImage } from './HeroCards'
import type { BlockOf } from '../types'

function Crumbs({ title }: { title: string }) {
  return (
    <nav className="t2-crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span className="t2-tagline__dot" aria-hidden="true" />
      <span aria-current="page">{title}</span>
    </nav>
  )
}

/** Inner-page banner: breadcrumb and title on the left, optional art on the right. */
export function PageHero({ title, art }: { title: string; art?: React.ReactNode }) {
  return (
    <header className="t2-banner">
      <div className={`t2-wrap t2-banner__grid ${art ? 't2-banner__grid--art' : ''}`}>
        <Reveal immediate>
          <Crumbs title={title} />
          <h1 className="t2-h t2-h--page">{title}</h1>
        </Reveal>
        {art && (
          <Reveal immediate delay={150} className="t2-banner__art">
            {art}
          </Reveal>
        )}
      </div>
    </header>
  )
}

/**
 * About-style hero, built from a page whose first row opens with an h1: the
 * row's text and buttons on the left, a CMS image (from the site's hero) on the
 * right with the row's data chips resting on its lower edge.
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
  const hasVisual = Boolean(image) || chips.length > 0

  return (
    <section className="t2-banner">
      <div className={`t2-wrap t2-about ${hasVisual ? '' : 't2-about--text'}`}>
        <Reveal immediate stagger className="t2-about__copy">
          <div>
            <Crumbs title={title} />
            {lead?.blockType === 'flexRichText' ? (
              <RichText data={lead.content} demoteHeadings={false} className="t2-rich--page" />
            ) : (
              <h1 className="t2-h t2-h--page">{title}</h1>
            )}
          </div>
          {side.map((b, i) => (
            <div key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</div>
          ))}
        </Reveal>

        {hasVisual && (
          <Reveal immediate delay={200} className={image ? 't2-about__visual' : ''}>
            {image && (
              <div className="t2-about__media">
                <Image src={image.url} alt={image.alt} fill priority sizes="(min-width: 1080px) 46vw, 92vw" />
              </div>
            )}
            {chips.length > 0 && (
              <div className="t2-about__chips">
                {chips.map((b, i) => (
                  <React.Fragment key={b.id || i}>{renderFlexBlock(b, { alone: false, dark: false })}</React.Fragment>
                ))}
              </div>
            )}
          </Reveal>
        )}
      </div>
    </section>
  )
}
