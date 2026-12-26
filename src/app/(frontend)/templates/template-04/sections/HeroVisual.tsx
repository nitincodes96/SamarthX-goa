'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import { HeroFlight, HeroSky } from '../Decor'
import type { GalleryImage } from './Gallery'

const SLOTS = ['main', 'side', 'top']

/**
 * The hero's CMS images: the first large on a sage shape, up to two more as
 * smaller cards overlapping its corners, drifting gently; a drawn sun, birds and
 * a paper plane around them. Each opens full size.
 */
export default function HeroVisual({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = images.slice(0, 3)
  const active = open === null ? null : shown[open]

  return (
    <div className={`t4-visual t4-visual--n${shown.length}`}>
      <span className="t4-visual__blob" aria-hidden="true" />
      <HeroSky />
      <HeroFlight />
      {shown.map((image, i) => (
        <button
          key={image.key}
          type="button"
          className={`t4-visual__card t4-visual__card--${SLOTS[i]}`}
          onClick={() => setOpen(i)}
          aria-label={`Enlarge image: ${image.alt}`}
        >
          <span className="t4-visual__frame">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority={i === 0}
              sizes={i === 0 ? '(min-width: 1024px) 560px, 88vw' : '(min-width: 1024px) 260px, 40vw'}
              className="t4-contain"
            />
          </span>
          <span className="t4-zoom" aria-hidden="true">
            <Icon name="ZoomIn" size={16} />
          </span>
        </button>
      ))}

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t4-dialog" className="t4-dialog--image">
          <button type="button" className="t4-icon-btn t4-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
