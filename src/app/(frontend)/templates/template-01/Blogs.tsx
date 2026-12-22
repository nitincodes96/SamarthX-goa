import React from 'react'
import Image from 'next/image'
import Reveal from './Reveal'
import Parallax from './Parallax'
import SectionHead, { BottomLink } from './SectionHead'
import { DotGrid, Wedge } from './Decor'
import { getArticles } from './articles'
import { formatDate, getMedia } from './shared'

export const supportsBlogs = (block: any) => (block.layout || 'cards') === 'cards'

export default async function Blogs(block: any) {
  const articles = await getArticles('blogs', block)
  if (!articles.length) return null

  return (
    <section className="ed-blogs" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <Parallax className="ed-blogs__wedge" speed={-0.2} rotate={20} decorative>
        <Wedge />
      </Parallax>
      <Parallax className="ed-blogs__dots" speed={0.12} decorative>
        <DotGrid cols={4} rows={6} />
      </Parallax>
      <div className="ed-container">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          alignment={block.headingAlignment}
        />
        <ul className="ed-blogs__grid" style={{ '--cols': Number(block.columns) || 4 } as React.CSSProperties}>
          {articles.map((article, i) => {
            const image = getMedia(article.image)
            return (
              <li key={article.id}>
                <Reveal delay={(i % 4) * 110} className="ed-full">
                  <article className="ed-card">
                    {article.category && <p className="ed-card__category">{article.category}</p>}
                    <div className="ed-card__media">
                      {image && (
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        />
                      )}
                      {article.date && (
                        <time className="ed-card__date" dateTime={article.date}>
                          {formatDate(article.date)}
                        </time>
                      )}
                    </div>
                    <h3>{article.title}</h3>
                    {article.readTime && <p className="ed-meta">{article.readTime}</p>}
                    {article.excerpt && <p className="ed-card__excerpt">{article.excerpt}</p>}
                    {article.url && (
                      <a href={article.url} className="ed-btn ed-btn--sm ed-stretch">
                        Read More<span className="sr-only">: {article.title}</span>
                      </a>
                    )}
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <BottomLink link={block.bottomLink} />
      </div>
    </section>
  )
}
