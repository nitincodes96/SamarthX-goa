import React from 'react'
import Image from 'next/image'
import type { Article } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'
import { Icon, Meta } from '../ui'

const SIZES = {
  lead: '(min-width: 1024px) 46vw, 92vw',
  small: '(min-width: 1024px) 24vw, 45vw',
  card: '(min-width: 1024px) 30vw, (min-width: 720px) 45vw, 92vw',
}

/** A story, title under its photo: `lead` large with the excerpt, `small` without, `card` in a white card. */
export default function Story({ article, icon, variant = 'card' }: {
  article: Article
  icon: string
  variant?: keyof typeof SIZES
}) {
  const image = getMedia(article.image, article.title)
  return (
    <article className={`t10-story t10-story--${variant}`}>
      <div className="t10-story__media t10-bloom">
        {image ? (
          <ParallaxMedia>
            <Image src={image.url} alt={image.alt} fill sizes={SIZES[variant]} className="t10-cover" />
          </ParallaxMedia>
        ) : (
          <Icon name={icon} size={40} />
        )}
      </div>
      <div className="t10-story__text">
        <Meta category={article.category} date={article.date}>
          {article.date && formatDate(article.date)}
        </Meta>
        <h3 className="t10-story__title">
          {article.url ? (
            <a href={article.url} className="t10-stretch">
              {article.title}
            </a>
          ) : (
            article.title
          )}
        </h3>
        {variant !== 'small' && article.excerpt && <p className="t10-story__excerpt">{article.excerpt}</p>}
      </div>
    </article>
  )
}
