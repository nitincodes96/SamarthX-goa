import React from 'react'
import BlockRenderer from '../../components/BlockRenderer'
import HomeHero, { supportsHomeHero } from './HomeHero'
import StatsStrip from './StatsStrip'
import Impact, { supportsImpact } from './Impact'
import News, { supportsNews } from './News'
import Blogs, { supportsBlogs } from './Blogs'
import Contact, { supportsContact } from './Contact'
import FlexRow, { isFlexHero, supportsFlexRow } from './FlexRow'
import Screens from './Screens'
import Documents from './Documents'
import PageIntro from './PageIntro'

type Entry = {
  Component: React.ComponentType<any>
  supports?: (block: any) => boolean
}

/** CMS slugs that use the editorial design; every other page keeps the standard blocks. */
export const EDITORIAL_SLUGS = ['about-us', 'circulars']

const entries: Record<string, Entry> = {
  hero: { Component: HomeHero, supports: supportsHomeHero },
  statsBar: { Component: StatsStrip },
  statistics: { Component: Impact, supports: supportsImpact },
  newsUpdates: { Component: News as any, supports: supportsNews },
  blogPosts: { Component: Blogs as any, supports: supportsBlogs },
  contactSection: { Component: Contact as any, supports: supportsContact },
  flexibleRow: { Component: FlexRow, supports: supportsFlexRow },
  screenshotGallery: { Component: Screens },
  documentList: { Component: Documents },
}

interface EditorialRendererProps {
  blocks: any[]
  /** Inner pages pass their title to get a page intro; the home page omits it. */
  title?: string
}

/**
 * Renders CMS blocks in the editorial design. Block types or layout variants it
 * does not cover fall back to the standard renderer, so editors lose nothing.
 */
export default function EditorialRenderer({ blocks, title }: EditorialRendererProps) {
  const opensWithHero = Boolean(title) && isFlexHero(blocks?.[0])

  return (
    <div className="ed">
      {title && <PageIntro title={title} compact={opensWithHero} />}
      {(blocks || []).map((block, i) => {
        const entry = entries[block.blockType]
        const key = block.id || i
        if (!entry || entry.supports?.(block) === false) return <BlockRenderer key={key} blocks={[block]} />
        const { Component } = entry
        return <Component key={key} {...block} hero={opensWithHero && i === 0} />
      })}
    </div>
  )
}
