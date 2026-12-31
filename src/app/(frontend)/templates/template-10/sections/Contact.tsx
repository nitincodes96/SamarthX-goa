import React from 'react'
import { resolveForm } from '../../shared/cms'
import { contactHref, type FormField } from '../../shared/forms'
import { hasRichText } from '../../shared/RichText'
import Aura from '../motion/Aura'
import Reveal from '../motion/Reveal'
import ContactForm from './ContactForm'
import { Icon, RichText, SectionTitle } from '../ui'
import type { BlockOf } from '../types'

type ContactBlock = BlockOf<'contactSection'>

/** template 10 draws the modern contact layout; the classic one keeps the standard block. */
export const supportsContact = (block: ContactBlock) => (block.layout || 'modern') === 'modern'

/** Title and contact details on the left, the form on a white card. */
export default async function Contact(block: ContactBlock) {
  const form = await resolveForm(block.form)
  const items = block.contactItems || []

  return (
    <section className="t10-section" id="contact">
      <Aura className="t10-aura--quiet" />
      <div className="t10-wrap">
        <Reveal className={`t10-contact ${form?.id ? '' : 't10-contact--solo'}`}>
          <div className="t10-contact__intro">
            <SectionTitle
              layout="stack"
              heading={block.sectionHeading}
              description={block.sectionDescription}
            />
            {items.length > 0 && (
              <ul className="t10-contact__list">
                {items.map((item, i) => {
                  const href = contactHref(item.icon, item.value)
                  return (
                    <li key={item.id || i}>
                      <span className="t10-dot t10-dot--lg">
                        <Icon name={item.icon} size={20} />
                      </span>
                      <span className="t10-contact__item">
                        <small>{item.label}</small>
                        {href ? <a href={href}>{item.value}</a> : item.value}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {form?.id && (
            <div className="t10-contact__form">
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
                  hasRichText(form.confirmationMessage) ? (
                    <RichText data={form.confirmationMessage} />
                  ) : undefined
                }
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
