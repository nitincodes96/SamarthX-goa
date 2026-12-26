'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import { StageShapes } from '../Decor'
import type { GalleryImage } from './Gallery'

const SLOTS: Record<number, string[]> = { 1: ['mid'], 2: ['mid', 'right'], 3: ['mid', 'left', 'right'] }

/**
 * The hero's CMS images as white cards fanned like a hand of playing cards on
 * a brand panel (first image in the middle). As the panel scrolls up, the
 * closed deck rises and spreads into the fan. Geometric shapes fill the panel’s corners.
 * Scroll progress is written to `--p` (0 → 1); the CSS does the motion.
 */
export default function HeroStage({ images }: { images: GalleryImage[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const shown = images.slice(0, 3)
  const slots = SLOTS[shown.length] || []

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const { top } = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the panel's top meets the bottom of the screen, 1 when it is a fifth from the top.
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.8)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    el.classList.add('is-live')
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  if (!shown.length) return null
  const active = open === null ? null : shown[open]

  return (
    <div className="t3-wrap">
      <div ref={ref} className={`t3-stage t3-stage--n${shown.length}`}>
        <StageShapes />
        <div className="t3-stage__fan">
          {shown.map((image, i) => (
            <button
              key={image.key}
              type="button"
              className={`t3-stage__card t3-stage__card--${slots[i]}`}
              onClick={() => setOpen(i)}
              aria-label={`Enlarge image: ${image.alt}`}
            >
              <span className="t3-stage__frame">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1440px) 680px, 50vw"
                  className="t3-contain"
                />
              </span>
              <span className="t3-stage__zoom" aria-hidden="true">
                <Icon name="ZoomIn" size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t3-dialog" className="t3-dialog--image">
          <button type="button" className="t3-icon-btn t3-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
