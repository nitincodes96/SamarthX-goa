import React from 'react'
import BlockRenderer from '../../components/BlockRenderer'
import { documentsOf, getPublishedPage } from '../shared/cms'
import { getArticles } from '../shared/articles'
import { getMedia, type MediaInfo } from '../shared/media'
import { richTextToPlain } from '../shared/RichText'
import HomeHero, { heroImages, supportsHomeHero } from './sections/HomeHero'
import StatsBand, { isHighlights, statsItems } from './sections/StatsBand'
import Figures from './sections/Figures'
import News from './sections/News'
import Blog from './sections/Blog'
import CircularsPreview from './sections/CircularsPreview'
import Contact, { supportsContact } from './sections/Contact'
import Archive from './sections/Archive'
import Showcase, { type Shot } from './sections/Showcase'
import { AboutHero, ArchiveHero, PageHero } from './sections/PageHeroes'
import FlexSection, { isFlexHero, supportsFlexRow, toneOf } from './flex/FlexSection'
import type { StageImage } from './sections/HeroStage'
import { fonts } from './font'
import type { PageBlock } from './types'

interface RendererProps {
  blocks: PageBlock[]
  /** Inner pages pass their title; the home page does not. */
  title?: string
}

/** The site's own hero images (home page), reused as imagery for inner-page heroes. */
function siteHeroImage(home: PageBlock[]): StageImage | null {
  const hero = home.find((b) => b.blockType === 'hero')
  if (!hero || hero.blockType !== 'hero') return null
  const images = heroImages(hero, richTextToPlain(hero.showcaseTitle) || 'SamarthX')
  return images[1] || images[0] || null
}

/** Up to four photos for the capsules: the older stories of the home page first, so the lead ones are not repeated. */
async function sitePhotos(blocks: PageBlock[]): Promise<MediaInfo[]> {
  const photos = new Map<string, MediaInfo>()
  for (const type of ['blogPosts', 'newsUpdates'] as const) {
    const block = blocks.find((b) => b.blockType === type)
    if (!block) continue
    const articles = await getArticles(type === 'blogPosts' ? 'blogs' : 'news', block)
    for (const article of [...articles].reverse()) {
      const media = getMedia(article.image, article.title)
      if (media) photos.set(media.url, media)
    }
  }
  return [...photos.values()].slice(0, 4)
}

/**
 * Renders a page in template 10. Every block it designs comes from the CMS;
 * blocks or variants it does not design fall back to the standard renderer,
 * so editors never lose content when switching templates.
 *
 * Composition rules (presentation only, content is untouched):
 * - inner pages open with a hero: an About-style hero when the first row starts
 *   with an h1, an illustrated title when the page holds documents, else a title;
 * - document pages lead with their documents, since that is what visitors seek;
 * - a highlights bar right after the home hero closes the hero;
 * - the home page gets a "Latest circulars" band after its news.
 */
export default async function Template10Page({ blocks, title }: RendererProps) {
  const isHome = !title
  const all = blocks || []

  const home = isHome ? all : (await getPublishedPage('home'))?.layout || []

  let rest = all
  let hero: React.ReactNode = null
  if (!isHome) {
    const first = all[0]
    if (first?.blockType === 'flexibleRow' && isFlexHero(first)) {
      hero = <AboutHero row={first} title={title} image={siteHeroImage(home)} />
      rest = all.slice(1)
    } else if (all.some((b) => b.blockType === 'documentList')) {
      hero = <ArchiveHero title={title} />
      rest = [...all.filter((b) => b.blockType === 'documentList'), ...all.filter((b) => b.blockType !== 'documentList')]
    } else {
      hero = <PageHero title={title} photos={await sitePhotos(home)} />
    }
  }

  let lightRows = 0
  const merged = new Set<number>()

  const rendered = rest.map((block, i) => {
    if (merged.has(i)) return null
    const key = block.id || `${block.blockType}-${i}`
    const fallback = <BlockRenderer key={key} blocks={[block]} />

    switch (block.blockType) {
      case 'hero': {
        if (!supportsHomeHero(block)) return fallback
        const next = rest[i + 1]
        const highlights = next?.blockType === 'statsBar' && isHighlights(next) ? statsItems(next) : []
        if (highlights.length) merged.add(i + 1)
        return <HomeHero key={key} {...block} highlights={highlights} />
      }
      case 'statsBar':
        return <StatsBand key={key} {...block} />
      case 'statistics':
        return <Figures key={key} {...block} />
      case 'newsUpdates':
        return (
          <React.Fragment key={key}>
            <News {...block} />
            {isHome && <CircularsPreview />}
          </React.Fragment>
        )
      case 'blogPosts':
        return <Blog key={key} {...block} />
      case 'contactSection':
        return supportsContact(block) ? <Contact key={key} {...block} /> : fallback
      case 'documentList':
        return (
          <Archive
            key={key}
            documents={documentsOf(block)}
            heading={block.sectionHeading}
            description={block.sectionDescription}
            allowView={block.enableView !== false}
            allowDownload={block.enableDownload !== false}
          />
        )
      case 'screenshotGallery': {
        const shots: Shot[] = (block.screenshots || []).flatMap((shot, j) => {
          const media = getMedia(shot.image, (shot.title || block.sectionHeading || 'Screenshot').trim())
          return media ? [{ key: shot.id || String(j), media, title: shot.title, caption: shot.caption }] : []
        })
        if (!shots.length) return null
        return (
          <Showcase
            key={key}
            heading={block.sectionHeading}
            description={block.sectionDescription}
            shots={shots}
            zoomable={block.enableLightbox !== false}
          />
        )
      }
      case 'flexibleRow': {
        if (!supportsFlexRow(block)) return fallback
        const tone = toneOf(block, lightRows)
        if (tone === 'paper' || tone === 'mist') lightRows++
        return <FlexSection key={key} {...block} tone={tone} />
      }
      default:
        return fallback
    }
  })

  return (
    <div className={`${fonts} t10 ${isHome ? 't10--home' : 't10--inner'}`}>
      {hero}
      {rendered}
    </div>
  )
}
