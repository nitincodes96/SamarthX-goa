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
 * The hero's CMS images, one at a time and always whole. Thumbnails or the
 * accent arrow bring in the next one behind a stepped edge; the image opens full size.
 */
export default function HeroStage({ images }: { images: StageImage[] }) {
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState(false)
  const active = images[current]
  const ratio = Math.max(...images.map(ratioOf))

  return (
    <div className="t9-stage" style={{ '--ratio': ratio } as React.CSSProperties}>
      <ul className="t9-stage__frame">
        {images.map((image, i) => (
          <li
            key={image.key}
            className={i === current ? 'is-active' : ''}
            style={{ '--r': ratioOf(image) } as React.CSSProperties}
          >
            <button
              type="button"
              tabIndex={i === current ? undefined : -1}
              onClick={() => setOpen(true)}
              aria-label={`Enlarge image: ${image.alt}`}
            >
              <Image src={image.url} alt={image.alt} fill priority={i === 0} sizes="(min-width: 1024px) 54vw, 92vw" className="t9-contain" />
            </button>
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="t9-stage__nav">
          {images.map((image, i) => (
            <button
              key={image.key}
              type="button"
              className="t9-stage__thumb"
              style={{ aspectRatio: ratioOf(image) }}
              onClick={() => setCurrent(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === current}
            >
              <Image src={image.url} alt="" fill sizes="120px" className="t9-contain" />
            </button>
          ))}
          <button
            type="button"
            className="t9-sq t9-sq--lg"
            onClick={() => setCurrent((current + 1) % images.length)}
            aria-label="Next image"
          >
            <Icon name="ArrowRight" size={22} />
          </button>
        </div>
      )}

      {open && (
        <Dialog label={active.alt} onClose={() => setOpen(false)} baseClass="t9-dialog" className="t9-dialog--image">
          <button type="button" className="t9-icon-btn t9-icon-btn--solid t9-dialog__close" onClick={() => setOpen(false)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
