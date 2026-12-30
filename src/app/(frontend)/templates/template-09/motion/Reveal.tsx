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
 * Fades and lifts content in once it scrolls into view. Inside it, `.t9-wipe`
 * photos uncover behind a stepped edge and `.t9-cut` corners are cut away, both
 * through CSS variables whose fallback is the finished state. Until JavaScript
 * runs, `.t9-reveal` is hidden only briefly (a CSS failsafe shows it), so content
 * is never lost; with reduced motion it is simply shown.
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

    const wipes = el.querySelectorAll('.t9-wipe')
    const cuts = el.querySelectorAll('.t9-cut')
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
    if (wipes.length) {
      timeline.fromTo(
        wipes,
        { '--t9-w': 0 },
        { '--t9-w': 1, duration: 1.2, ease: 'power2.inOut', stagger: each, clearProps: '--t9-w' },
        0,
      )
    }
    if (cuts.length) {
      timeline.fromTo(
        cuts,
        { '--t9-c': 0 },
        { '--t9-c': 1, duration: 0.7, ease: 'power3.out', stagger: each, clearProps: '--t9-c' },
        wipes.length ? 0.75 : 0.35,
      )
    }
  })

  return (
    <Tag ref={ref as never} className={`t9-reveal ${className}`}>
      {children}
    </Tag>
  )
}
