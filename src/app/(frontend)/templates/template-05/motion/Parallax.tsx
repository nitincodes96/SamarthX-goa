'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

interface DriftProps {
  children: React.ReactNode
  className?: string
  /** Pixels travelled across the scroll range; positive moves up faster than the page. */
  y?: number
  /** Scale reached at the end of the range. */
  scale?: number
  /** Fade out towards the end of the range. */
  fade?: boolean
  /**
   * `cross`: while the element crosses the viewport.
   * `exit`: from the top of the page until the element's section has left (hero layers).
   */
  range?: 'cross' | 'exit'
}

/** Moves an element at its own speed while the page scrolls. Scrubbed, never pinned. */
export function Drift({ children, className = '', y = 60, scale, fade = false, range = 'cross' }: DriftProps) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    if (reduced) return
    const trigger = range === 'exit' ? el.closest('section') || el : el
    gsap.fromTo(
      el,
      { y: range === 'exit' ? 0 : y / 2, scale: 1, autoAlpha: 1 },
      {
        y: range === 'exit' ? -y : -y / 2,
        scale: scale ?? 1,
        autoAlpha: fade ? 0 : 1,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: range === 'exit' ? 'top top' : 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })

  return (
    <div ref={ref} className={`t5-drift ${className}`}>
      {children}
    </div>
  )
}

/** Leans its content back in perspective and brings it flat as it scrolls up the screen. */
export function Tilt({ children, className = '', angle = 14 }: {
  children: React.ReactNode
  className?: string
  angle?: number
}) {
  const ref = useGsap<HTMLDivElement>((el, reduced) => {
    const inner = el.firstElementChild
    if (reduced || !inner) return
    gsap.fromTo(
      inner,
      { rotateX: angle, scale: 0.94, y: 24 },
      {
        rotateX: 0,
        scale: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: true },
      },
    )
  })

  return (
    <div ref={ref} className={`t5-tilt ${className}`}>
      <div className="t5-tilt__inner">{children}</div>
    </div>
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
    gsap.fromTo(
      inner,
      { yPercent: -amount, scale: 1 + amount / 50 },
      {
        yPercent: amount,
        scale: 1 + amount / 50,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  })

  return (
    <div ref={ref} className={`t5-pmedia ${className}`}>
      <div className="t5-pmedia__inner">{children}</div>
    </div>
  )
}
