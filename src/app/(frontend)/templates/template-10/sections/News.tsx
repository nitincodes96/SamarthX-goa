import React from 'react'
import { getArticles, type Article } from '../../shared/articles'
import Reveal from '../motion/Reveal'
import { ButtonLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import Story from './Story'

/** Stories beside the lead one: four fill the grid, else a single row of two. */
const listedOf = (articles: Article[]) => articles.slice(0, articles.length >= 4 ? 4 : 2)

/** The latest news as a large photo story, the next ones in a grid beside it. */
export default async function News(block: BlockOf<'newsUpdates'>) {
  const [lead, ...rest] = await getArticles('news', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const listed = listedOf(rest)

  return (
    <section className="t10-section">
      <div className="t10-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <ButtonLink href={link?.url || '/news'} variant="secondary">
              {link?.label || 'All news'}
            </ButtonLink>
          }
        />
        <div className={`t10-news ${listed.length ? '' : 't10-news--solo'}`}>
          <Reveal>
            <Story article={lead} icon="Newspaper" variant="lead" />
          </Reveal>
          {listed.length > 0 && (
            <Reveal as="ul" stagger className={`t10-news__grid ${listed.length === 1 ? 't10-news__grid--one' : ''}`}>
              {listed.map((article) => (
                <li key={article.id}>
                  <Story article={article} icon="Newspaper" variant="small" />
                </li>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
