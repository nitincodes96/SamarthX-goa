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
 * Fades and lifts content in once it scrolls into view. Until JavaScript runs,
 * `.t7-reveal` is hidden only briefly (a CSS failsafe shows it), so content is
 * never lost; with reduced motion it is simply shown.
 */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  stagger = false,
  y = 24,
  delay = 0,
  immediate = false,
}: RevealProps) {
  const ref = useGsap<HTMLElement>((el, reduced) => {
    const targets = stagger ? Array.from(el.children) : [el]
    gsap.set(el, { autoAlpha: 1 })
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 0, y },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: delay / 1000,
        stagger: stagger ? 0.08 : 0,
        clearProps: 'transform',
        scrollTrigger: immediate ? undefined : { trigger: el, start: 'top 85%', once: true },
      },
    )
  })

  return (
    <Tag ref={ref as never} className={`t7-reveal ${className}`}>
      {children}
    </Tag>
  )
}
