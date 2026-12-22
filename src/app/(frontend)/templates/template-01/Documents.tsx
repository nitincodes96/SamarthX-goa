'use client'

import React, { useState } from 'react'
import Icon from './icons'
import Reveal from './Reveal'
import Parallax from './Parallax'
import Dialog from './Dialog'
import { DotGrid } from './Decor'

const fileOf = (doc: any) =>
  typeof doc.file === 'object' && doc.file?.url
    ? { url: doc.file.url as string, name: (doc.file.filename as string) || `${doc.title}.pdf` }
    : null

export default function Documents(block: any) {
  const [open, setOpen] = useState<number | null>(null)
  if (!block.documents?.length) return null

  const active = open === null ? null : block.documents[open]
  const activeFile = active && fileOf(active)
  const accent = block.accentColor ? { '--ed-ink': block.accentColor } : {}

  return (
    <section
      className="ed-docs"
      style={
        { backgroundColor: block.backgroundColor || undefined, ...accent } as React.CSSProperties
      }
    >
      <Parallax className="ed-docs__dots" speed={-0.12} decorative>
        <DotGrid cols={5} rows={6} />
      </Parallax>
      <div className="ed-container">
        {(block.sectionHeading || block.sectionDescription) && (
          <Reveal className={`ed-head ed-head--${block.headingAlignment || 'center'}`}>
            {block.sectionHeading && <h2 className="ed-h ed-h--h1">{block.sectionHeading}</h2>}
            {block.sectionDescription && (
              <p className="ed-head__text">{block.sectionDescription}</p>
            )}
          </Reveal>
        )}

        <ul className={`ed-docs__list ${block.columns === '2' ? 'ed-docs__list--two' : ''}`}>
          {block.documents.map((doc: any, i: number) => {
            const file = fileOf(doc)
            return (
              <li key={doc.id || i}>
                <Reveal delay={Math.min(i, 5) * 80} className="ed-full">
                  <article className="ed-doc">
                    <span className="ed-doc__icon">
                      <Icon name={doc.icon || 'FileText'} size={30} />
                    </span>
                    <div className="ed-doc__body">
                      <h3>
                        {doc.title}
                        {doc.badge && <span className="ed-tag">{doc.badge}</span>}
                      </h3>
                      {doc.description?.trim() && <p>{doc.description}</p>}
                    </div>
                    {file && (
                      <div className="ed-doc__actions">
                        {block.enableView !== false && (
                          <button
                            type="button"
                            className="ed-btn ed-btn--sm"
                            onClick={() => setOpen(i)}
                          >
                            <Icon name="Eye" size={18} />
                            View<span className="sr-only"> {doc.title}</span>
                          </button>
                        )}
                        {block.enableDownload !== false && (
                          <a
                            href={file.url}
                            download={file.name}
                            className="ed-btn ed-btn--sm ed-btn--outline"
                          >
                            <Icon name="Download" size={18} />
                            Download<span className="sr-only"> {doc.title}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      {active && activeFile && (
        <Dialog label={active.title} onClose={() => setOpen(null)} className="ed-dialog--doc">
          <header className="ed-dialog__bar">
            <h3>{active.title}</h3>
            {block.enableDownload !== false && (
              <a href={activeFile.url} download={activeFile.name} className="ed-btn ed-btn--sm">
                <Icon name="Download" size={18} />
                Download
              </a>
            )}
            <button
              type="button"
              className="ed-dialog__close"
              onClick={() => setOpen(null)}
              aria-label="Close"
            >
              <Icon name="X" size={20} />
            </button>
          </header>
          <iframe src={`${activeFile.url}#view=FitH`} title={active.title} />
        </Dialog>
      )}
    </section>
  )
}
