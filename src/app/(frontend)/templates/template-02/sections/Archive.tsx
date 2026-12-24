'use client'

import React, { useDeferredValue, useId, useMemo, useState } from 'react'
import Icon from '../../shared/icons'
import { formatDate } from '../../shared/media'
import type { CmsDocument } from '../../shared/cms'
import Reveal from '../motion/Reveal'
import { SectionTitle } from '../ui'
import DocumentViewer from './DocumentViewer'
import { featuredOf, fileFormat, formatBytes, latestFirst, monthKey, monthLabel } from '../../shared/archive-utils'

/** Rows per page: one page of the list fits on one screen. */
const PAGE_SIZE = 6

type Sort = 'latest' | 'oldest'

interface ArchiveProps {
  documents: CmsDocument[]
  heading?: string | null
  description?: string | null
  allowView?: boolean
  allowDownload?: boolean
}

function Actions({ doc, allowView, allowDownload, onView, compact = false }: {
  doc: CmsDocument
  allowView: boolean
  allowDownload: boolean
  onView: () => void
  compact?: boolean
}) {
  if (!doc.file) return <span className="t2-meta">No file attached</span>
  return (
    <div className="t2-doc-actions">
      {allowView && (
        <button type="button" className={`t2-btn t2-btn--secondary ${compact ? 't2-btn--sm' : ''}`} onClick={onView}>
          View<span className="sr-only"> {doc.title}</span>
          <Icon name="Eye" size={16} />
        </button>
      )}
      {allowDownload && (
        <a href={doc.file.url} download={doc.file.filename} className={`t2-btn t2-btn--ghost ${compact ? 't2-btn--sm' : ''}`}>
          Download<span className="sr-only"> {doc.title}</span>
          <Icon name="Download" size={16} />
        </a>
      )}
    </div>
  )
}

function Facts({ doc }: { doc: CmsDocument }) {
  const size = formatBytes(doc.file?.filesize)
  return (
    <p className="t2-meta">
      {doc.badge && <span className="t2-chip-label t2-chip-label--accent">{doc.badge}</span>}
      {doc.file && <span className="t2-chip-label">{fileFormat(doc.file.mimeType, doc.file.filename)}</span>}
      {size && <span>{size}</span>}
    </p>
  )
}

/**
 * The circulars archive: a featured document beside a searchable, filterable
 * list, paged so it stays on one screen. Everything comes from the CMS Document
 * List; filters only offer values that exist in it, and the date shown is the
 * file's upload date, labelled as such.
 */
export default function Archive({ documents, heading, description, allowView = true, allowDownload = true }: ArchiveProps) {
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
      if (search && !`${doc.title} ${doc.description || ''} ${doc.badge || ''}`.toLowerCase().includes(search))
        return false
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

  const showDirectory = documents.length > 1
  const title = heading?.trim()

  return (
    <section className="t2-section t2-archive t2-screen" id="archive" aria-label={title || 'Documents'}>
      <div className="t2-wrap">
        <SectionTitle split tagline="Documents" heading={title} description={description?.trim()} />

        {!featured ? (
          <div className="t2-empty">
            <span className="t2-circle">
              <Icon name="FolderOpen" size={28} />
            </span>
            <h2 className="t2-h t2-h--h3">No circulars published yet</h2>
            <p>New circulars will appear here as soon as they are published.</p>
          </div>
        ) : (
          <div className={`t2-archive__grid ${showDirectory ? '' : 't2-archive__grid--solo'}`}>
            <Reveal as="article" className="t2-featured">
              <span className="t2-featured__file" aria-hidden="true">
                <Icon name={featured.icon || 'FileText'} size={40} />
                {featured.file ? fileFormat(featured.file.mimeType, featured.file.filename) : 'File'}
              </span>
              <div className="t2-featured__body">
                <p className="t2-meta">{showDirectory ? 'Featured' : 'Latest'}</p>
                <h3>{featured.title}</h3>
                {featured.description && <p className="t2-featured__text">{featured.description}</p>}
                {featured.file?.uploadedAt && (
                  <p className="t2-featured__date">
                    Uploaded{' '}
                    <time dateTime={featured.file.uploadedAt}>{formatDate(featured.file.uploadedAt, 'long')}</time>
                  </p>
                )}
                <Facts doc={featured} />
              </div>
              <Actions doc={featured} allowView={allowView} allowDownload={allowDownload} onView={() => setViewing(featured)} />
            </Reveal>

            {showDirectory && (
              <Reveal className="t2-directory" delay={120}>
                <form className="t2-filters" role="search" onSubmit={(e) => e.preventDefault()}>
                  <div className="t2-filters__search">
                    <label htmlFor={`${ids}-q`} className="sr-only">
                      Search circulars
                    </label>
                    <Icon name="Search" size={18} />
                    <input
                      id={`${ids}-q`}
                      type="search"
                      placeholder="Search circulars"
                      value={query}
                      onChange={update(setQuery)}
                    />
                  </div>
                  {options.badges.length > 0 && (
                    <select aria-label="Category" value={badge} onChange={update(setBadge)}>
                      <option value="">All categories</option>
                      {options.badges.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  )}
                  {options.formats.length > 1 && (
                    <select aria-label="File type" value={format} onChange={update(setFormat)}>
                      <option value="">All types</option>
                      {options.formats.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  )}
                  {options.months.length > 1 && (
                    <select aria-label="Uploaded" value={month} onChange={update(setMonth)}>
                      <option value="">Any month</option>
                      {options.months.map((m) => (
                        <option key={m} value={m}>{monthLabel(m)}</option>
                      ))}
                    </select>
                  )}
                  <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                    <option value="latest">Latest first</option>
                    <option value="oldest">Oldest first</option>
                  </select>
                </form>

                <div className="t2-directory__status">
                  <p aria-live="polite">
                    {results.length === documents.length
                      ? `${documents.length} circulars`
                      : `${results.length} of ${documents.length} circulars`}
                  </p>
                  {filtered && (
                    <button type="button" className="t2-link-btn" onClick={reset}>
                      Clear filters
                    </button>
                  )}
                </div>

                {results.length === 0 ? (
                  <div className="t2-empty">
                    <h3 className="t2-h t2-h--h4">No circulars match</h3>
                    <p>Try a different word, or clear the filters to see every circular.</p>
                    <button type="button" className="t2-btn t2-btn--ghost t2-btn--sm" onClick={reset}>
                      Clear filters
                      <Icon name="RotateCcw" size={16} />
                    </button>
                  </div>
                ) : (
                  <ol className="t2-docs">
                    {visible.map((doc) => (
                      <li key={doc.id} className="t2-doc">
                        <p className="t2-doc__date">
                          {doc.file?.uploadedAt ? (
                            <time dateTime={doc.file.uploadedAt}>
                              <strong>
                                {new Date(doc.file.uploadedAt).toLocaleDateString('en-IN', { day: '2-digit', timeZone: 'Asia/Kolkata' })}
                              </strong>
                              {new Date(doc.file.uploadedAt).toLocaleDateString('en-IN', { month: 'short', year: '2-digit', timeZone: 'Asia/Kolkata' })}
                            </time>
                          ) : (
                            <span aria-hidden="true">—</span>
                          )}
                        </p>
                        <div className="t2-doc__main">
                          <h4>{doc.title}</h4>
                          <Facts doc={doc} />
                        </div>
                        <Actions
                          doc={doc}
                          allowView={allowView}
                          allowDownload={allowDownload}
                          onView={() => setViewing(doc)}
                          compact
                        />
                      </li>
                    ))}
                  </ol>
                )}

                {pages > 1 && (
                  <nav className="t2-pager" aria-label="Circulars pages">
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
              </Reveal>
            )}
          </div>
        )}
      </div>

      {viewing && <DocumentViewer doc={viewing} allowDownload={allowDownload} onClose={() => setViewing(null)} />}
    </section>
  )
}
