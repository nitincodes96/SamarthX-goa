import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { DocFlow } from '../Decor'
import Reveal from '../motion/Reveal'
import { Icon, PillLink, SectionTitle } from '../ui'
import { fileFormat, latestFirst } from '../../shared/archive-utils'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/**
 * Home-page band with the most recent documents from the Circulars page: the
 * title and a drawn document stack on the left, the documents as rows on the
 * right. Nothing when the page has none.
 */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 3)
  if (!documents.length) return null

  return (
    <section className="t5-section">
      <div className="t5-wrap t5-notices">
        <div className="t5-notices__side">
          <SectionTitle
            tagline="Circulars"
            heading="Latest circulars"
            action={
              <PillLink href={`/goa/${CIRCULARS_SLUG}`} variant="secondary">
                All circulars
              </PillLink>
            }
          />
          <DocFlow />
        </div>
        <Reveal as="ul" stagger className="t5-rows">
          {documents.map((doc) => (
            <li key={doc.id}>
              <a
                href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                className="t5-row"
                {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="t5-ico t5-ico--sm">
                  <Icon name={doc.icon || 'FileText'} size={20} />
                </span>
                <span className="t5-row__body">
                  <span className="t5-row__title">{doc.title}</span>
                  <span className="t5-meta">
                    {doc.badge && <span className="t5-chip-label">{doc.badge}</span>}
                    {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                    {doc.file?.uploadedAt && (
                      <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                    )}
                  </span>
                </span>
                <span className="t5-row__icon" aria-hidden="true">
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
