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
 * CMS images as tiles on a periwinkle panel. `hero` sets one large tile beside
 * two small ones; `shots` lays them in a row with their captions. Tiles open
 * full size when `zoomable`.
 */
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
      <ul className={`t3-gallery t3-gallery--${variant} t3-gallery--n${Math.min(shown.length, 4)}`}>
        {shown.map((image, i) => {
          const picture = (
            <span className="t3-gallery__frame">
              <Image src={image.url} alt={image.alt} fill priority={priority && i === 0} sizes={sizes} className="t3-contain" />
            </span>
          )
          return (
            <li key={image.key} className="t3-gallery__item">
              {zoomable ? (
                <button type="button" className="t3-gallery__tile" onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
                  {picture}
                  <span className="t3-gallery__zoom" aria-hidden="true">
                    <Icon name="ZoomIn" size={16} />
                  </span>
                </button>
              ) : (
                <div className="t3-gallery__tile">{picture}</div>
              )}
              {variant === 'shots' && (image.title?.trim() || image.caption?.trim()) && (
                <p className="t3-gallery__caption">
                  {image.title?.trim() && <strong>{image.title.trim()}</strong>}
                  {image.caption?.trim() && <span>{image.caption.trim()}</span>}
                </p>
              )}
            </li>
          )
        })}
      </ul>

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t3-dialog" className="t3-dialog--image">
          <button type="button" className="t3-icon-btn t3-dialog__close" onClick={() => setOpen(null)}>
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
            <p className="t3-dialog__caption">
              <strong>{active.title}</strong> {active.caption}
            </p>
          )}
        </Dialog>
      )}
    </>
  )
}
