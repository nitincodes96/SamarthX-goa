import React from 'react'
import Image from 'next/image'
import Icon from './icons'
import Reveal from './Reveal'
import Parallax from './Parallax'
import SectionHead from './SectionHead'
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

/** One lead story with a large picture, and the next three listed beside it. */
export default async function News(block: any) {
  const [featured, ...others] = await getArticles('news', block)
  if (!featured) return null
  const image = getMedia(featured.image)
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="ed-news" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container">
        <SectionHead heading={block.sectionHeading} description={block.sectionDescription} />

        <div className={`ed-news__grid ${others.length ? '' : 'ed-news__grid--solo'}`}>
          <Reveal className="ed-full">
            <article className="ed-feature">
              {image && (
                <div className="ed-feature__media">
                  <Parallax className="ed-fill" speed={0.06}>
                    <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" />
                  </Parallax>
                </div>
              )}
              <div className="ed-feature__panel">
                <p className="ed-meta">
                  {featured.category && <span className="ed-tag">{featured.category}</span>}
                  {featured.date && <time dateTime={featured.date}>{formatDate(featured.date)}</time>}
                </p>
                <h3>
                  <Title url={featured.url}>{featured.title}</Title>
                </h3>
                {featured.excerpt && <p className="ed-feature__excerpt">{featured.excerpt}</p>}
              </div>
            </article>
          </Reveal>

          <Reveal delay={80} className="ed-full ed-news__side">
            {others.length > 0 && (
              <ul className="ed-news__list">
                {others.slice(0, 3).map((article) => {
                  const thumb = getMedia(article.image)
                  return (
                    <li key={article.id} className="ed-brief">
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
                          <Image src={thumb.url} alt={thumb.alt} fill sizes="140px" />
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            <a href={link?.url || '/news'} className="ed-news__all">
              {link?.label || 'View all news'}
              <Icon name="ArrowRight" size={20} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
