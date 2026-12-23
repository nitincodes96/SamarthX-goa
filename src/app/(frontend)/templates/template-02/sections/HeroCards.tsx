'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Dialog from '../../shared/Dialog'
import Icon from '../../shared/icons'
import type { MediaInfo } from '../../shared/media'
import { gsap, useGsap } from '../motion/gsap'

export interface StageImage extends MediaInfo {
  key: string
}

const SLOTS: Record<number, string[]> = { 1: ['mid'], 2: ['left', 'right'], 3: ['left', 'mid', 'right'] }

/**
 * The hero's CMS images as a fan of tilted, overlapping cards (the first in
 * front). They settle in on load and fan further apart as the hero scrolls
 * away. Each opens full size, since the images are detailed.
 */
export default function HeroCards({ images }: { images: StageImage[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = images.slice(0, 3)
  const slots = SLOTS[shown.length] || []
  // The first image takes the middle slot when there are three.
  const order = shown.length === 3 ? [shown[1], shown[0], shown[2]] : shown

  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    const cards = el.querySelectorAll<HTMLElement>('.t2-hcard')
    const frames = el.querySelectorAll<HTMLElement>('.t2-hcard__frame')
    gsap.from(frames, {
      autoAlpha: 0,
      y: 40,
      scale: 0.9,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.1,
      delay: 0.45,
      clearProps: 'transform,opacity,visibility',
    })
    cards.forEach((card) => {
      const slot = card.dataset.slot
      gsap.to(card, {
        x: slot === 'left' ? -70 : slot === 'right' ? 70 : 0,
        y: slot === 'mid' ? -50 : -10,
        rotation: slot === 'left' ? -18 : slot === 'right' ? 14 : 0,
        ease: 'none',
        scrollTrigger: { trigger: el.closest('section') || el, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
  })

  if (!shown.length) return null
  const active = open === null ? null : order[open]

  return (
    <div ref={ref} className="t2-hcards">
      {order.map((image, i) => (
        <div key={image.key} className={`t2-hcard t2-hcard--${slots[i]}`} data-slot={slots[i]}>
          <button type="button" className="t2-hcard__frame" onClick={() => setOpen(i)} aria-label={`Enlarge image: ${image.alt}`}>
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 28vw, 40vw"
              className="t2-contain"
            />
            <span className="t2-hcard__zoom" aria-hidden="true">
              <Icon name="ZoomIn" size={16} />
            </span>
          </button>
        </div>
      ))}

      {active && (
        <Dialog label={active.alt} onClose={() => setOpen(null)} baseClass="t2-dialog" className="t2-dialog--image">
          <button type="button" className="t2-icon-btn t2-icon-btn--solid t2-dialog__close" onClick={() => setOpen(null)}>
            <Icon name="X" size={20} />
            <span className="sr-only">Close</span>
          </button>
          <Image src={active.url} alt={active.alt} width={active.width || 1600} height={active.height || 1200} sizes="92vw" />
        </Dialog>
      )}
    </div>
  )
}
