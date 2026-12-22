import React from 'react'
import { getPayload } from 'payload'
import config from '@/payload.config'
import Icon from './icons'
import RichText, { hasRichText } from './RichText'
import Reveal from './Reveal'
import ContactForm from './ContactForm'

export const supportsContact = (block: any) => (block.layout || 'modern') === 'modern'

function contactHref(icon: string | null | undefined, value: string): string | null {
  if (/^[^\s@]+@[^\s@]+$/.test(value.trim())) return `mailto:${value.trim()}`
  const phone = icon === 'Phone' && value.match(/[\d+][\d\s-]{6,}/)?.[0]
  return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null
}

async function resolveForm(form: any) {
  if (!form || typeof form === 'object') return form
  const payload = await getPayload({ config })
  return payload.findByID({ collection: 'forms', id: form, depth: 1, disableErrors: true })
}

export default async function Contact(block: any) {
  const form: any = await resolveForm(block.form)
  const items: any[] = block.contactItems || []
  const hasItems = items.length > 0
  const hasForm = Boolean(form?.id)

  return (
    <section className="ed-contact" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container ed-contact__inner">
        <div className="ed-contact__head">
          <Reveal>
            <RichText data={block.sectionHeading} />
          </Reveal>
          <Reveal delay={100}>
            <RichText data={block.sectionDescription} className="ed-rich--lead" />
          </Reveal>
        </div>

        {(hasItems || hasForm) && (
          <Reveal delay={160} className="ed-contact__card-wrap">
            <div className={`ed-contact__card${hasItems && hasForm ? '' : ' ed-contact__card--single'}`}>
              {/* Left: the contact details on a brand-coloured panel. */}
              {hasItems && (
                <div className="ed-contact__panel">
                  <ul className="ed-contact__list">
                    {items.map((item: any, i: number) => {
                      const href = contactHref(item.icon, item.value)
                      return (
                        <li key={item.id || i} className="ed-contact__item">
                          <span className="ed-contact__icon">
                            <Icon name={item.icon} size={20} color={item.iconColor} />
                          </span>
                          <div>
                            <h3>{item.label}</h3>
                            <p>{href ? <a href={href}>{item.value}</a> : item.value}</p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                  <span className="ed-contact__orb ed-contact__orb--lg" aria-hidden="true" />
                  <span className="ed-contact__orb ed-contact__orb--sm" aria-hidden="true" />
                </div>
              )}

              {/* Right: the form. */}
              {hasForm && (
                <div className="ed-contact__form">
                  <ContactForm
                    formId={String(form.id)}
                    fields={(form.fields || []).map(({ message, ...field }: any) => ({
                      ...field,
                      content: message ? <RichText data={message} /> : undefined,
                    }))}
                    submitLabel={block.submitButtonLabel || form.submitButtonLabel || 'Send Message'}
                    buttonColor={block.buttonColor}
                    redirectUrl={form.confirmationType === 'redirect' ? form.redirect?.url : null}
                    successMessage={
                      hasRichText(form.confirmationMessage) ? (
                        <RichText data={form.confirmationMessage} />
                      ) : undefined
                    }
                  />
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
