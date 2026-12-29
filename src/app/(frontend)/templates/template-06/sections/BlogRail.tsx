import React from 'react'
import Image from 'next/image'
import { getArticles } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { Drift, ParallaxMedia } from '../motion/Parallax'
import { Icon, Meta, PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

/** The lead story plus this many beside it fit one screen. */
const LISTED = 3

/**
 * The latest story as a large photo with its title on a card in front, moving
 * faster than the photo; the next stories as a list beside it.
 */
export default async function BlogRail(block: BlockOf<'blogPosts'>) {
  const [lead, ...rest] = await getArticles('blogs', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const image = getMedia(lead.image, lead.title)
  const listed = rest.slice(0, LISTED)

  return (
    <section className="t6-section">
      <div className="t6-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/blogs'} variant="secondary">
              {link?.label || 'All stories'}
            </PillLink>
          }
        />

        <div className={`t6-blog ${listed.length ? '' : 't6-blog--solo'}`}>
          <article className="t6-blog__lead">
            <div className="t6-blog__photo">
              {image ? (
                <ParallaxMedia amount={9}>
                  <Image src={image.url} alt={image.alt} fill sizes="(min-width: 1024px) 56vw, 92vw" className="t6-cover" />
                </ParallaxMedia>
              ) : (
                <Icon name="BookOpen" size={48} />
              )}
            </div>
            <Drift y={26} className="t6-blog__card">
              <Meta category={lead.category} date={lead.date}>
                {lead.date && formatDate(lead.date)}
              </Meta>
              <h3 className="t6-blog__title">
                {lead.url ? <a href={lead.url}>{lead.title}</a> : lead.title}
              </h3>
              {lead.excerpt && <p className="t6-story__text">{lead.excerpt}</p>}
            </Drift>
          </article>

          {listed.length > 0 && (
            <ul className="t6-blog__list">
              {listed.map((article) => {
                const thumb = getMedia(article.image, article.title)
                return (
                  <li key={article.id}>
                    <div className="t6-blog__thumb">
                      {thumb ? (
                        <ParallaxMedia amount={7}>
                          <Image src={thumb.url} alt="" fill sizes="180px" className="t6-cover" />
                        </ParallaxMedia>
                      ) : (
                        <Icon name="BookOpen" size={26} />
                      )}
                    </div>
                    <div>
                      <Meta category={article.category} date={article.date}>
                        {article.date && formatDate(article.date)}
                      </Meta>
                      <h3 className="t6-blog__item">
                        {article.url ? (
                          <a href={article.url} className="t6-stretch">
                            {article.title}
                          </a>
                        ) : (
                          article.title
                        )}
                      </h3>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
