'use client'

import React, { useEffect, useRef } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
  from?: 'bottom' | 'left' | 'right' | 'fade'
  delay?: number
}

/** Slides content in once as it enters the viewport. Hidden state lives in CSS
 *  behind `scripting: enabled`, so content is never lost without JavaScript. */
export default function Reveal({ children, className = '', from = 'bottom', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.shown = ''
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // The observer watches the untransformed outer box, so the offset of the
  // hidden state can never keep an element from being detected.
  return (
    <div ref={ref} className={`ed-reveal ed-reveal--${from} ${className}`}>
      <div className="ed-reveal__inner" style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
        {children}
      </div>
    </div>
  )
}
