'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { DepthCard } from '../motion/Parallax'

export interface Shot {
  key: string
  media: MediaInfo
  title?: string | null
  caption?: string | null
}

/**
 * Screenshot gallery on a warm panel: the heading on the left, each image whole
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
    <section className="t6-section t6-warm">
      <div className={`t6-wrap t6-showcase ${titled ? '' : 't6-showcase--bare'}`}>
        {titled && (
          <div className="t6-title t6-title--stack">
            {heading && <h2 className="t6-h t6-h--h2">{heading}</h2>}
            {description && <p className="t6-lead">{description}</p>}
          </div>
        )}

        <ul className={`t6-shots t6-cols--${Math.min(shots.length, 3)}`}>
          {shots.map((shot, i) => {
            const image = (
              <Image src={shot.media.url} alt={shot.media.alt} fill sizes="(min-width: 1024px) 28vw, 80vw" className="t6-contain" />
            )
            return (
              <li key={shot.key}>
                <DepthCard y={i % 2 ? 36 : 8} className="t6-shot">
                  {zoomable ? (
                    <button
                      type="button"
                      className="t6-shot__view"
                      onClick={() => setOpen(i)}
                      aria-label={`Enlarge image: ${shot.media.alt}`}
                    >
                      {image}
                    </button>
                  ) : (
                    <div className="t6-shot__view">{image}</div>
                  )}
                  {(shot.title?.trim() || shot.caption?.trim()) && (
                    <div className="t6-shot__text">
                      {shot.title?.trim() && <h3>{shot.title.trim()}</h3>}
                      {shot.caption?.trim() && <p>{shot.caption.trim()}</p>}
                    </div>
                  )}
                </DepthCard>
              </li>
            )
          })}
        </ul>
      </div>

      {active && (
        <Dialog label={active.media.alt} onClose={() => setOpen(null)} baseClass="t6-dialog" className="t6-dialog--image">
          <button type="button" className="t6-icon-btn t6-icon-btn--solid t6-dialog__close" onClick={() => setOpen(null)}>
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
            <p className="t6-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
