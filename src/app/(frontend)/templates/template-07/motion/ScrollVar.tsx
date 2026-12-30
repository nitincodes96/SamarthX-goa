'use client'

import React from 'react'
import { ScrollTrigger, useGsap } from './gsap'

interface ScrollVarProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'ul' | 'ol' | 'footer' | 'header'
  /** The CSS variable to write; the stylesheet decides what it moves. */
  name?: '--t7-p' | '--t7-exit'
  /** Track every direct child on its own instead of the element. */
  each?: boolean
  start?: string
  end?: string
}

/**
 * Writes scroll progress (0 to 1) to a CSS variable. The stylesheet falls back
 * to the finished state, so without JavaScript or with reduced motion
 * everything is simply in place.
 */
export default function ScrollVar({
  as: Tag = 'div',
  name = '--t7-p',
  each = false,
  start = 'top 90%',
  end = 'top 35%',
  children,
  ...rest
}: ScrollVarProps) {
  const ref = useGsap<HTMLElement>(
    (el, reduced) => {
      if (reduced) return
      const targets = each ? (Array.from(el.children) as HTMLElement[]) : [el]
      targets.forEach((target) => {
        const write = (self: ScrollTrigger) => target.style.setProperty(name, self.progress.toFixed(4))
        ScrollTrigger.create({ trigger: target, start, end, onUpdate: write, onRefresh: write })
      })
      return () => targets.forEach((target) => target.style.removeProperty(name))
    },
    [name, each, start, end],
  )

  return (
    <Tag ref={ref as never} {...rest}>
      {children}
    </Tag>
  )
}
