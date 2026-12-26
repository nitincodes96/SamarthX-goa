import React from 'react'
import BlockRenderer from '../../components/BlockRenderer'
import { documentsOf, getPublishedPage } from '../shared/cms'
import { getMedia } from '../shared/media'
import { richTextToPlain } from '../shared/RichText'
import HomeHero, { heroImages, supportsHomeHero } from './sections/HomeHero'
import { Figures, StatsBand, isHighlights, statsItems } from './sections/Stats'
import { Blog, News } from './sections/Articles'
import CircularsPreview from './sections/CircularsPreview'
import Contact, { supportsContact } from './sections/Contact'
import Archive from './sections/Archive'
import Gallery, { type GalleryImage } from './sections/Gallery'
import { AboutHero, ArchiveHero, PageHero } from './sections/PageHeroes'
import FlexSection, { isFlexHero, supportsFlexRow, toneOf } from './flex/FlexSection'
import { SectionHead } from './ui'
import { fonts } from './font'
import type { PageBlock } from './types'

async function siteHeroImage(): Promise<GalleryImage | null> {
  const home = await getPublishedPage('home')
  const hero = home?.layout?.find((b) => b.blockType === 'hero')
  if (!hero || hero.blockType !== 'hero') return null
  const images = heroImages(hero, richTextToPlain(hero.showcaseTitle) || 'SamarthX')
  return images[1] || images[0] || null
}

/**
 * Renders a page in template 04. Blocks it does not design fall back to the
 * standard renderer, so no content is lost when switching templates.
 */
export default async function Template04Page({ blocks, title }: { blocks: PageBlock[]; title?: string }) {
  const isHome = !title
  const all = blocks || []
  const documents = all.flatMap((b) => (b.blockType === 'documentList' ? documentsOf(b) : []))

  let rest = all
  let hero: React.ReactNode = null
  if (!isHome) {
    const first = all[0]
    if (first?.blockType === 'flexibleRow' && isFlexHero(first)) {
      hero = <AboutHero row={first} title={title} image={await siteHeroImage()} />
      rest = all.slice(1)
    } else if (all.some((b) => b.blockType === 'documentList')) {
      hero = <ArchiveHero title={title} documents={documents} />
      rest = [...all.filter((b) => b.blockType === 'documentList'), ...all.filter((b) => b.blockType !== 'documentList')]
    } else {
      hero = <PageHero title={title} />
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
        const shots: GalleryImage[] = (block.screenshots || []).flatMap((shot, j) => {
          const media = getMedia(shot.image, (shot.title || block.sectionHeading || 'Screenshot').trim())
          return media ? [{ ...media, key: shot.id || String(j), title: shot.title, caption: shot.caption }] : []
        })
        if (!shots.length) return null
        return (
          <section key={key} className="t4-section t4-surface">
            <div className="t4-wrap t4-shots">
              <SectionHead align="left" heading={block.sectionHeading} description={block.sectionDescription} />
              <div data-t4-reveal>
                <Gallery
                  images={shots}
                  variant="shots"
                  zoomable={block.enableLightbox !== false}
                  sizes="(min-width: 1024px) 420px, 60vw"
                />
              </div>
            </div>
          </section>
        )
      }
      case 'flexibleRow': {
        if (!supportsFlexRow(block)) return fallback
        const tone = toneOf(block, lightRows)
        if (tone === 'canvas' || tone === 'surface') lightRows++
        return <FlexSection key={key} {...block} tone={tone} />
      }
      default:
        return fallback
    }
  })

  return (
    <div className={`t4 ${fonts} ${isHome ? 't4--home' : 't4--inner'}`}>
      {hero}
      {rendered}
    </div>
  )
}
