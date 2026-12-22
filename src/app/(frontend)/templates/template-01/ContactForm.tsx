'use client'

import React, { useId, useState } from 'react'
import Icon from './icons'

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

interface ContactFormProps {
  formId: string
  fields: FormField[]
  submitLabel: string
  buttonColor?: string | null
  redirectUrl?: string | null
  successMessage?: React.ReactNode
}

const INPUT_TYPES: Record<string, string> = { email: 'email', number: 'number', date: 'date' }

function Field({ field }: { field: FormField }) {
  const id = useId()
  if (field.blockType === 'message') return <div className="ed-field ed-field--wide">{field.content}</div>
  if (!field.name) return null

  const { name, blockType } = field
  const required = Boolean(field.required)
  const text = (field.label || name).trim()
  const initial =
    typeof field.defaultValue === 'string' || typeof field.defaultValue === 'number' ? field.defaultValue : ''
  const label = (
    <>
      {text}
      {required && (
        <span className="ed-field__star" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </>
  )

  if (blockType === 'checkbox') {
    return (
      <label className="ed-field ed-field--wide ed-field__choice">
        <input type="checkbox" name={name} value="true" required={required} defaultChecked={!!field.defaultValue} />
        <span>{label}</span>
      </label>
    )
  }

  if (blockType === 'radio') {
    return (
      <fieldset className="ed-field ed-field--wide">
        <legend>{label}</legend>
        {(field.options || []).map((o) => (
          <label key={o.value} className="ed-field__choice">
            <input type="radio" name={name} value={o.value} required={required} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
    )
  }

  const shared = { id, name, required }
  return (
    <div className={`ed-field ${blockType === 'textarea' || field.width === 100 ? 'ed-field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {blockType === 'textarea' ? (
        <textarea {...shared} rows={5} defaultValue={initial} placeholder={field.placeholder || undefined} />
      ) : blockType === 'select' ? (
        <select {...shared} defaultValue={initial}>
          <option value="">{field.placeholder || 'Select an option'}</option>
          {(field.options || []).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={INPUT_TYPES[blockType] || 'text'}
          defaultValue={initial}
          placeholder={field.placeholder || undefined}
        />
      )}
    </div>
  )
}

export default function ContactForm(props: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const submissionData = [...new FormData(event.currentTarget)].map(([field, value]) => ({
      field,
      value: String(value),
    }))

    setStatus('sending')
    setError(null)
    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: props.formId, submissionData }),
      })
      if (!res.ok) throw new Error(`Form submission failed (${res.status})`)
      if (props.redirectUrl) {
        window.location.href = props.redirectUrl
        return
      }
      setStatus('sent')
    } catch {
      setError('Your message could not be sent. Please check your connection and try again.')
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return (
      <div className="ed-form ed-form--sent" role="status">
        <Icon name="Check" size={40} />
        {props.successMessage || <p>Thank you! Your message has been sent.</p>}
      </div>
    )
  }

  return (
    <form className="ed-form" onSubmit={submit}>
      <div className="ed-form__grid">
        {props.fields.map((field, i) => (
          <Field key={field.id || i} field={field} />
        ))}
      </div>
      {error && (
        <p className="ed-form__error" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="ed-btn ed-btn--lg ed-btn--block"
        style={props.buttonColor ? { backgroundColor: props.buttonColor } : undefined}
      >
        {status === 'sending' ? 'Sending…' : props.submitLabel}
        <Icon name="Send" size={20} />
      </button>
    </form>
  )
}
