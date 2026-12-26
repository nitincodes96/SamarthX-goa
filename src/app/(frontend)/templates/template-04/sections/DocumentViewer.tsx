'use client'

import React, { useState } from 'react'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { CmsDocument } from '../../shared/cms'
import { fileFormat } from '../../shared/archive-utils'

/** Previews a document in a modal (PDFs and images), with open-in-tab and download always offered. */
export default function DocumentViewer({ doc, allowDownload, onClose }: {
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
    <Dialog label={doc.title} onClose={onClose} baseClass="t4-dialog" className="t4-dialog--doc">
      <header className="t4-dialog__bar">
        <div className="t4-dialog__title">
          <span className="t4-label t4-label--info">{format}</span>
          <h2>{doc.title}</h2>
        </div>
        <div className="t4-dialog__actions">
          <a href={file.url} target="_blank" rel="noopener noreferrer" className="t4-icon-btn">
            <Icon name="ExternalLink" size={18} />
            <span className="sr-only">Open in a new tab</span>
          </a>
          {allowDownload && (
            <a href={file.url} download={file.filename} className="t4-icon-btn">
              <Icon name="Download" size={18} />
              <span className="sr-only">Download</span>
            </a>
          )}
          <button type="button" className="t4-icon-btn t4-icon-btn--solid" onClick={onClose}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close preview</span>
          </button>
        </div>
      </header>

      <div className="t4-dialog__stage">
        {previewable && !loaded && (
          <div className="t4-dialog__loading" role="status">
            <span className="t4-spinner" aria-hidden="true" />
            Loading preview…
          </div>
        )}
        {format === 'PDF' && <iframe src={`${file.url}#view=FitH`} title={doc.title} onLoad={() => setLoaded(true)} />}
        {format === 'Image' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={file.url} alt={doc.title} onLoad={() => setLoaded(true)} />
        )}
        {!previewable && (
          <div className="t4-empty">
            <Icon name="FileText" size={40} />
            <p>This file type can’t be previewed in the browser.</p>
            <a href={file.url} target="_blank" rel="noopener noreferrer" className="t4-btn t4-btn--primary">
              <span>Open the file</span>
            </a>
          </div>
        )}
      </div>
    </Dialog>
  )
}
