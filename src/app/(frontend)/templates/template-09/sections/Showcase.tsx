'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Steps } from '../Decor'
import Reveal from '../motion/Reveal'

export interface Shot {
  key: string
  media: MediaInfo
  title?: string | null
  caption?: string | null
}

/**
 * Screenshot gallery on the brand colour: the heading on the left, each image whole
 * on its own white card with its caption. Images open full size when the block allows it.
 */
export default function Showcase({ heading, description, shots, zoomable }: {
  heading?: string | null
  description?: string | null
  shots: Shot[]
  zoomable: boolean
}) {
  const [open, setOpen] = useState<number | null>(null)
  const active = open === null ? null : shots[open]
  const titled = Boolean(heading?.trim() || description?.trim())

  return (
    <section className="t9-section t9-ink">
      <Steps />
      <div className={`t9-wrap t9-showcase ${titled ? '' : 't9-showcase--bare'}`}>
        {titled && (
          <div className="t9-title t9-title--stack">
            {heading && <h2 className="t9-h t9-h--h2">{heading}</h2>}
            {description && <p className="t9-lead">{description}</p>}
          </div>
        )}

        <Reveal as="ul" stagger className={`t9-shots t9-cols--${Math.min(shots.length, 3)}`}>
          {shots.map((shot, i) => {
            const image = (
              <Image src={shot.media.url} alt={shot.media.alt} fill sizes="(min-width: 1024px) 28vw, 80vw" className="t9-contain" />
            )
            return (
              <li key={shot.key}>
                <div className="t9-shot t9-cut">
                  {zoomable ? (
                    <button
                      type="button"
                      className="t9-shot__view"
                      onClick={() => setOpen(i)}
                      aria-label={`Enlarge image: ${shot.media.alt}`}
                    >
                      {image}
                    </button>
                  ) : (
                    <div className="t9-shot__view">{image}</div>
                  )}
                  {zoomable && (
                    <span className="t9-sq" aria-hidden="true">
                      <Icon name="ZoomIn" size={20} />
                    </span>
                  )}
                  {(shot.title?.trim() || shot.caption?.trim()) && (
                    <div className="t9-shot__text">
                      {shot.title?.trim() && <h3>{shot.title.trim()}</h3>}
                      {shot.caption?.trim() && <p>{shot.caption.trim()}</p>}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </Reveal>
      </div>

      {active && (
        <Dialog label={active.media.alt} onClose={() => setOpen(null)} baseClass="t9-dialog" className="t9-dialog--image">
          <button type="button" className="t9-icon-btn t9-icon-btn--solid t9-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image
            src={active.media.url}
            alt={active.media.alt}
            width={active.media.width || 1200}
            height={active.media.height || 800}
            sizes="90vw"
          />
          {(active.title || active.caption) && (
            <p className="t9-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
