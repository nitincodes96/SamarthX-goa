'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import { ratioOf, type MediaInfo } from '../../shared/media'

export interface StageImage extends MediaInfo {
  key: string
}

/**
 * The hero's CMS images on a white panel, one at a time and always whole. The bars
 * or the accent arrow bring in the next one behind a stepped edge; the image opens full size.
 */
export default function HeroStage({ images }: { images: StageImage[] }) {
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState(false)
  const active = images[current]
  const ratio = Math.max(...images.map(ratioOf))

  return (
    <div
      className={`t9-stage ${images.length > 1 ? '' : 't9-stage--single'}`}
      style={{ '--ratio': ratio } as React.CSSProperties}
    >
      <ul className="t9-stage__frame">
        {images.map((image, i) => (
          <li key={image.key} className={i === current ? 'is-active' : ''}>
            <button
              type="button"
              tabIndex={i === current ? undefined : -1}
              onClick={() => setOpen(true)}
              aria-label={`Enlarge image: ${image.alt}`}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 54vw, 92vw"
                className="t9-contain"
              />
            </button>
          </li>
        ))}
      </ul>

      <div className="t9-stage__foot">
        {images.length > 1 && (
          <div className="t9-stage__bars">
            {images.map((image, i) => (
              <button
                key={image.key}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-pressed={i === current}
              />
            ))}
          </div>
        )}
        <div className="t9-stage__controls">
          <button
            type="button"
            className="t9-sq t9-sq--lg t9-sq--paper"
            onClick={() => setOpen(true)}
            aria-label="Enlarge image"
          >
            <Icon name="ZoomIn" size={20} />
          </button>
          {images.length > 1 && (
            <button
              type="button"
              className="t9-sq t9-sq--lg"
              onClick={() => setCurrent((current + 1) % images.length)}
              aria-label="Next image"
            >
              <Icon name="ArrowRight" size={22} />
            </button>
          )}
        </div>
      </div>

      {open && (
        <Dialog
          label={active.alt}
          onClose={() => setOpen(false)}
          baseClass="t9-dialog"
          className="t9-dialog--image"
        >
          <button
            type="button"
            className="t9-icon-btn t9-icon-btn--solid t9-dialog__close"
            onClick={() => setOpen(false)}
          >
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image
            src={active.url}
            alt={active.alt}
            width={active.width || 1600}
            height={active.height || 1200}
            sizes="92vw"
          />
        </Dialog>
      )}
    </div>
  )
}
