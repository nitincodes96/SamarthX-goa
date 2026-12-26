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
    <p className="t4-meta">
      {article.category?.trim() && <Label tone={dark ? 'light' : 'info'}>{article.category.trim()}</Label>}
      {article.date && <time dateTime={article.date}>{formatDate(article.date)}</time>}
      {article.readTime && <span>{article.readTime}</span>}
    </p>
  )
}

function Thumb({ article, sizes, icon }: { article: Article; sizes: string; icon: string }) {
  const image = getMedia(article.image, article.title)
  return image ? (
    <Image src={image.url} alt={image.alt} fill sizes={sizes} className="t4-cover" />
  ) : (
    <span className="t4-thumb-empty" aria-hidden="true">
      <Icon name={icon} size={28} />
    </span>
  )
}

/** News as white cards on the cream band: picture, meta, title, excerpt, a read-more link. */
export async function News(block: NewsBlock) {
  const articles = (await getArticles('news', block)).slice(0, 3)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t4-section t4-surface">
      <div className="t4-wrap">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <Btn href={link?.url || '/news'} variant="soft" icon="ArrowRight">
              {link?.label || 'All news'}
            </Btn>
          }
        />
        <ul data-t4-reveal="stagger" className={`t4-news t4-news--n${articles.length}`}>
          {articles.map((article) => (
            <li key={article.id}>
              <article className="t4-news__item">
                <div className="t4-news__media">
                  <Thumb article={article} sizes="(min-width: 1024px) 30vw, 92vw" icon="Newspaper" />
                </div>
                <div className="t4-news__body">
                  <Meta article={article} />
                  <h3 className="t4-news__title">{article.title}</h3>
                  {article.excerpt && <p className="t4-news__excerpt">{article.excerpt}</p>}
                  {article.url && (
                    <ArrowLink href={article.url} stretch>
                      Read more<span className="sr-only">: {article.title}</span>
                    </ArrowLink>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The latest story as a large picture card with its title over a dark fade; the next ones as cream link rows. */
export async function Blog(block: BlogBlock) {
  const [lead, ...rest] = await getArticles('blogs', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const leadImage = getMedia(lead.image, lead.title)

  return (
    <section className="t4-section">
      <div className="t4-wrap">
        <SectionHead
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <Btn href={link?.url || '/blogs'} variant="cta">
              {link?.label || 'All stories'}
            </Btn>
          }
        />
        <div className={`t4-blog ${rest.length ? '' : 't4-blog--solo'}`}>
          <article data-t4-reveal className={`t4-blog__lead ${leadImage ? '' : 't4-blog__lead--plain'}`}>
            {leadImage && <Image src={leadImage.url} alt={leadImage.alt} fill sizes="(min-width: 1024px) 56vw, 92vw" className="t4-cover" />}
            <div className="t4-blog__copy">
              <Meta article={lead} dark />
              <h3 className="t4-blog__title">{lead.title}</h3>
              {lead.excerpt && <p className="t4-blog__excerpt">{lead.excerpt}</p>}
              {lead.url && (
                <ArrowLink href={lead.url} dark stretch>
                  Read more<span className="sr-only">: {lead.title}</span>
                </ArrowLink>
              )}
            </div>
          </article>

          {rest.length > 0 && (
            <ul data-t4-reveal="stagger" className="t4-blog__list">
              {rest.slice(0, 3).map((article) => (
                <li key={article.id} className="t4-tile">
                  <div className="t4-tile__thumb">
                    <Thumb article={article} sizes="120px" icon="BookOpen" />
                  </div>
                  <div className="t4-tile__body">
                    <Meta article={article} />
                    <h3 className="t4-tile__title">
                      {article.url ? (
                        <a href={article.url} className="t4-stretch">
                          {article.title}
                        </a>
                      ) : (
                        article.title
                      )}
                    </h3>
                  </div>
                  {article.url && <Icon name="ArrowRight" size={20} className="t4-tile__go" />}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
