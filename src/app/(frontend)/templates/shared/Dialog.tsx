'use client'

import React, { useEffect, useRef } from 'react'

/** Native modal dialog: focus trapping, Escape and background inertness come from the browser. */
export default function Dialog({
  label,
  onClose,
  className = '',
  baseClass = 'ed-dialog',
  children,
}: {
  label: string
  onClose: () => void
  className?: string
  /** The template's dialog class; `ed-dialog` for template 01. */
  baseClass?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`${baseClass} ${className}`}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </dialog>
  )
}
