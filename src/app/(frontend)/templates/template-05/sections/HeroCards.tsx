'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Drift, Tilt } from '../motion/Parallax'
import Reveal from '../motion/Reveal'

export interface StageImage extends MediaInfo {
  key: string
}

/**
 * The hero's first CMS image in a flat product frame that leans back and
 * flattens on scroll; the next two sit on cards over its corners, drifting at
 * their own speeds. Each image opens full size.
 */
export default function HeroFrame({ images }: { images: StageImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const [main, ...side] = images.slice(0, 3)
  if (!main) return null
  const shown = [main, ...side]
  const active = open === null ? null : shown[open]

  const zoom = (i: number, image: StageImage, className: string, sizes: string, priority = false) => (
    <button type="button" className={className} onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
      <Image src={image.url} alt={image.alt} fill priority={priority} sizes={sizes} className="t5-contain" />
      <span className="t5-zoom" aria-hidden="true">
        <Icon name="ZoomIn" size={16} />
      </span>
    </button>
  )

  return (
    <Reveal immediate delay={350} y={56} className="t5-stage">
      <Tilt className="t5-stage__tilt">
        <div className="t5-window">
          <div className="t5-window__bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span />
          </div>
          {zoom(0, main, 't5-window__view', '(min-width: 1024px) 64vw, 92vw', true)}
        </div>
      </Tilt>
      {side.map((image, i) => (
        <Drift key={image.key} y={i ? 140 : 90} className={`t5-stage__side t5-stage__side--${i ? 'right' : 'left'}`}>
          {zoom(i + 1, image, 't5-float', '(min-width: 1024px) 22vw, 36vw', true)}
        </Drift>
      ))}

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t5-dialog" className="t5-dialog--image">
          <button type="button" className="t5-icon-btn t5-icon-btn--solid t5-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </Reveal>
  )
}
