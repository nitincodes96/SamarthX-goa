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
 * A story: `lead` sets its title over the photo, `card` under it, `side` beside
 * it on a pale card. The accent arrow of a linked story sits in the photo's stepped corner.
 */
export default function Story({ article, icon, variant = 'card' }: {
  article: Article
  icon: string
  variant?: keyof typeof SIZES
}) {
  const image = getMedia(article.image, article.title)
  return (
    <article className={`t9-story t9-story--${variant} ${variant === 'lead' ? 't9-ink' : ''}`}>
      <div className={`t9-story__media t9-wipe ${article.url ? 't9-cut' : ''}`}>
        <div className="t9-story__photo">
          {image ? (
            <ParallaxMedia>
              <Image src={image.url} alt={image.alt} fill sizes={SIZES[variant]} className="t9-cover" />
            </ParallaxMedia>
          ) : (
            <Icon name={icon} size={40} />
          )}
        </div>
        {article.url && (
          <span className="t9-sq" aria-hidden="true">
            <Icon name="ArrowRight" size={20} />
          </span>
        )}
      </div>
      <div className="t9-story__text">
        <Meta category={article.category} date={article.date}>
          {article.date && formatDate(article.date)}
        </Meta>
        <h3 className="t9-story__title">
          {article.url ? (
            <a href={article.url} className="t9-stretch">
              {article.title}
            </a>
          ) : (
            article.title
          )}
        </h3>
        {variant !== 'side' && article.excerpt && <p className="t9-story__excerpt">{article.excerpt}</p>}
      </div>
    </article>
  )
}
