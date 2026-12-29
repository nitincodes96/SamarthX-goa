'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { Drift, PointerDepth } from '../motion/Parallax'

export interface StageImage extends MediaInfo {
  key: string
}

/** How far each card travels on scroll, and how far it follows the pointer. */
const DEPTHS = [
  { slot: 'main', scroll: 30, near: 6 },
  { slot: 'low', scroll: 120, near: 18 },
  { slot: 'high', scroll: 75, near: 12 },
]

/**
 * The hero's first three CMS images as cards at three depths: they part as the
 * page scrolls and lean with the pointer. Each opens full size.
 */
export default function HeroDeck({ images }: { images: StageImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = images.slice(0, 3)
  const active = open === null ? null : shown[open]

  return (
    <div className={`t6-deck t6-deck--${shown.length}`}>
      <PointerDepth className="t6-deck__stage">
        {shown.map((image, i) => (
          <Drift key={image.key} range="exit" y={DEPTHS[i].scroll} className={`t6-deck__slot t6-deck__slot--${DEPTHS[i].slot}`}>
            <div data-near={DEPTHS[i].near}>
              <button
                type="button"
                className="t6-photo"
                onClick={() => setOpen(i)}
                aria-label={`Enlarge image: ${image.alt}`}
              >
                <span
                  className="t6-photo__view"
                  style={{ aspectRatio: image.width && image.height ? `${image.width} / ${image.height}` : '4 / 3' }}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    priority
                    sizes={i ? '(min-width: 1024px) 22vw, 44vw' : '(min-width: 1024px) 42vw, 92vw'}
                    className="t6-contain"
                  />
                </span>
              </button>
            </div>
          </Drift>
        ))}
      </PointerDepth>

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t6-dialog" className="t6-dialog--image">
          <button type="button" className="t6-icon-btn t6-icon-btn--solid t6-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
