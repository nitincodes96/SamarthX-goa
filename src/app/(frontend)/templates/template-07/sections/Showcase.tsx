'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import Climb from '../motion/Climb'

export interface Shot {
  key: string
  media: MediaInfo
  title?: string | null
  caption?: string | null
}

/**
 * Screenshot gallery on the grey band: the heading on the left, each image whole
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
    <section className="t7-section t7-alt">
      <div className={`t7-wrap t7-showcase ${titled ? '' : 't7-showcase--bare'}`}>
        {titled && (
          <div className="t7-title t7-title--stack">
            {heading && <h2 className="t7-h t7-h--h2">{heading}</h2>}
            {description && <p className="t7-lead">{description}</p>}
          </div>
        )}

        <Climb className={`t7-shots t7-cols--${Math.min(shots.length, 3)}`}>
          {shots.map((shot, i) => {
            const image = (
              <Image src={shot.media.url} alt={shot.media.alt} fill sizes="(min-width: 1024px) 28vw, 80vw" className="t7-contain" />
            )
            return (
              <li key={shot.key}>
                <div className="t7-shot">
                  {zoomable ? (
                    <button
                      type="button"
                      className="t7-shot__view"
                      onClick={() => setOpen(i)}
                      aria-label={`Enlarge image: ${shot.media.alt}`}
                    >
                      {image}
                    </button>
                  ) : (
                    <div className="t7-shot__view">{image}</div>
                  )}
                  {(shot.title?.trim() || shot.caption?.trim()) && (
                    <div className="t7-shot__text">
                      {shot.title?.trim() && <h3>{shot.title.trim()}</h3>}
                      {shot.caption?.trim() && <p>{shot.caption.trim()}</p>}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </Climb>
      </div>

      {active && (
        <Dialog label={active.media.alt} onClose={() => setOpen(null)} baseClass="t7-dialog" className="t7-dialog--image">
          <button type="button" className="t7-icon-btn t7-icon-btn--solid t7-dialog__close" onClick={() => setOpen(null)}>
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
            <p className="t7-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
