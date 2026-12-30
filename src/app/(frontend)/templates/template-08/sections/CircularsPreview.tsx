import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import ScrollVar from '../motion/ScrollVar'
import { ButtonLink, Icon, SectionTitle } from '../ui'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/** Home-page section with the most recent documents from the Circulars page. Nothing when the page has none. */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 4)
  if (!documents.length) return null

  return (
    <section className="t8-section t8-alt">
      <div className="t8-wrap t8-bulletin">
        <SectionTitle
          layout="stack"
          heading="Latest circulars"
          action={<ButtonLink href={`/goa/${CIRCULARS_SLUG}`}>All circulars</ButtonLink>}
        />
        <ScrollVar as="ul" each className="t8-bulletin__list t8-rules" end="top 60%">
          {documents.map((doc) => (
            <li key={doc.id}>
              <a
                href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="t8-bulletin__text">
                  <span className="t8-bulletin__title">{doc.title}</span>
                  <span className="t8-meta">
                    {doc.badge && <span className="t8-tag">{doc.badge}</span>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                </span>
                <span className="t8-tile">
                  <Icon name="ArrowUpRight" size={22} />
                </span>
                {doc.file && <span className="sr-only">(opens the file in a new tab)</span>}
              </a>
            </li>
          ))}
        </ScrollVar>
      </div>
    </section>
  )
}
