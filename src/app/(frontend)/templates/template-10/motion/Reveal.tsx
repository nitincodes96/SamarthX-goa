'use client'

import React from 'react'
import { gsap, useGsap } from './gsap'

interface RevealProps {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'li' | 'ul' | 'ol' | 'section' | 'article' | 'header' | 'figure'
  /** Animate the direct children one after another instead of the whole element. */
  stagger?: boolean
  y?: number
  delay?: number
  /** Animate on load (hero) rather than when scrolled into view. */
  immediate?: boolean
}

/**
 * Fades and lifts content in once it scrolls into view. Inside it, `.t10-bloom`
 * images open from a small capsule to their full frame, through a CSS variable whose
 * fallback is the finished state. Until JavaScript runs, `.t10-reveal` is hidden
 * only briefly (a CSS failsafe shows it), so content is never lost; with reduced
 * motion it is simply shown.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  stagger = false,
  y = 28,
  delay = 0,
  immediate = false,
}: RevealProps) {
  const ref = useGsap<HTMLElement>((el, reduced) => {
    const targets = stagger ? Array.from(el.children) : [el]
    gsap.set(el, { opacity: 1 })
    if (reduced) {
      gsap.set(targets, { opacity: 1 })
      return
    }

    const blooms = el.querySelectorAll('.t10-bloom')
    const each = stagger ? 0.09 : 0
    const timeline = gsap.timeline({
      delay: delay / 1000,
      scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 85%', once: true },
    })
    timeline.fromTo(
      targets,
      { opacity: 0, y },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: each, clearProps: 'transform' },
      0,
    )
    if (blooms.length) {
      timeline.fromTo(
        blooms,
        { '--t10-b': 0 },
        { '--t10-b': 1, duration: 1.3, ease: 'power3.inOut', stagger: each, clearProps: '--t10-b' },
        0,
      )
    }
  })

  return (
    <Tag ref={ref as never} className={`t10-reveal ${className}`}>
      {children}
    </Tag>
  )
}
