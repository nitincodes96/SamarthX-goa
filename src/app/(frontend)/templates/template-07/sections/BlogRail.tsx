import React from 'react'
import { getArticles } from '../../shared/articles'
import Climb from '../motion/Climb'
import ScrollVar from '../motion/ScrollVar'
import { PillLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import ArticleCard from './ArticleCard'

const LISTED = 3

/** The latest story as a wide card whose photo opens as it scrolls in, the next ones in a row below. */
export default async function BlogRail(block: BlockOf<'blogPosts'>) {
  const [lead, ...rest] = await getArticles('blogs', block)
  if (!lead) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null
  const listed = rest.slice(0, LISTED)

  return (
    <section className="t7-section t7-alt">
      <div className="t7-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <PillLink href={link?.url || '/blogs'} variant="secondary">
              {link?.label || 'All stories'}
            </PillLink>
          }
        />
        <ScrollVar className="t7-lead-story" start="top 95%" end="top 45%">
          <ArticleCard article={lead} icon="BookOpen" wide />
        </ScrollVar>
        {listed.length > 0 && (
          <Climb className={`t7-cards t7-cols--${listed.length}`}>
            {listed.map((article) => (
              <li key={article.id}>
                <ArticleCard article={article} icon="BookOpen" excerpt={false} />
              </li>
            ))}
          </Climb>
        )}
      </div>
    </section>
  )
}
