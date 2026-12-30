import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import { Tray } from '../Decor'
import ScrollVar from '../motion/ScrollVar'
import { Icon, PillLink, SectionTitle } from '../ui'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/**
 * Home-page section with the most recent documents from the Circulars page: the
 * title and a document tray on the left, the documents as ruled rows on the
 * right. Nothing when the page has none.
 */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 4)
  if (!documents.length) return null

  return (
    <section className="t7-section">
      <div className="t7-wrap">
        <ScrollVar className="t7-notices" end="top 30%">
          <div className="t7-notices__side">
            <SectionTitle
              layout="stack"
              heading="Latest circulars"
              action={<PillLink href={`/goa/${CIRCULARS_SLUG}`}>All circulars</PillLink>}
            />
            <Tray />
          </div>
          <ScrollVar as="ul" each className="t7-notices__list t7-rules" end="top 55%">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                  {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="t7-notices__title">{doc.title}</span>
                  <span className="t7-meta">
                    {doc.badge && <span className="t7-tag">{doc.badge}</span>}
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
          </ScrollVar>
        </ScrollVar>
      </div>
    </section>
  )
}
