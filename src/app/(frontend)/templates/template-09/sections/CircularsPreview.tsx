import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import Reveal from '../motion/Reveal'
import { ButtonLink, Icon, SectionTitle } from '../ui'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/** Home-page section with the most recent documents from the Circulars page. Nothing when the page has none. */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 4)
  if (!documents.length) return null

  return (
    <section className="t9-section t9-alt">
      <div className="t9-wrap">
        <SectionTitle
          heading="Latest circulars"
          action={
            <ButtonLink href={`/goa/${CIRCULARS_SLUG}`} variant="secondary">
              All circulars
            </ButtonLink>
          }
        />
        <Reveal as="ul" stagger className={`t9-sheets t9-cols--${documents.length}`}>
          {documents.map((doc) => (
            <li key={doc.id} className="t9-sheet t9-cut">
              <span className="t9-sq" aria-hidden="true">
                <Icon name="ArrowUpRight" size={20} />
              </span>
              <p className="t9-meta">
                {doc.badge && <span className="t9-tag">{doc.badge}</span>}
                {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
              </p>
              <h3 className="t9-sheet__title">
                <a
                  href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                  className="t9-stretch"
                  {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {doc.title}
                  {doc.file && <span className="sr-only"> (opens the file in a new tab)</span>}
                </a>
              </h3>
              {doc.file?.uploadedAt && (
                <time className="t9-sheet__date" dateTime={doc.file.uploadedAt}>
                  {formatDate(doc.file.uploadedAt)}
                </time>
              )}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
