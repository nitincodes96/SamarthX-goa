'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Drift } from '../motion/Parallax'
import Reveal from '../motion/Reveal'
import { Tagline } from '../ui'

export interface Shot {
  key: string
  media: MediaInfo
  title?: string | null
  caption?: string | null
}

/**
 * Screenshot gallery on one screen: heading and captions on the left, the
 * images side by side on soft panels, drifting at different speeds. Images
 * open full size in a lightbox when the block allows it.
 */
export default function AppShowcase({ heading, description, shots, zoomable }: {
  heading?: string | null
  description?: string | null
  shots: Shot[]
  zoomable: boolean
}) {
  const [open, setOpen] = useState<number | null>(null)
  const active = open === null ? null : shots[open]
  const captions = shots.filter((shot) => shot.title?.trim() || shot.caption?.trim())

  return (
    <section className="t2-section t2-screen t2-tint">
      <div className="t2-wrap t2-showcase">
        <Reveal className="t2-showcase__copy">
          <Tagline>Screenshots</Tagline>
          {heading && <h2 className="t2-h t2-h--h2">{heading}</h2>}
          {description && <p className="t2-lead">{description}</p>}
          {captions.length > 0 && (
            <ul className="t2-showcase__captions">
              {captions.map((shot) => (
                <li key={shot.key}>
                  <span className="t2-points__check" aria-hidden="true">
                    <Icon name="Check" size={12} />
                  </span>
                  <span>
                    {shot.title?.trim() && <strong>{shot.title.trim()}</strong>}
                    {shot.caption?.trim() && <span>{shot.caption.trim()}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <div className={`t2-showcase__frames t2-showcase__frames--${Math.min(shots.length, 3)}`}>
          {shots.map((shot, i) => {
            const image = (
              <Image src={shot.media.url} alt={shot.media.alt} fill sizes="(min-width: 1024px) 30vw, 80vw" className="t2-contain" />
            )
            return (
              <Drift key={shot.key} y={i % 2 ? 90 : 30}>
                <Reveal delay={i * 100}>
                  {zoomable ? (
                    <button
                      type="button"
                      className="t2-frame"
                      onClick={() => setOpen(i)}
                      aria-label={`Enlarge image: ${shot.media.alt}`}
                    >
                      {image}
                      <span className="t2-frame__zoom" aria-hidden="true">
                        <Icon name="ZoomIn" size={18} />
                      </span>
                    </button>
                  ) : (
                    <div className="t2-frame">{image}</div>
                  )}
                </Reveal>
              </Drift>
            )
          })}
        </div>
      </div>

      {active && (
        <Dialog label={active.media.alt} onClose={() => setOpen(null)} baseClass="t2-dialog" className="t2-dialog--image">
          <button type="button" className="t2-icon-btn t2-icon-btn--solid t2-dialog__close" onClick={() => setOpen(null)}>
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
            <p className="t2-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </section>
  )
}
