import React from 'react'
import Image from 'next/image'
import type { Article } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'
import { Icon, Meta } from '../ui'

const SIZES = {
  lead: '(min-width: 1024px) 56vw, 92vw',
  card: '(min-width: 1024px) 30vw, (min-width: 720px) 45vw, 92vw',
  side: '(min-width: 1024px) 18vw, 40vw',
}

/**
 * A story: `lead` and `card` set the title on a panel cut into the photo's lower
 * edge; `side` is a small photo beside the text. Linked stories end in an arrow tile.
 */
export default function Story({ article, icon, variant = 'card' }: {
  article: Article
  icon: string
  variant?: keyof typeof SIZES
}) {
  const image = getMedia(article.image, article.title)
  return (
    <article className={`t8-story t8-story--${variant}`}>
      <div className="t8-story__media">
        {image ? (
          <ParallaxMedia>
            <Image src={image.url} alt={image.alt} fill sizes={SIZES[variant]} className="t8-cover" />
          </ParallaxMedia>
        ) : (
          <Icon name={icon} size={40} />
        )}
      </div>
      <div className="t8-story__panel">
        <Meta category={article.category} date={article.date}>
          {article.date && formatDate(article.date)}
        </Meta>
        <h3 className="t8-story__title">
          {article.url ? (
            <a href={article.url} className="t8-stretch">
              {article.title}
            </a>
          ) : (
            article.title
          )}
        </h3>
        {variant !== 'side' && article.excerpt && <p className="t8-story__text">{article.excerpt}</p>}
        {variant !== 'side' && article.url && (
          <span className="t8-tile t8-story__tile" aria-hidden="true">
            <Icon name="ArrowRight" size={22} />
          </span>
        )}
      </div>
    </article>
  )
}
