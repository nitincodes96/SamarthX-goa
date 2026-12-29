import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import { DeskLamp } from '../Decor'
import { Icon, PillLink, SectionTitle } from '../ui'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/**
 * Home-page panel with the most recent documents from the Circulars page: the
 * title and a desk lamp on the left, the documents on the right. One or two
 * documents sit under the title instead, beside the lamp. Nothing when the page
 * has none.
 */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 4)
  if (!documents.length) return null

  return (
    <section className="t6-section">
      <div className="t6-wrap">
        <div className={`t6-notices ${documents.length < 3 ? 't6-notices--few' : ''}`}>
          <div className="t6-notices__side">
            <SectionTitle
              layout="stack"
              heading="Latest circulars"
              action={<PillLink href={`/goa/${CIRCULARS_SLUG}`}>All circulars</PillLink>}
            />
            <DeskLamp />
          </div>
          <ul className="t6-notices__list">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                  {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="t6-notices__title">{doc.title}</span>
                  <span className="t6-meta">
                    {doc.badge && <span className="t6-tag">{doc.badge}</span>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                  <Icon name="ArrowUpRight" size={22} />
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
