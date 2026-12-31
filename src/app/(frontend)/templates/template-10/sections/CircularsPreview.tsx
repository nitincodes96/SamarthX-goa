import React from 'react'
import { getPageDocuments } from '../../shared/cms'
import { formatDate } from '../../shared/media'
import { fileFormat, latestFirst } from '../../shared/archive-utils'
import Aura from '../motion/Aura'
import Reveal from '../motion/Reveal'
import { ButtonLink, Icon, SectionTitle } from '../ui'

/** Where the circulars live; the preview links there and reads its documents. */
export const CIRCULARS_SLUG = 'circulars'

/** Home-page section with the most recent documents from the Circulars page. Nothing when the page has none. */
export default async function CircularsPreview() {
  const documents = latestFirst(await getPageDocuments(CIRCULARS_SLUG)).slice(0, 4)
  if (!documents.length) return null

  return (
    <section className="t10-section t10-alt">
      <Aura className="t10-aura--quiet t10-aura--flip" />
      <div className="t10-wrap">
        <SectionTitle layout="center" heading="Latest circulars" />
        <Reveal as="ul" stagger className="t10-bulletin">
          {documents.map((doc) => (
            <li key={doc.id}>
              <span className="t10-bulletin__icon" aria-hidden="true">
                <Icon name="FileText" size={22} />
              </span>
              <div>
                <h3>
                  <a
                    href={doc.file?.url || `/goa/${CIRCULARS_SLUG}`}
                    className="t10-stretch"
                    {...(doc.file ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {doc.title}
                    {doc.file && <span className="sr-only"> (opens the file in a new tab)</span>}
                  </a>
                </h3>
                <p className="t10-meta">
                  {doc.badge && <span className="t10-tag">{doc.badge}</span>}
                  {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
                  {doc.file?.uploadedAt && (
                    <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                  )}
                </p>
              </div>
              <span className="t10-dot" aria-hidden="true">
                <Icon name="ArrowUpRight" size={18} />
              </span>
            </li>
          ))}
        </Reveal>
        <div className="t10-more">
          <ButtonLink href={`/goa/${CIRCULARS_SLUG}`}>All circulars</ButtonLink>
        </div>
      </div>
    </section>
  )
}
