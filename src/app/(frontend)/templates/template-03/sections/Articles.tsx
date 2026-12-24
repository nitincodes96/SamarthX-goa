import React from 'react'
import Image from 'next/image'
import { getArticles, type Article } from '../../shared/articles'
import { formatDate, getMedia } from '../../shared/media'
import { ArrowLink, Btn, Icon, Label, SectionHead } from '../ui'
import type { BlockOf } from '../types'

type NewsBlock = BlockOf<'newsUpdates'>
type BlogBlock = BlockOf<'blogPosts'>

function Meta({ article, dark = false }: { article: Article; dark?: boolean }) {
  if (!article.category?.trim() && !article.date && !article.readTime) return null
  return (
    <p className="t3-meta">
      {article.category?.trim() && <Label tone={dark ? 'light' : 'info'}>{article.category.trim()}</Label>}
      {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
      {article.readTime && <span>{article.readTime}</span>}
    </p>
  )
}

function Thumb({ article, sizes, icon }: { article: Article; sizes: string; icon: string }) {
  const image = getMedia(article.image, article.title)
  return image ? (
    <Image src={image.url} alt={image.alt} fill sizes={sizes} className="t3-cover" />
  ) : (
    <span className="t3-thumb-empty" aria-hidden="true">
      <Icon name={icon} size={28} />
    </span>
  )
}

/** News as full-width rows: picture left, then date, category, title and excerpt. */
export async function News(block: NewsBlock) {
  const articles = (await getArticles('news', block)).slice(0, 3)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t3-section">
      <div className="t3-wrap">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={<Btn href={link?.url || '/news'}>{link?.label || 'All news'}</Btn>}
        />
        <ul data-t3-reveal="stagger" className="t3-news">
          {articles.map((article) => (
            <li key={article.id}>
              <article className="t3-news__item">
                <div className="t3-news__media">
                  <Thumb article={article} sizes="(min-width: 1024px) 26vw, 92vw" icon="Newspaper" />
                </div>
                <div className="t3-news__body">
                  <Meta article={article} />
                  <h3 className="t3-news__title">{article.title}</h3>
                  {article.excerpt && <p className="t3-news__excerpt">{article.excerpt}</p>}
                </div>
                {article.url && (
                  <a href={article.url} className="t3-news__go t3-stretch" aria-label={`Read more: ${article.title}`}>
                    <Icon name="ArrowUpRight" size={20} />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The blog on a navy block: the latest story large on the left, the next ones listed on the right. */
export async function Blog(block: BlogBlock) {
  const [lead, ...rest] = await getArticles('blogs', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t3-section t3-navy">
      <div className="t3-wrap">
        <SectionHead
          dark
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <Btn href={link?.url || '/blogs'} variant="cta">
              {link?.label || 'All stories'}
            </Btn>
          }
        />
        <div className="t3-blog">
          <article data-t3-reveal className="t3-blog__lead">
            <div className="t3-blog__media">
              <Thumb article={lead} sizes="(min-width: 1024px) 48vw, 92vw" icon="BookOpen" />
            </div>
            <Meta article={lead} dark />
            <h3 className="t3-blog__title">{lead.title}</h3>
            {lead.excerpt && <p className="t3-blog__excerpt">{lead.excerpt}</p>}
            {lead.url && (
              <ArrowLink href={lead.url} dark stretch>
                Read more<span className="sr-only">: {lead.title}</span>
              </ArrowLink>
            )}
          </article>

          {rest.length > 0 && (
            <ul data-t3-reveal="stagger" className="t3-blog__list">
              {rest.slice(0, 3).map((article) => (
                <li key={article.id} className="t3-blog__item">
                  <div className="t3-blog__thumb">
                    <Thumb article={article} sizes="160px" icon="BookOpen" />
                  </div>
                  <div>
                    <Meta article={article} dark />
                    <h3 className="t3-blog__item-title">
                      {article.url ? (
                        <a href={article.url} className="t3-stretch">
                          {article.title}
                        </a>
                      ) : (
                        article.title
                      )}
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
