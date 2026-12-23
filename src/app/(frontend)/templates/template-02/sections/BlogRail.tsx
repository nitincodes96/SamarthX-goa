import React from 'react'
import Image from 'next/image'
import { getArticles } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ParallaxMedia } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { Icon, MoreLink, PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type BlogBlock = BlockOf<'blogPosts'>

/** The featured story plus this many in the list fit one screen. */
const LISTED = 3

const Meta = ({ category, date }: { category?: string | null; date?: string | null }) =>
  category?.trim() || date ? (
    <p className="t2-meta">
      {category?.trim() && <span className="t2-chip-label">{category.trim()}</span>}
      {date && <time dateTime={date}>{formatDate(date)}</time>}
    </p>
  ) : null

/**
 * On the brand navy: the latest story as a large card, the next ones as a list
 * of framed thumbnails beside it.
 */
export default async function BlogRail(block: BlogBlock) {
  const [lead, ...rest] = await getArticles('blogs', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const image = getMedia(lead.image, lead.title)

  return (
    <section className="t2-section t2-screen t2-ink">
      <div className="t2-wrap">
        <SectionTitle
          split
          light
          tagline="Blog"
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/blogs'} variant="primary">
              {link?.label || 'All stories'}
            </PillLink>
          }
        />

        <div className="t2-blog">
          <Reveal as="article" className="t2-blog__lead">
            <div className="t2-blog__lead-media">
              {image ? (
                <ParallaxMedia amount={6}>
                  <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="t2-cover" />
                </ParallaxMedia>
              ) : (
                <span className="t2-event__placeholder" aria-hidden="true">
                  <Icon name="BookOpen" size={32} />
                </span>
              )}
            </div>
            <Meta category={lead.category} date={lead.date} />
            <h3 className="t2-blog__title">{lead.title}</h3>
            {lead.url && (
              <MoreLink href={lead.url} light stretch>
                Read more<span className="sr-only">: {lead.title}</span>
              </MoreLink>
            )}
          </Reveal>

          {rest.length > 0 && (
            <Reveal as="ul" stagger delay={120} className="t2-blog__list">
              {rest.slice(0, LISTED).map((article) => {
                const thumb = getMedia(article.image, article.title)
                return (
                  <li key={article.id} className="t2-blog__item">
                    <div className="t2-blog__frame">
                      <div className="t2-blog__thumb">
                        {thumb ? (
                          <Image src={thumb.url} alt="" fill sizes="200px" className="t2-cover" />
                        ) : (
                          <Icon name="BookOpen" size={24} />
                        )}
                      </div>
                    </div>
                    <div className="t2-blog__item-body">
                      <Meta category={article.category} date={article.date} />
                      <h3 className="t2-blog__item-title">
                        {article.url ? (
                          <a href={article.url} className="t2-stretch">
                            {article.title}
                          </a>
                        ) : (
                          article.title
                        )}
                      </h3>
                      {article.readTime && <p className="t2-blog__time">{article.readTime}</p>}
                    </div>
                  </li>
                )
              })}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
