import React from 'react'
import { getArticles } from '../../shared/articles'
import Climb from '../motion/Climb'
import { PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import ArticleCard from './ArticleCard'

const SHOWN = 3

/** The latest news as a row of cards on the grey band. */
export default async function NewsFront(block: BlockOf<'newsUpdates'>) {
  const articles = (await getArticles('news', block)).slice(0, SHOWN)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t7-section t7-alt">
      <div className="t7-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/news'} variant="secondary">
              {link?.label || 'All news'}
            </PillLink>
          }
        />
        <Climb className={`t7-cards t7-cols--${articles.length}`} step={64}>
          {articles.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} icon="Newspaper" wide={articles.length === 1} />
            </li>
          ))}
        </Climb>
      </div>
    </section>
  )
}
