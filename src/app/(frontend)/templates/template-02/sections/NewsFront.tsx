import React from 'react'
import Image from 'next/image'
import { getArticles, type Article } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { Icon, MoreLink, PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type NewsBlock = BlockOf<'newsUpdates'>

/** Three cards fit one screen. */
const SHOWN = 3

/** An event-style card: photo with a date pill, category chip, title, excerpt, link. */
export function EventCard({ article, sizes }: { article: Article; sizes: string }) {
  const image = getMedia(article.image, article.title)
  return (
    <article className="t2-event">
      <div className="t2-event__media">
        {image ? (
          <ParallaxMedia amount={6}>
            <Image src={image.url} alt={image.alt} fill sizes={sizes} className="t2-cover" />
          </ParallaxMedia>
        ) : (
          <span className="t2-event__placeholder" aria-hidden="true">
            <Icon name="Newspaper" size={32} />
          </span>
        )}
        {article.date && (
          <time className="t2-date-pill" dateTime={article.date}>
            {formatDate(article.date)}
          </time>
        )}
      </div>
      {article.category?.trim() && <p className="t2-chip-label">{article.category.trim()}</p>}
      <h3 className="t2-event__title">{article.title}</h3>
      {article.excerpt && <p className="t2-event__excerpt">{article.excerpt}</p>}
      {article.url && (
        <MoreLink href={article.url} stretch>
          Read more<span className="sr-only">: {article.title}</span>
        </MoreLink>
      )}
    </article>
  )
}

export default async function NewsFront(block: NewsBlock) {
  const articles = (await getArticles('news', block)).slice(0, SHOWN)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t2-section t2-screen">
      <div className="t2-wrap">
        <SectionTitle
          split
          tagline="News"
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/news'} variant="secondary">
              {link?.label || 'All news'}
            </PillLink>
          }
        />
        <Reveal as="ul" stagger className="t2-events">
          {articles.map((article) => (
            <li key={article.id}>
              <EventCard article={article} sizes="(min-width: 1024px) 30vw, (min-width: 720px) 45vw, 92vw" />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
