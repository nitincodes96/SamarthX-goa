'use client'

import React, { useEffect } from 'react'
import { CheckboxInput, FieldDescription, FieldError, FieldLabel, useAuth, useField } from '@payloadcms/ui'
import type { SelectFieldClientComponent } from 'payload'
import { isAdmin } from '@/access/roles'

/**
 * A has-many select shown as one checkbox per option, with "Select all" and "Clear".
 * Keeps the sibling active-template field valid: when the active template is
 * unticked, it moves to the first template still ticked. Only super admins see
 * it; for everyone else the value stays in the form, invisible.
 */
const TemplateCheckboxesField: SelectFieldClientComponent = ({ field, path, readOnly }) => {
  const { value, setValue, showError, errorMessage } = useField<string[]>({ path })
  const selected = Array.isArray(value) ? value : []
  const options = (field.options || []).map((o) => (typeof o === 'string' ? { label: o, value: o } : o))
  const { user } = useAuth()
  const superAdmin = isAdmin(user)
  const disabled = Boolean(readOnly || field.admin?.readOnly) || !superAdmin
  const activePath = path.replace(/[^.]+$/, 'activeTemplate')
  const active = useField<string>({ path: activePath })

  useEffect(() => {
    if (disabled || !selected.length || selected.includes(active.value)) return
    active.setValue(selected[0])
  }, [disabled, selected.join(), active.value])

  if (!superAdmin) return null

  const toggle = (option: string, on: boolean) => {
    const next = on ? [...selected, option] : selected.filter((v) => v !== option)
    setValue(options.map((o) => o.value).filter((v) => next.includes(v)))
  }

  return (
    <div className={`field-type template-checkboxes ${showError ? 'error' : ''}`} style={{ marginBottom: 'var(--base)' }}>
      <FieldLabel label={field.label} path={path} required={field.required} />
      <FieldError path={path} message={errorMessage} showError={showError} />
      <div style={{ display: 'grid', gap: 'calc(var(--base) / 2)', margin: 'calc(var(--base) / 2) 0' }}>
        {options.map((option) => (
          <CheckboxInput
            key={option.value}
            id={`${path}-${option.value}`}
            name={`${path}-${option.value}`}
            label={typeof option.label === 'string' ? option.label : option.value}
            checked={selected.includes(option.value)}
            readOnly={disabled}
            onToggle={(event) => toggle(option.value, event.target.checked)}
          />
        ))}
      </div>
      {!disabled && (
        <div style={{ display: 'flex', gap: 'var(--base)', marginBottom: 'calc(var(--base) / 2)' }}>
          <button type="button" className="btn btn--style-secondary btn--size-small" onClick={() => setValue(options.map((o) => o.value))}>
            Select all
          </button>
          <button type="button" className="btn btn--style-secondary btn--size-small" onClick={() => setValue([])}>
            Clear
          </button>
        </div>
      )}
      <FieldDescription description={field.admin?.description} path={path} />
    </div>
  )
}

export default TemplateCheckboxesField
