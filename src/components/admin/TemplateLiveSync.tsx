'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useField, useFormModified } from '@payloadcms/ui'
import { TEMPLATES } from '@/templates/catalog'

const POLL_MS = 5000

/**
 * Keeps an open Website Template screen in step with the saved setting: when
 * an Admin switches the active template elsewhere, the field here follows.
 * Unsaved edits on this screen are never overwritten; a note is shown instead.
 */
export default function TemplateLiveSync() {
  const { value, setValue } = useField<string>({ path: 'activeTemplate' })
  const modified = useFormModified()
  const [pending, setPending] = useState<string | null>(null)
  const current = useRef({ value, modified })
  current.current = { value, modified }

  useEffect(() => {
    let stopped = false

    const check = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const res = await fetch('/api/globals/template-settings?depth=0', { credentials: 'include', cache: 'no-store' })
        if (!res.ok || stopped) return
        const saved: string | undefined = (await res.json())?.activeTemplate
        if (!saved || saved === current.current.value) return setPending(null)
        if (current.current.modified) return setPending(saved)
        setValue(saved, true)
        setPending(null)
      } catch {
        // Offline or the request failed: try again on the next tick.
      }
    }

    const timer = window.setInterval(check, POLL_MS)
    window.addEventListener('focus', check)
    document.addEventListener('visibilitychange', check)
    return () => {
      stopped = true
      window.clearInterval(timer)
      window.removeEventListener('focus', check)
      document.removeEventListener('visibilitychange', check)
    }
  }, [setValue])

  if (!pending) return null
  return (
    <p style={{ margin: '0 0 var(--base)', color: 'var(--theme-warning-500)' }}>
      The active template was changed to <strong>{TEMPLATES.find((t) => t.value === pending)?.label || pending}</strong> by another user. Save or discard your changes to see it.
    </p>
  )
}
