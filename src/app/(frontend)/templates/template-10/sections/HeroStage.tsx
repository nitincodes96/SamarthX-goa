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
 * The hero's CMS images on a white card, one at a time and
 * always whole. The next one opens out of a capsule; a click shows it full size.
 */
export default function HeroStage({ images }: { images: StageImage[] }) {
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState(false)
  const count = images.length
  const active = images[current]

  return (
    <div className="t10-stage" style={{ '--ratio': Math.max(...images.map(ratioOf)) } as React.CSSProperties}>
      <div className="t10-stage__card">
        <ul className="t10-stage__frame">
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
                  className="t10-contain"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {count > 1 && (
        <div className="t10-stage__nav">
          <div className="t10-stage__dots">
            {images.map((image, i) => (
              <button
                key={image.key}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show image ${i + 1} of ${count}`}
                aria-pressed={i === current}
              />
            ))}
          </div>
          <button
            type="button"
            className="t10-dot t10-dot--lg"
            onClick={() => setCurrent((current - 1 + count) % count)}
            aria-label="Previous image"
          >
            <Icon name="ArrowLeft" size={20} />
          </button>
          <button
            type="button"
            className="t10-dot t10-dot--lg"
            onClick={() => setCurrent((current + 1) % count)}
            aria-label="Next image"
          >
            <Icon name="ArrowRight" size={20} />
          </button>
        </div>
      )}

      {open && (
        <Dialog
          label={active.alt}
          onClose={() => setOpen(false)}
          baseClass="t10-dialog"
          className="t10-dialog--image"
        >
          <button
            type="button"
            className="t10-icon-btn t10-icon-btn--solid t10-dialog__close"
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
