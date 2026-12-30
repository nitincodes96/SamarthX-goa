'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Drift } from '../motion/Parallax'

export interface StageImage extends MediaInfo {
  key: string
}

/** How far each tile travels while the hero scrolls away. */
const TRAVEL = [90, 50, 15]

export const ratioOf = (image: MediaInfo) =>
  image.width && image.height ? `${image.width} / ${image.height}` : '4 / 3'

/** The hero's first three CMS images: one wide, two below it. Each opens full size. */
export default function HeroMosaic({ images }: { images: StageImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = images.slice(0, 3)
  const active = open === null ? null : shown[open]

  return (
    <div className={`t7-mosaic t7-mosaic--${shown.length}`}>
      {shown.map((image, i) => (
        <Drift key={image.key} y={TRAVEL[i]} className="t7-mosaic__slot">
          <button
            type="button"
            className="t7-mosaic__tile"
            style={{ aspectRatio: ratioOf(image), '--i': i } as React.CSSProperties}
            onClick={() => setOpen(i)}
            aria-label={`Enlarge image: ${image.alt}`}
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority
              sizes={i ? '(min-width: 1024px) 24vw, 46vw' : '(min-width: 1024px) 48vw, 92vw'}
              className="t7-contain"
            />
          </button>
        </Drift>
      ))}

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t7-dialog" className="t7-dialog--image">
          <button type="button" className="t7-icon-btn t7-icon-btn--solid t7-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
