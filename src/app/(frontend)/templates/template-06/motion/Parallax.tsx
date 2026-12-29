'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

interface DriftProps {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'li' | 'article'
  /** Pixels travelled across the scroll range; positive moves up faster than the page. */
  y?: number
  /**
   * `cross`: while the element crosses the viewport, level when it is centred.
   * `exit`: from the top of the page until the element's section has left (hero layers).
   */
  range?: 'cross' | 'exit'
}

/**
 * Moves an element at its own speed while the page scrolls. Scrubbed, never
 * pinned. Phones stack cards in one column, so there it only runs for heroes.
 */
export function Drift({ children, className = '', as: Tag = 'div', y = 60, range = 'cross' }: DriftProps) {
  const ref = useGsap<HTMLElement>(
    (el, reduced, wide) => {
      if (reduced || !y || (!wide && range === 'cross')) return
      const exit = range === 'exit'
      gsap.fromTo(
        el,
        { y: exit ? 0 : y },
        {
          y: -y,
          ease: 'none',
          scrollTrigger: {
            trigger: exit ? el.closest('section') || el : el.parentElement || el,
            start: exit ? 'top top' : 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    [y, range],
  )

  return (
    <Tag ref={ref as never} className={`t6-drift ${className}`}>
      {children}
    </Tag>
  )
}

/**
 * A card with depth: the card drifts against its neighbours, and every
 * `[data-layer]` inside it moves further by that many pixels, so the drawing at
 * the back, the card and its text separate as the page scrolls.
 */
export function DepthCard({ children, className = '', as: Tag = 'div', y = 0 }: {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'li' | 'article'
  y?: number
}) {
  const ref = useGsap<HTMLElement>(
    (el, reduced, wide) => {
      if (reduced) return
      const range = { start: 'top bottom', end: 'bottom top', scrub: true }
      if (y && wide) {
        gsap.fromTo(el, { y }, { y: -y, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, ...range } })
      }
      el.querySelectorAll<HTMLElement>('[data-layer]').forEach((layer) => {
        const depth = Number(layer.dataset.layer) || 0
        gsap.fromTo(
          layer,
          { y: depth },
          { y: -depth, ease: 'none', scrollTrigger: { trigger: el, ...range } },
        )
      })
    },
    [y],
  )

  return (
    <Tag ref={ref as never} className={`t6-depth ${className}`}>
      {children}
    </Tag>
  )
}

/**
 * An image inside a fixed frame: the frame scrolls with the page while the image
 * slides within it, slightly enlarged so its edges never show.
 */
export function ParallaxMedia({ children, className = '', amount = 8 }: {
  children: React.ReactNode
  className?: string
  /** Travel as a percentage of the frame's height. */
  amount?: number
}) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    const inner = el.firstElementChild
    if (reduced || !inner) return
    const scale = 1 + amount / 45
    gsap.fromTo(
      inner,
      { yPercent: -amount, scale },
      {
        yPercent: amount,
        scale,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })

  return (
    <div ref={ref} className={`t6-pmedia ${className}`}>
      <div className="t6-pmedia__inner">{children}</div>
    </div>
  )
}

/** Shifts each `[data-near]` child towards the pointer by up to that many pixels. Mouse only. */
export function PointerDepth({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const area = el.closest('section') || el
    const layers = [...el.querySelectorAll<HTMLElement>('[data-near]')].map((layer) => ({
      depth: Number(layer.dataset.near) || 0,
      x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
      y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
    }))
    const move = (e: PointerEvent) => {
      const box = area.getBoundingClientRect()
      const px = (e.clientX - box.left) / box.width - 0.5
      const py = (e.clientY - box.top) / box.height - 0.5
      layers.forEach((l) => {
        l.x(px * 2 * l.depth)
        l.y(py * 2 * l.depth)
      })
    }
    const rest = () =>
      layers.forEach((l) => {
        l.x(0)
        l.y(0)
      })
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', rest)
    return () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', rest)
    }
  })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
