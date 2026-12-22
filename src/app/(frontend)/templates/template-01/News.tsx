import React from 'react'
import Image from 'next/image'
import Icon from './icons'
import Reveal from './Reveal'
import Parallax from './Parallax'
import SectionHead from './SectionHead'
import { DashedLoop, DotGrid, NewsArt } from './Decor'
import { getArticles } from './articles'
import { formatDate, getMedia } from './shared'

export const supportsNews = (block: any) => block.layout === 'spotlight'

const Title = ({ url, children }: { url?: string | null; children: React.ReactNode }) =>
  url ? (
    <a href={url} className="ed-stretch">
      {children}
    </a>
  ) : (
    <>{children}</>
  )

/**
 * Compact news: the heading and its art sit beside the stories rather than above
 * them. One featured story as a wide card, then a numbered row of the next three.
 */
export default async function News(block: any) {
  const [featured, ...others] = await getArticles('news', block)
  if (!featured) return null
  const image = getMedia(featured.image)
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="ed-news" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <Parallax className="ed-news__loop" speed={-0.15} decorative>
        <DashedLoop />
      </Parallax>

      <div className="ed-container ed-news__grid">
        <div className="ed-news__intro">
          <SectionHead heading={block.sectionHeading} description={block.sectionDescription} alignment="left" />
          <Reveal delay={120}>
            <a href={link?.url || '/news'} className="ed-news__all">
              {link?.label || 'View all news'}
              <Icon name="ArrowRight" size={18} />
            </a>
          </Reveal>
          <div className="ed-news__art">
            <Parallax className="ed-news__dots" speed={-0.12} decorative>
              <DotGrid cols={5} rows={4} />
            </Parallax>
            <Parallax speed={0.06} decorative>
              <NewsArt />
            </Parallax>
          </div>
        </div>

        <div className="ed-news__stories">
          <Reveal from="right">
            <article className="ed-feature">
              {image && (
                <div className="ed-feature__media">
                  <Parallax className="ed-fill" speed={0.06}>
                    <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 32vw, 100vw" />
                  </Parallax>
                </div>
              )}
              <div className="ed-feature__panel">
                <p className="ed-meta">
                  {featured.category && <span className="ed-tag">{featured.category}</span>}
                  {featured.date && (
                    <time dateTime={featured.date}>
                      <Icon name="Calendar" size={16} />
                      {formatDate(featured.date)}
                    </time>
                  )}
                </p>
                <h3>
                  <Title url={featured.url}>{featured.title}</Title>
                </h3>
                {featured.excerpt && <p className="ed-feature__excerpt">{featured.excerpt}</p>}
                {featured.url && (
                  <span className="ed-feature__more" aria-hidden="true">
                    Read story
                    <Icon name="ArrowRight" size={16} />
                  </span>
                )}
              </div>
            </article>
          </Reveal>

          {others.length > 0 && (
            <ol className="ed-news__list">
              {others.slice(0, 3).map((article, i) => {
                const thumb = getMedia(article.image)
                return (
                  <li key={article.id}>
                    <Reveal delay={i * 110}>
                      <article className="ed-brief">
                        <span className="ed-brief__index" aria-hidden="true">
                          {String(i + 2).padStart(2, '0')}
                        </span>
                        <div className="ed-brief__body">
                          <p className="ed-meta">
                            {article.category && <span>{article.category}</span>}
                            {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
                          </p>
                          <h3>
                            <Title url={article.url}>{article.title}</Title>
                          </h3>
                        </div>
                        {thumb && (
                          <div className="ed-brief__thumb">
                            <Image src={thumb.url} alt={thumb.alt} fill sizes="80px" />
                          </div>
                        )}
                      </article>
                    </Reveal>
                  </li>
                )
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
