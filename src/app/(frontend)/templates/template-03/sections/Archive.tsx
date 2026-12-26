'use client'

import React, { useDeferredValue, useId, useMemo, useState } from 'react'
import Icon from '../../shared/icons'
import { formatDate } from '../../shared/media'
import type { CmsDocument } from '../../shared/cms'
import { featuredOf, fileFormat, formatBytes, latestFirst, monthKey, monthLabel } from '../../shared/archive-utils'
import DocumentViewer from './DocumentViewer'
import { EmptyShapes } from '../Decor'

const PAGE_SIZE = 8

type Sort = 'latest' | 'oldest'

function Actions({ doc, allowView, allowDownload, onView, dark = false }: {
  doc: CmsDocument
  allowView: boolean
  allowDownload: boolean
  onView: () => void
  dark?: boolean
}) {
  if (!doc.file) return <span className="t3-meta">No file attached</span>
  return (
    <div className="t3-doc-actions">
      {allowView && (
        <button type="button" className={`t3-btn t3-btn--sm ${dark ? 't3-btn--cta' : 't3-btn--primary'}`} onClick={onView}>
          <span>
            View<span className="sr-only"> {doc.title}</span>
          </span>
        </button>
      )}
      {allowDownload && (
        <a href={doc.file.url} download={doc.file.filename} className={`t3-btn t3-btn--sm ${dark ? 't3-btn--outline' : 't3-btn--soft'}`}>
          <Icon name="Download" size={16} />
          <span>
            Download<span className="sr-only"> {doc.title}</span>
          </span>
        </a>
      )}
    </div>
  )
}

function Facts({ doc, dark = false }: { doc: CmsDocument; dark?: boolean }) {
  const size = formatBytes(doc.file?.filesize)
  return (
    <p className="t3-meta">
      {doc.badge && <span className={`t3-label ${dark ? 't3-label--accent' : 't3-label--info'}`}>{doc.badge}</span>}
      {doc.file && <span>{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
      {size && <span>{size}</span>}
    </p>
  )
}

/**
 * Documents: the featured one on a navy block, then a filter bar and a ruled
 * list, paged. Filters offer only values present in the CMS list; the date is
 * the file's upload date.
 */
export default function Archive({ documents, heading, description, allowView = true, allowDownload = true }: {
  documents: CmsDocument[]
  heading?: string | null
  description?: string | null
  allowView?: boolean
  allowDownload?: boolean
}) {
  const ids = useId()
  const [query, setQuery] = useState('')
  const [format, setFormat] = useState('')
  const [badge, setBadge] = useState('')
  const [month, setMonth] = useState('')
  const [sort, setSort] = useState<Sort>('latest')
  const [page, setPage] = useState(0)
  const [viewing, setViewing] = useState<CmsDocument | null>(null)
  const search = useDeferredValue(query.trim().toLowerCase())
  const featured = featuredOf(documents)

  const options = useMemo(() => {
    const formats = new Set<string>()
    const badges = new Set<string>()
    const months = new Set<string>()
    for (const doc of documents) {
      if (doc.file) formats.add(fileFormat(doc.file.mimeType, doc.file.filename))
      if (doc.badge) badges.add(doc.badge)
      const key = monthKey(doc.file?.uploadedAt)
      if (key) months.add(key)
    }
    return { formats: [...formats].sort(), badges: [...badges].sort(), months: [...months].sort().reverse() }
  }, [documents])

  const results = useMemo(() => {
    const ordered = latestFirst(documents)
    if (sort === 'oldest') ordered.reverse()
    return ordered.filter((doc) => {
      if (search && !`${doc.title} ${doc.description || ''} ${doc.badge || ''}`.toLowerCase().includes(search)) return false
      if (format && (!doc.file || fileFormat(doc.file.mimeType, doc.file.filename) !== format)) return false
      if (badge && doc.badge !== badge) return false
      if (month && monthKey(doc.file?.uploadedAt) !== month) return false
      return true
    })
  }, [documents, search, format, badge, month, sort])

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE))
  const current = Math.min(page, pages - 1)
  const visible = results.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE)
  const filtered = Boolean(search || format || badge || month)

  const update = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    set(e.target.value)
    setPage(0)
  }
  const reset = () => {
    setQuery('')
    setFormat('')
    setBadge('')
    setMonth('')
    setPage(0)
  }

  const title = heading?.trim()

  return (
    <section className="t3-section" id="archive" aria-label={title || 'Documents'}>
      <div className="t3-wrap">
        {(title || description?.trim()) && (
          <header className="t3-head t3-head--split">
            {title && <h2 className="t3-h t3-h--section">{title}</h2>}
            {description?.trim() && (
              <div className="t3-head__aside">
                <p className="t3-lead">{description.trim()}</p>
              </div>
            )}
          </header>
        )}

        {!featured ? (
          <div className="t3-empty">
            <EmptyShapes />
            <h3 className="t3-h t3-h--card">No documents published yet</h3>
            <p>New documents will appear here as soon as they are published.</p>
          </div>
        ) : (
          <>
            <article className="t3-featured t3-navy">
              <span className="t3-featured__file" aria-hidden="true">
                <Icon name={featured.icon || 'FileText'} size={32} />
                {featured.file ? fileFormat(featured.file.mimeType, featured.file.filename) : 'File'}
              </span>
              <div className="t3-featured__body">
                <Facts doc={featured} dark />
                <h3 className="t3-featured__title">{featured.title}</h3>
                {featured.description && <p className="t3-featured__text">{featured.description}</p>}
                {featured.file?.uploadedAt && (
                  <p className="t3-featured__date">
                    Uploaded <time dateTime={featured.file.uploadedAt}>{formatDate(featured.file.uploadedAt, 'long')}</time>
                  </p>
                )}
              </div>
              <Actions doc={featured} allowView={allowView} allowDownload={allowDownload} onView={() => setViewing(featured)} dark />
            </article>

            {documents.length > 1 && (
              <div className="t3-directory">
                <form className="t3-filters" role="search" onSubmit={(e) => e.preventDefault()}>
                  <div className="t3-filters__search">
                    <label htmlFor={`${ids}-q`} className="sr-only">
                      Search documents
                    </label>
                    <Icon name="Search" size={18} />
                    <input id={`${ids}-q`} type="search" placeholder="Search" value={query} onChange={update(setQuery)} />
                  </div>
                  {options.badges.length > 0 && (
                    <select aria-label="Category" value={badge} onChange={update(setBadge)}>
                      <option value="">All categories</option>
                      {options.badges.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  )}
                  {options.formats.length > 1 && (
                    <select aria-label="File type" value={format} onChange={update(setFormat)}>
                      <option value="">All types</option>
                      {options.formats.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  )}
                  {options.months.length > 1 && (
                    <select aria-label="Uploaded" value={month} onChange={update(setMonth)}>
                      <option value="">Any month</option>
                      {options.months.map((m) => (
                        <option key={m} value={m}>
                          {monthLabel(m)}
                        </option>
                      ))}
                    </select>
                  )}
                  <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                    <option value="latest">Latest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </form>

                <div className="t3-directory__status">
                  <p aria-live="polite">
                    {results.length === documents.length
                      ? `${documents.length} documents`
                      : `${results.length} of ${documents.length} documents`}
                  </p>
                  {filtered && (
                    <button type="button" className="t3-link-btn" onClick={reset}>
                      Clear filters
                    </button>
                  )}
                </div>

                {results.length === 0 ? (
                  <div className="t3-empty">
                    <EmptyShapes />
                    <h3 className="t3-h t3-h--card">Nothing matches</h3>
                    <p>Try a different word, or clear the filters.</p>
                  </div>
                ) : (
                  <ol className="t3-docs">
                    {visible.map((doc) => (
                      <li key={doc.id} className="t3-doc">
                        <p className="t3-doc__date">
                          {doc.file?.uploadedAt ? (
                            <time dateTime={doc.file.uploadedAt}>{formatDate(doc.file.uploadedAt)}</time>
                          ) : (
                            <span aria-hidden="true">—</span>
                          )}
                        </p>
                        <div className="t3-doc__main">
                          <h4>{doc.title}</h4>
                          <Facts doc={doc} />
                        </div>
                        <Actions doc={doc} allowView={allowView} allowDownload={allowDownload} onView={() => setViewing(doc)} />
                      </li>
                    ))}
                  </ol>
                )}

                {pages > 1 && (
                  <nav className="t3-pager" aria-label="Pages">
                    <button type="button" onClick={() => setPage(current - 1)} disabled={current === 0} aria-label="Previous page">
                      <Icon name="ArrowLeft" size={18} />
                    </button>
                    <span>
                      Page {current + 1} of {pages}
                    </span>
                    <button type="button" onClick={() => setPage(current + 1)} disabled={current >= pages - 1} aria-label="Next page">
                      <Icon name="ArrowRight" size={18} />
                    </button>
                  </nav>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {viewing && <DocumentViewer doc={viewing} allowDownload={allowDownload} onClose={() => setViewing(null)} />}
    </section>
  )
}
