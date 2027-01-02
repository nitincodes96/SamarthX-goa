import React from 'react'
import BlockRenderer from '../../components/BlockRenderer'
import { documentsOf, getPublishedPage } from '../shared/cms'
import { getArticles } from '../shared/articles'
import { getMedia, ratioOf, type MediaInfo } from '../shared/media'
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
import { AboutHero, PageHero } from './sections/PageHeroes'
import CircularArt from './sections/CircularArt'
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

/**
 * Photos for the home hero and the colour bands, from the stories on the home page.
 * The band takes the oldest one so it does not repeat the lead stories; the hero
 * takes a different, landscape one.
 */
async function sitePhotos(blocks: PageBlock[]): Promise<{ hero: MediaInfo | null; band: MediaInfo | null }> {
  for (const block of blocks) {
    if (block.blockType !== 'blogPosts' && block.blockType !== 'newsUpdates') continue
    const articles = await getArticles(block.blockType === 'blogPosts' ? 'blogs' : 'news', block)
    const photos = articles.map((a) => getMedia(a.image, a.title)).filter((m): m is MediaInfo => Boolean(m))
    if (!photos.length) continue
    const band = photos[photos.length - 1]
    const others = photos.filter((m) => m.url !== band.url)
    return { hero: others.find((m) => ratioOf(m) > 1.2) || others[0] || band, band }
  }
  return { hero: null, band: null }
}

/**
 * Renders a page in template 09. Every block it designs comes from the CMS;
 * blocks or variants it does not design fall back to the standard renderer,
 * so editors never lose content when switching templates.
 *
 * Composition rules (presentation only, content is untouched):
 * - inner pages open with a hero: an About-style hero when the first row starts
 *   with an h1, else a title over a photo (beside drawn circulars on document pages);
 * - document pages lead with their documents, since that is what visitors seek;
 * - a highlights bar right after the home hero closes the hero;
 * - the home page gets a "Latest circulars" band after its news.
 */
export default async function Template09Page({ blocks, title }: RendererProps) {
  const isHome = !title
  const all = blocks || []

  const home = isHome ? all : (await getPublishedPage('home'))?.layout || []
  // Blog photos first: news pictures more often carry text.
  const { hero: heroPhoto, band: photo } = await sitePhotos(
    [...home].sort((a, b) => Number(b.blockType === 'blogPosts') - Number(a.blockType === 'blogPosts')),
  )

  let rest = all
  let hero: React.ReactNode = null
  if (!isHome) {
    const first = all[0]
    if (first?.blockType === 'flexibleRow' && isFlexHero(first)) {
      hero = <AboutHero row={first} title={title} image={siteHeroImage(home)} />
      rest = all.slice(1)
    } else {
      const hasDocuments = all.some((b) => b.blockType === 'documentList')
      hero = hasDocuments ? <PageHero title={title} art={<CircularArt />} /> : <PageHero title={title} photo={photo} />
      rest = [
        ...all.filter((b) => b.blockType === 'documentList'),
        ...all.filter((b) => b.blockType !== 'documentList'),
      ]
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
        return <HomeHero key={key} {...block} highlights={highlights} photo={heroPhoto} />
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
    <div className={`${fonts} t9 ${isHome ? 't9--home' : 't9--inner'}`}>
      {hero}
      {rendered}
    </div>
  )
}
