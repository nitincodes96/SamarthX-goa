import React from 'react'
import Image from 'next/image'
import Icon from './icons'
import Reveal from './Reveal'
import SectionHead, { BottomLink } from './SectionHead'
import { getArticles } from './articles'
import { formatDate, getMedia } from './shared'

export const supportsBlogs = (block: any) => (block.layout || 'cards') === 'cards'

export default async function Blogs(block: any) {
  const articles = await getArticles('blogs', block)
  if (!articles.length) return null

  return (
    <section className="ed-blogs" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
        />
        <ul className="ed-blogs__grid" style={{ '--cols': Number(block.columns) || 4 } as React.CSSProperties}>
          {articles.map((article, i) => {
            const image = getMedia(article.image)
            return (
              <li key={article.id}>
                <Reveal delay={(i % 4) * 60} className="ed-full">
                  <article className="ed-card">
                    <div className="ed-card__media">
                      {image && (
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        />
                      )}
                    </div>
                    <p className="ed-meta">
                      {article.category && <span>{article.category}</span>}
                      {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
                      {article.readTime && <span>{article.readTime}</span>}
                    </p>
                    <h3>{article.title}</h3>
                    {article.excerpt && <p className="ed-card__excerpt">{article.excerpt}</p>}
                    {article.url && (
                      <a href={article.url} className="ed-card__more ed-stretch">
                        Read more<span className="sr-only">: {article.title}</span>
                        <Icon name="ArrowRight" size={18} />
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
