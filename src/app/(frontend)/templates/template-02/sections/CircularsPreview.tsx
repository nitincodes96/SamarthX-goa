import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import Reveal from '../motion/Reveal'
import { Icon, PillLink, SectionTitle } from '../ui'
import { fileFormat, latestFirst } from '../../shared/archive-utils'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/**
 * Home-page band with the most recent documents from the Circulars page, as
 * bordered rows. Nothing when the page has none.
 */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 3)
  if (!documents.length) return null

  return (
    <section className="t2-section t2-section--tight">
      <div className="t2-wrap t2-notices">
        <SectionTitle
          tagline="Notice board"
          heading="Latest circulars"
          action={
            <PillLink href={`/goa/${CIRCULARS_SLUG}`} variant="secondary">
              All circulars
            </PillLink>
          }
        />
        <Reveal as="ul" stagger className="t2-rows">
          {documents.map((doc) => (
            <li key={doc.id}>
              <a
                href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                className="t2-row"
                {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="t2-circle t2-circle--sm">
                  <Icon name={doc.icon || 'FileText'} size={20} />
                </span>
                <span className="t2-row__body">
                  <span className="t2-row__title">{doc.title}</span>
                  <span className="t2-meta">
                    {doc.badge && <span className="t2-chip-label">{doc.badge}</span>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                </span>
                <span className="t2-row__icon" aria-hidden="true">
                  <Icon name="ArrowUpRight" size={18} />
                </span>
                {doc.file && <span className="sr-only">(opens the file in a new tab)</span>}
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
