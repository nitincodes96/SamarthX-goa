'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Rings } from '../Decor'
import Aura from '../motion/Aura'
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
export default function Showcase({
  heading,
  description,
  shots,
  zoomable,
}: {
  heading?: string | null
  description?: string | null
  shots: Shot[]
  zoomable: boolean
}) {
  const [open, setOpen] = useState<number | null>(null)
  const active = open === null ? null : shots[open]
  const titled = Boolean(heading?.trim() || description?.trim())

  return (
    <section className="t10-section t10-ink">
      <Aura />
      <div className={`t10-wrap t10-showcase ${titled ? '' : 't10-showcase--bare'}`}>
        {titled && (
          <div className="t10-title t10-title--stack">
            {heading && <h2 className="t10-h t10-h--h2">{heading}</h2>}
            {description && <p className="t10-lead">{description}</p>}
          </div>
        )}

        <div className="t10-showcase__shots">
          <Rings />
          <Reveal as="ul" stagger className={`t10-shots t10-cols--${Math.min(shots.length, 3)}`}>
            {shots.map((shot, i) => {
              const image = (
                <Image
                  src={shot.media.url}
                  alt={shot.media.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 80vw"
                  className="t10-contain"
                />
              )
              return (
                <li key={shot.key}>
                  <div className="t10-shot">
                    {zoomable ? (
                      <button
                        type="button"
                        className="t10-shot__view"
                        onClick={() => setOpen(i)}
                        aria-label={`Enlarge image: ${shot.media.alt}`}
                      >
                        {image}
                      </button>
                    ) : (
                      <div className="t10-shot__view">{image}</div>
                    )}
                    {(shot.title?.trim() || shot.caption?.trim()) && (
                      <div className="t10-shot__text">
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
      </div>

      {active && (
        <Dialog
          label={active.media.alt}
          onClose={() => setOpen(null)}
          baseClass="t10-dialog"
          className="t10-dialog--image"
        >
          <button
            type="button"
            className="t10-icon-btn t10-icon-btn--solid t10-dialog__close"
            onClick={() => setOpen(null)}
          >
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
            <p className="t10-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
