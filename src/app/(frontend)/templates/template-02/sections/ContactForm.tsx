'use client'

import React, { useId, useState } from 'react'
import Icon from '../../shared/icons'
import { INPUT_TYPES, submitForm, type FormField } from '../../shared/forms'
import { PillButton } from '../ui'

interface ContactFormProps {
  formId: string
  fields: FormField[]
  submitLabel: string
  redirectUrl?: string | null
  successMessage?: React.ReactNode
}

/** One form-builder field: a visible label above a filled input. */
function Field({ field }: { field: FormField }) {
  const id = useId()
  if (field.blockType === 'message') return <div className="t2-field t2-field--wide">{field.content}</div>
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
        <span className="t2-field__req" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </>
  )

  if (blockType === 'checkbox') {
    return (
      <label className="t2-field t2-field--wide t2-field__choice">
        <input type="checkbox" name={name} value="true" required={required} defaultChecked={!!field.defaultValue} />
        <span>{label}</span>
      </label>
    )
  }

  if (blockType === 'radio') {
    return (
      <fieldset className="t2-field t2-field--wide">
        <legend>{label}</legend>
        {(field.options || []).map((o) => (
          <label key={o.value} className="t2-field__choice">
            <input type="radio" name={name} value={o.value} required={required} />
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
    )
  }

  const wide = blockType === 'textarea' || field.width === 100
  const shared = { id, name, required, placeholder: field.placeholder?.trim() || undefined }
  return (
    <div className={`t2-field ${wide ? 't2-field--wide' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {blockType === 'textarea' ? (
        <textarea {...shared} rows={3} defaultValue={initial} />
      ) : blockType === 'select' ? (
        <select id={id} name={name} required={required} defaultValue={initial}>
          <option value="">{field.placeholder || 'Select an option'}</option>
          {(field.options || []).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input {...shared} type={INPUT_TYPES[blockType] || 'text'} defaultValue={initial} />
      )}
    </div>
  )
}

export default function ContactForm(props: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError(null)
    try {
      await submitForm(props.formId, event.currentTarget)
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
      <div className="t2-form t2-form--sent" role="status">
        <span className="t2-circle t2-circle--accent">
          <Icon name="Check" size={28} />
        </span>
        {props.successMessage || <p>Thank you! Your message has been sent.</p>}
      </div>
    )
  }

  return (
    <form className="t2-form" onSubmit={submit}>
      <div className="t2-form__grid">
        {props.fields.map((field, i) => (
          <Field key={field.id || i} field={field} />
        ))}
      </div>
      {error && (
        <p className="t2-form__error" role="alert">
          {error}
        </p>
      )}
      <PillButton type="submit" disabled={status === 'sending'} icon="Send">
        {status === 'sending' ? 'Sending…' : props.submitLabel}
      </PillButton>
    </form>
  )
}
