import React from 'react'
import Image from 'next/image'
import { getArticles } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { DepthCard, ParallaxMedia } from '../motion/Parallax'
import { Icon, Meta, PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

const SHOWN = 3
const STEPS = [8, 40, 22]

/** The latest news as three white cards on a soft band; each photo slides in its frame. */
export default async function NewsFront(block: BlockOf<'newsUpdates'>) {
  const articles = (await getArticles('news', block)).slice(0, SHOWN)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t6-section t6-alt">
      <div className="t6-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/news'} variant="secondary">
              {link?.label || 'All news'}
            </PillLink>
          }
        />
        <ul className={`t6-news t6-news--${articles.length}`}>
          {articles.map((article, i) => {
            const image = getMedia(article.image, article.title)
            return (
              <li key={article.id}>
                <DepthCard as="article" y={STEPS[i]} className="t6-story">
                  <div className="t6-story__media">
                    {image ? (
                      <ParallaxMedia>
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 720px) 45vw, 92vw"
                          className="t6-cover"
                        />
                      </ParallaxMedia>
                    ) : (
                      <Icon name="Newspaper" size={40} />
                    )}
                  </div>
                  <div className="t6-story__body">
                    <Meta category={article.category} date={article.date}>
                      {article.date && formatDate(article.date)}
                    </Meta>
                    <h3 className="t6-story__title">
                      {article.url ? (
                        <a href={article.url} className="t6-stretch">
                          {article.title}
                        </a>
                      ) : (
                        article.title
                      )}
                    </h3>
                    {article.excerpt && <p className="t6-story__text">{article.excerpt}</p>}
                  </div>
                </DepthCard>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
