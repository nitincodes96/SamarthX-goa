'use client'

import React from 'react'
import { ScrollTrigger, useGsap } from './gsap'

interface ScrollVarProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'ul' | 'ol' | 'footer' | 'header'
  /** Track every direct child on its own instead of the element. */
  each?: boolean
  start?: string
  end?: string
}

/**
 * Writes scroll progress (0 to 1) to the CSS variable `--t10-p`. The stylesheet falls back
 * to the finished state, so without JavaScript or with reduced motion
 * everything is simply in place.
 */
export default function ScrollVar({
  as: Tag = 'div',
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
        const write = (self: ScrollTrigger) => target.style.setProperty('--t10-p', self.progress.toFixed(4))
        ScrollTrigger.create({ trigger: target, start, end, onUpdate: write, onRefresh: write })
      })
      return () => targets.forEach((target) => target.style.removeProperty('--t10-p'))
    },
    [each, start, end],
  )

  return (
    <Tag ref={ref as never} {...rest}>
      {children}
    </Tag>
  )
}
