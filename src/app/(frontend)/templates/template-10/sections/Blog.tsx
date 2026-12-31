import React from 'react'
import { getArticles } from '../../shared/articles'
import Reveal from '../motion/Reveal'
import { ButtonLink, SectionTitle } from '../ui'
import type { BlockOf } from '../types'
import Story from './Story'

const SHOWN = 3

/** The latest stories in one row. */
export default async function Blog(block: BlockOf<'blogPosts'>) {
  const articles = (await getArticles('blogs', block)).slice(0, SHOWN)
  if (!articles.length) return null
  const link = block.bottomLink?.enabled && block.bottomLink.url ? block.bottomLink : null

  return (
    <section className="t10-section">
      <div className="t10-wrap">
        <SectionTitle
          heading={block.sectionHeading}
          description={block.sectionDescription}
          action={
            <ButtonLink href={link?.url || '/blogs'} variant="secondary">
              {link?.label || 'All stories'}
            </ButtonLink>
          }
        />
        <Reveal as="ul" stagger className={`t10-cards t10-cols--${articles.length}`}>
          {articles.map((article) => (
            <li key={article.id}>
              <Story article={article} icon="BookOpen" />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
