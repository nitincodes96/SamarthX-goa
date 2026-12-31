'use client'

import React, { useState } from 'react'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { CmsDocument } from '../../shared/cms'
import { fileFormat } from '../../shared/archive-utils'

/**
 * Previews a circular in a modal: PDFs in the browser's viewer, images inline.
 * Shows a loading state until the preview is ready, and always offers "Open in
 * new tab" and "Download" in case the browser cannot preview the file.
 */
export default function DocumentViewer({
  doc,
  allowDownload,
  onClose,
}: {
  doc: CmsDocument
  allowDownload: boolean
  onClose: () => void
}) {
  const [loaded, setLoaded] = useState(false)
  const file = doc.file
  if (!file) return null
  const format = fileFormat(file.mimeType, file.filename)
  const previewable = format === 'PDF' || format === 'Image'

  return (
    <Dialog label={doc.title} onClose={onClose} baseClass="t10-dialog" className="t10-dialog--doc">
      <header className="t10-dialog__bar">
        <div className="t10-dialog__title">
          <span className="t10-tag">{format}</span>
          <h2>{doc.title}</h2>
        </div>
        <div className="t10-dialog__actions">
          <a href={file.url} target="_blank" rel="noopener noreferrer" className="t10-icon-btn">
            <Icon name="ExternalLink" size={18} />
            <span className="sr-only">Open in a new tab</span>
          </a>
          {allowDownload && (
            <a href={file.url} download={file.filename} className="t10-icon-btn">
              <Icon name="Download" size={18} />
              <span className="sr-only">Download</span>
            </a>
          )}
          <button type="button" className="t10-icon-btn t10-icon-btn--solid" onClick={onClose}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close preview</span>
          </button>
        </div>
      </header>

      <div className="t10-dialog__stage" data-lenis-prevent>
        {previewable && !loaded && (
          <div className="t10-dialog__loading" role="status">
            <span className="t10-spinner" aria-hidden="true" />
            Loading preview…
          </div>
        )}
        {format === 'PDF' && (
          <iframe src={`${file.url}#view=FitH`} title={doc.title} onLoad={() => setLoaded(true)} />
        )}
        {format === 'Image' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt={doc.title} onLoad={() => setLoaded(true)} />
        )}
        {!previewable && (
          <div className="t10-empty">
            <Icon name="FileText" size={40} />
            <p>This file type can’t be previewed in the browser.</p>
            <a href={file.url} target="_blank" rel="noopener noreferrer" className="t10-btn t10-btn--primary">
              Open the file
              <Icon name="ArrowUpRight" size={18} />
            </a>
          </div>
        )}
      </div>
    </Dialog>
  )
}
