'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { GalleryImage } from './Gallery'

/** The hero's CMS images on two standing display boards: the first on its own, the rest stacked. Each enlarges. */
export default function HeroBoards({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const active = open === null ? null : images[open]
  const [first, ...rest] = images.map((image, i) => (
    <button key={image.key} type="button" className="t4-board__image" onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
      <Image src={image.url} alt="" fill priority={i === 0} sizes={i === 0 ? '(min-width: 1024px) 540px, 64vw' : '(min-width: 1024px) 260px, 32vw'} className="t4-cover" />
      <span className="t4-board__zoom" aria-hidden="true">
        <Icon name="ZoomIn" size={16} />
      </span>
    </button>
  ))

  return (
    <div className={`t4-boards ${rest.length ? '' : 't4-boards--solo'}`}>
      <div className="t4-board">{first}</div>
      {rest.length > 0 && <div className="t4-board">{rest}</div>}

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
