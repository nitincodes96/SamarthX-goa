import React from 'react'
import { getPageDocuments, getPublishedPage } from '../../shared/cms'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import { formatDate } from '../../shared/media'
import { Btn, Icon, Label, SectionHead } from '../ui'

const SLUG = 'circulars'

/** Home page: the three newest documents of the Circulars page as rows on a surface card, titled by that page. */
export default async function CircularsPreview() {
  const [page, all] = await Promise.all([getPublishedPage(SLUG), getPageDocuments(SLUG)])
  const documents = latestFirst(all).slice(0, 3)
  if (!page || !documents.length) return null
  const href = `/goa/${SLUG}`

  return (
    <section className="t3-section t3-section--flush">
      <div className="t3-wrap">
        <div className="t3-board">
          <SectionHead heading={page.title} action={<Btn href={href}>View all</Btn>} />
          <ul data-t3-reveal="stagger" className="t3-board__list">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.file?.url || href}
                  className="t3-board__row"
                  {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="t3-square t3-square--sm">
                    <Icon name={doc.icon || 'FileText'} size={18} />
                  </span>
                  <span className="t3-board__title">{doc.title}</span>
                  <span className="t3-meta">
                    {doc.badge && <Label>{doc.badge}</Label>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                  <Icon name="ArrowUpRight" size={18} className="t3-board__go" />
                  {doc.file && <span className="sr-only">(opens the file in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
