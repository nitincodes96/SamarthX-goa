import React from 'react'
import { getPageDocuments, getPublishedPage } from '../../shared/cms'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import { formatDate } from '../../shared/media'
import { Pinboard } from '../Decor'
import { Btn, Icon, Label, SectionHead } from '../ui'

const SLUG = 'circulars'

/** Home page: the three newest documents of the Circulars page as rows on a cream panel beside a drawn pinboard, titled by that page. */
export default async function CircularsPreview() {
  const [page, all] = await Promise.all([getPublishedPage(SLUG), getPageDocuments(SLUG)])
  const documents = latestFirst(all).slice(0, 3)
  if (!page || !documents.length) return null
  const href = `/goa/${SLUG}`

  return (
    <section className="t4-section">
      <div className="t4-wrap">
        <div className="t4-board t4-board--drawn">
          <Pinboard />
          <div className="t4-board__main">
          <SectionHead heading={page.title} action={<Btn href={href} variant="soft" icon="ArrowRight">View all</Btn>} />
          <ul data-t4-reveal="stagger" className="t4-board__list">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.file?.url || href}
                  className="t4-board__row"
                  {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="t4-dot t4-dot--sm">
                    <Icon name={doc.icon || 'FileText'} size={18} />
                  </span>
                  <span className="t4-board__title">{doc.title}</span>
                  <span className="t4-meta">
                    {doc.badge && <Label>{doc.badge}</Label>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                  <Icon name="ArrowRight" size={18} className="t4-board__go" />
                  {doc.file && <span className="sr-only">(opens the file in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
