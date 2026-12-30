'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import { ratioOf, type MediaInfo } from '../../shared/media'

export interface StageImage extends MediaInfo {
  key: string
}

/**
 * The hero's CMS images side by side, each whole and at one height, running off
 * the right edge of the screen. Swipe or use the arrows; each opens full size.
 */
export default function HeroRail({ images }: { images: StageImage[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const active = open === null ? null : images[open]

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4
    const origin = slides[0].offsetLeft
    const nearest = slides.reduce(
      (best, slide, i) =>
        Math.abs(slide.offsetLeft - origin - el.scrollLeft) <
        Math.abs(slides[best].offsetLeft - origin - el.scrollLeft)
          ? i
          : best,
      0,
    )
    setCurrent(atEnd ? slides.length - 1 : nearest)
  }

  const go = (index: number) => {
    const el = track.current
    const slide = el?.children[index] as HTMLElement | undefined
    if (!el || !slide) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({
      left: slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  return (
    <div className="t8-rail" style={{ '--ratio': Math.max(...images.map(ratioOf)) } as React.CSSProperties}>
      <ul ref={track} className="t8-rail__track" onScroll={onScroll}>
        {images.map((image, i) => (
          <li key={image.key} style={{ aspectRatio: ratioOf(image), '--i': i } as React.CSSProperties}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
              <Image
                src={image.url}
                alt={image.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 52vw, 88vw"
                className="t8-contain"
              />
            </button>
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="t8-rail__nav">
          <button type="button" className="t8-tile" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous image">
            <Icon name="ArrowLeft" size={22} />
          </button>
          <button
            type="button"
            className="t8-tile"
            onClick={() => go(current + 1)}
            disabled={current === images.length - 1}
            aria-label="Next image"
          >
            <Icon name="ArrowRight" size={22} />
          </button>
        </div>
      )}

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t8-dialog" className="t8-dialog--image">
          <button type="button" className="t8-icon-btn t8-icon-btn--solid t8-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
