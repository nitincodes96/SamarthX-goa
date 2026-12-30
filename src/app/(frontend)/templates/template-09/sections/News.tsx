import React from 'react'
import { getArticles } from '../../shared/articles'
import Reveal from '../motion/Reveal'
import { ButtonLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import Story from './Story'

const LISTED = 3

/** The latest news as a large photo story, the next ones listed beside it. */
export default async function News(block: BlockOf<'newsUpdates'>) {
  const [lead, ...rest] = await getArticles('news', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const listed = rest.slice(0, LISTED)

  return (
    <section className="t9-section">
      <div className="t9-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <ButtonLink href={link?.url || '/news'} variant="secondary">
              {link?.label || 'All news'}
            </ButtonLink>
          }
        />
        <div className={`t9-news ${listed.length ? '' : 't9-news--solo'}`}>
          <Reveal>
            <Story article={lead} icon="Newspaper" variant="lead" />
          </Reveal>
          {listed.length > 0 && (
            <Reveal as="ul" stagger className="t9-news__list">
              {listed.map((article) => (
                <li key={article.id}>
                  <Story article={article} icon="Newspaper" variant="side" />
                </li>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
