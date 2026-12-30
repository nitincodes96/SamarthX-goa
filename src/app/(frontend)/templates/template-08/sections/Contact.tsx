import React from 'react'
import { resolveForm } from '../../shared/cms'
import { contactHref, type FormField } from '../../shared/forms'
import { hasRichText } from '../../shared/RichText'
import Reveal from '../motion/Reveal'
import ContactForm from './ContactForm'
import { Icon, RichText, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type ContactBlock = BlockOf<'contactSection'>

/** template 08 draws the modern contact layout; the classic one keeps the standard block. */
export const supportsContact = (block: ContactBlock) => (block.layout || 'modern') === 'modern'

/** Title, then contact details as ruled rows with the form beside them. */
export default async function Contact(block: ContactBlock) {
  const form = await resolveForm(block.form)
  const items = block.contactItems || []

  return (
    <section className="t8-section" id="contact">
      <div className="t8-wrap">
        <SectionTitle heading={block.sectionHeading} description={block.sectionDescription} />

        <Reveal className={`t8-contact ${form?.id && items.length ? '' : 't8-contact--solo'}`}>
          {items.length > 0 && (
            <ul className="t8-contact__list">
              {items.map((item, i) => {
                const href = contactHref(item.icon, item.value)
                return (
                  <li key={item.id || i}>
                    <Icon name={item.icon} size={24} />
                    <span>
                      <small>{item.label}</small>
                      {href ? <a href={href}>{item.value}</a> : item.value}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}

          {form?.id && (
            <div className="t8-contact__form">
              <ContactForm
                formId={String(form.id)}
                fields={(form.fields || []).map((field) => {
                  const { message, ...rest } = field as typeof field & { message?: unknown }
                  return {
                    ...(rest as FormField),
                    content: message ? <RichText data={message} /> : undefined,
                  }
                })}
                submitLabel={block.submitButtonLabel || form.submitButtonLabel || 'Send Message'}
                redirectUrl={form.confirmationType === 'redirect' ? form.redirect?.url : null}
                successMessage={
                  hasRichText(form.confirmationMessage) ? <RichText data={form.confirmationMessage} /> : undefined
                }
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
