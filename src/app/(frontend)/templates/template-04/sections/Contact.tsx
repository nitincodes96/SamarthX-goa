import React from 'react'
import { resolveForm } from '../../shared/cms'
import { contactHref, type FormField } from '../../shared/forms'
import { hasRichText } from '../../shared/RichText'
import ContactForm from './ContactForm'
import { Letterbox } from '../Decor'
import { Icon, RichText, SectionHead } from '../ui'
import type { BlockOf } from '../types'

type ContactBlock = BlockOf<'contactSection'>

export const supportsContact = (block: ContactBlock) => (block.layout || 'modern') === 'modern'

/** Heading, contact rows and a drawn letterbox on the left, the form on a white card on the right. */
export default async function Contact(block: ContactBlock) {
  const form = await resolveForm(block.form)
  const items = block.contactItems || []

  return (
    <section className="t4-section t4-surface" id="contact">
      <div className={`t4-wrap t4-contact ${form?.id ? '' : 't4-contact--solo'}`}>
        <div className="t4-contact__info">
          <SectionHead align="left" heading={block.sectionHeading} description={block.sectionDescription} />
          {items.length > 0 && (
            <ul data-t4-reveal="stagger" className="t4-contact__list">
              {items.map((item, i) => {
                const href = contactHref(item.icon, item.value)
                return (
                  <li key={item.id || i}>
                    <span className="t4-dot">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span>
                      <small>{item.label}</small>
                      {href ? <a href={href}>{item.value}</a> : item.value}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
          {form?.id && <Letterbox />}
        </div>

        {form?.id && (
          <div data-t4-reveal className="t4-contact__form">
            <ContactForm
              formId={String(form.id)}
              fields={(form.fields || []).map((field) => {
                const { message, ...rest } = field as typeof field & { message?: unknown }
                return { ...(rest as FormField), content: message ? <RichText data={message} /> : undefined }
              })}
              submitLabel={block.submitButtonLabel || form.submitButtonLabel || 'Send Message'}
              redirectUrl={form.confirmationType === 'redirect' ? form.redirect?.url : null}
              successMessage={hasRichText(form.confirmationMessage) ? <RichText data={form.confirmationMessage} /> : undefined}
            />
          </div>
        )}
      </div>
    </section>
  )
}
