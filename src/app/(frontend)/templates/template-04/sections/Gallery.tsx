'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'

export interface GalleryImage extends MediaInfo {
  key: string
  title?: string | null
  caption?: string | null
}

/**
 * CMS images filling rounded tiles. `hero` sets one large tile beside
 * two small ones; `shots` lays them as short tiles in each image's own shape, with captions. Tiles open
 * full size when `zoomable`.
 */
const ratio = (image: GalleryImage) =>
  image.width && image.height ? Math.min(Math.max(image.width / image.height, 0.6), 2.4) : 4 / 3

export default function Gallery({ images, variant, zoomable = true, priority = false, sizes }: {
  images: GalleryImage[]
  variant: 'hero' | 'shots'
  zoomable?: boolean
  priority?: boolean
  sizes: string
}) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = variant === 'hero' ? images.slice(0, 3) : images
  if (!shown.length) return null
  const active = open === null ? null : shown[open]

  return (
    <>
      <ul className={`t4-gallery t4-gallery--${variant} t4-gallery--n${Math.min(shown.length, 4)}`}>
        {shown.map((image, i) => {
          const picture = (
            <Image src={image.url} alt={image.alt} fill priority={priority && i === 0} sizes={sizes} className={variant === 'shots' ? 't4-contain' : 't4-cover'} />
          )
          return (
            <li
              key={image.key}
              className="t4-gallery__item"
              style={variant === 'shots' ? ({ '--r': ratio(image) } as React.CSSProperties) : undefined}
            >
              {zoomable ? (
                <button type="button" className="t4-gallery__tile" onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
                  {picture}
                </button>
              ) : (
                <div className="t4-gallery__tile">{picture}</div>
              )}
              {variant === 'shots' && (image.title?.trim() || image.caption?.trim()) && (
                <p className="t4-gallery__caption">
                  {image.title?.trim() && <strong>{image.title.trim()}</strong>}
                  {image.caption?.trim() && <span>{image.caption.trim()}</span>}
                </p>
              )}
            </li>
          )
        })}
      </ul>

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t4-dialog" className="t4-dialog--image">
          <button type="button" className="t4-icon-btn t4-dialog__close" onClick={() => setOpen(null)}>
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
          {(active.title || active.caption) && (
            <p className="t4-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </>
  )
}
