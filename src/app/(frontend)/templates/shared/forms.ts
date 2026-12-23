import type React from 'react'

/** Form-builder helpers shared by every template's contact section. Safe on the client. */

export interface FormField {
  id?: string
  blockType: string
  name?: string
  label?: string | null
  required?: boolean | null
  width?: number | null
  defaultValue?: string | number | boolean | null
  placeholder?: string | null
  options?: { label: string; value: string }[] | null
  /** Rich text of a `message` field, rendered on the server. */
  content?: React.ReactNode
}

/** Sends a form-builder submission. Throws when the server rejects it. */
export async function submitForm(formId: string, form: HTMLFormElement): Promise<void> {
  const submissionData = [...new FormData(form)].map(([field, value]) => ({
    field,
    value: String(value),
  }))
  const res = await fetch('/api/form-submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ form: formId, submissionData }),
  })
  if (!res.ok) throw new Error(`Form submission failed (${res.status})`)
}

/** A mailto: or tel: link for a contact detail, when it is an e-mail address or phone number. */
export function contactHref(icon: string | null | undefined, value: string): string | null {
  if (/^[^\s@]+@[^\s@]+$/.test(value.trim())) return `mailto:${value.trim()}`
  const phone = icon === 'Phone' && value.match(/[\d+][\d\s-]{6,}/)?.[0]
  return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null
}

export const INPUT_TYPES: Record<string, string> = { email: 'email', number: 'number', date: 'date' }
