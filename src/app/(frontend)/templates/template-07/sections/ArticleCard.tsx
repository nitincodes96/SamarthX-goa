import React from 'react'
import Image from 'next/image'
import type { getArticles } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'
import { Icon, Meta } from '../ui'

type Article = Awaited<ReturnType<typeof getArticles>>[number]

/** A story as a card: photo to the edges, then category, date, title and excerpt. `wide` sets the photo beside the text. */
export default function ArticleCard({ article, icon, wide = false, excerpt = true }: {
  article: Article
  icon: string
  wide?: boolean
  excerpt?: boolean
}) {
  const image = getMedia(article.image, article.title)
  return (
    <article className={`t7-story ${wide ? 't7-story--wide' : ''}`}>
      <div className="t7-story__media">
        {image ? (
          <ParallaxMedia>
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes={wide ? '(min-width: 1024px) 52vw, 92vw' : '(min-width: 1024px) 30vw, (min-width: 720px) 45vw, 92vw'}
              className="t7-cover"
            />
          </ParallaxMedia>
        ) : (
          <Icon name={icon} size={40} />
        )}
      </div>
      <div className="t7-story__body">
        <Meta category={article.category} date={article.date}>
          {article.date && formatDate(article.date)}
        </Meta>
        <h3 className="t7-story__title">
          {article.url ? (
            <a href={article.url} className="t7-stretch">
              {article.title}
            </a>
          ) : (
            article.title
          )}
        </h3>
        {excerpt && article.excerpt && <p className="t7-story__text">{article.excerpt}</p>}
      </div>
    </article>
  )
}
