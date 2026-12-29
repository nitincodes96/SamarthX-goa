import React from 'react'
import { resolveForm } from '../../shared/cms'
import { contactHref, type FormField } from '../../shared/forms'
import { hasRichText } from '../../shared/RichText'
import Reveal from '../motion/Reveal'
import ContactForm from './ContactForm'
import { Icon, RichText, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type ContactBlock = BlockOf<'contactSection'>

/** Template 05 draws the modern contact layout; the classic one keeps the standard block. */
export const supportsContact = (block: ContactBlock) => (block.layout || 'modern') === 'modern'

/** Title, the contact details as colour-blocked cards, and the form on a surface panel. */
export default async function Contact(block: ContactBlock) {
  const form = await resolveForm(block.form)
  const items = block.contactItems || []

  return (
    <section className="t5-section" id="contact">
      <div className="t5-wrap">
        <SectionTitle tagline="Contact" split heading={block.sectionHeading} description={block.sectionDescription} />

        <div className={`t5-contact ${form?.id ? '' : 't5-contact--solo'}`}>
          {items.length > 0 && (
            <Reveal as="ul" stagger className="t5-contact__list">
              {items.map((item, i) => {
                const href = contactHref(item.icon, item.value)
                return (
                  <li key={item.id || i} className={`t5-contact__item t5-contact__item--${['one', 'two'][i % 2]}`}>
                    <span className="t5-ico t5-ico--sm">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span>
                      <small>{item.label}</small>
                      {href ? <a href={href}>{item.value}</a> : item.value}
                    </span>
                  </li>
                )
              })}
            </Reveal>
          )}

          {form?.id && (
            <Reveal className="t5-contact__form" delay={120}>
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
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
