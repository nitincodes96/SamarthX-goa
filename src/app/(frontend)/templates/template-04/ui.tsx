import React from 'react'
import Icon from '../shared/icons'
import SharedRichText, { hasRichText } from '../shared/RichText'
import { linkTarget } from '../shared/media'

export function RichText(props: { data: unknown; className?: string; demoteHeadings?: boolean }) {
  return <SharedRichText {...props} prefix="t4" />
}

export const hasText = (value: unknown) =>
  typeof value === 'string' ? Boolean(value.trim()) : hasRichText(value)

/** Small label for values that come from the CMS (eyebrow, category, badge). */
export function Label({ children, tone = 'info', className = '' }: {
  children: React.ReactNode
  tone?: 'info' | 'light' | 'accent'
  className?: string
}) {
  return <span className={`t4-label t4-label--${tone} ${className}`}>{children}</span>
}

function Text({ value, className, heading = false }: { value: unknown; className: string; heading?: boolean }) {
  if (typeof value === 'string') {
    return heading ? <h2 className={`t4-h t4-h--section ${className}`}>{value}</h2> : <p className={className}>{value}</p>
  }
  return <RichText data={value} className={className} />
}

/**
 * A section's heading and description from the CMS. `split` puts the heading
 * left and the description and action right; `center` stacks them centred.
 */
export function SectionHead({ heading, description, action, align = 'split', dark = false }: {
  heading?: unknown
  description?: unknown
  action?: React.ReactNode
  align?: 'split' | 'center' | 'left'
  dark?: boolean
}) {
  if (!hasText(heading) && !hasText(description) && !action) return null
  return (
    <header data-t4-reveal className={`t4-head t4-head--${align} ${dark ? 't4-head--dark' : ''}`}>
      {hasText(heading) && <Text value={heading} className="t4-rich--section" heading />}
      {(hasText(description) || action) && (
        <div className="t4-head__aside">
          {hasText(description) && <Text value={description} className="t4-lead t4-rich--lead" />}
          {action}
        </div>
      )}
    </header>
  )
}

/** `cta` the warm yellow button, `primary` navy, `soft` a text button, `outline` the bordered one for dark sections. */
export type BtnVariant = 'primary' | 'cta' | 'outline' | 'soft'

export function Btn({ href, children, variant = 'primary', size, icon, newTab, className = '' }: {
  href: string
  children: React.ReactNode
  variant?: BtnVariant
  size?: 'sm'
  icon?: string | null
  newTab?: boolean | null
  className?: string
}) {
  return (
    <a
      href={href}
      {...linkTarget(newTab)}
      className={`t4-btn t4-btn--${variant} ${size ? `t4-btn--${size}` : ''} ${className}`}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </a>
  )
}

export function BtnButton({ children, variant = 'primary', size, icon, className = '', ...props }: {
  children: React.ReactNode
  variant?: BtnVariant
  size?: 'sm'
  icon?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={`t4-btn t4-btn--${variant} ${size ? `t4-btn--${size}` : ''} ${className}`}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </button>
  )
}

export interface ButtonLink {
  id?: string | null
  label?: string | null
  url?: string | null
  variant?: string | null
  icon?: string | null
  openInNewTab?: boolean | null
}

/** CMS buttons: the primary one is the yellow button, the rest text buttons (outlined on dark). */
export function Buttons({ buttons, dark = false, className = '' }: {
  buttons?: ButtonLink[] | null
  dark?: boolean
  className?: string
}) {
  const valid = (buttons || []).filter((b) => b.label?.trim() && b.url)
  if (!valid.length) return null
  return (
    <div className={`t4-buttons ${className}`}>
      {valid.map((btn, i) => {
        const primary = (btn.variant || 'primary') === 'primary'
        return (
          <Btn
            key={btn.id || i}
            href={btn.url || '#'}
            newTab={btn.openInNewTab}
            icon={btn.icon || (primary ? null : 'ArrowRight')}
            variant={primary ? 'cta' : dark ? 'outline' : 'soft'}
          >
            {btn.label?.trim()}
          </Btn>
        )
      })}
    </div>
  )
}

/** Text link with a trailing arrow, in the link teal (or white on dark). */
export function ArrowLink({ href, children, dark = false, stretch = false }: {
  href: string
  children: React.ReactNode
  dark?: boolean
  stretch?: boolean
}) {
  return (
    <a href={href} className={`t4-arrow ${dark ? 't4-arrow--dark' : ''} ${stretch ? 't4-stretch' : ''}`}>
      {children}
      <Icon name="ArrowRight" size={16} />
    </a>
  )
}

export { Icon }
