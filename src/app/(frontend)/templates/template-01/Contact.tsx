import React from 'react'
import Icon from './icons'
import RichText, { hasRichText } from './RichText'
import Reveal from './Reveal'
import ContactForm from './ContactForm'
import { contactHref } from '../shared/forms'
import { resolveForm } from '../shared/cms'

export const supportsContact = (block: any) => (block.layout || 'modern') === 'modern'

export default async function Contact(block: any) {
  const form: any = await resolveForm(block.form)
  const items: any[] = block.contactItems || []
  const hasItems = items.length > 0
  const hasForm = Boolean(form?.id)

  return (
    <section className="ed-contact" style={{ backgroundColor: block.backgroundColor || undefined }}>
      <div className="ed-container">
        <Reveal className="ed-head">
          <RichText data={block.sectionHeading} />
          <RichText data={block.sectionDescription} className="ed-rich--lead" />
        </Reveal>

        {(hasItems || hasForm) && (
          <Reveal delay={80}>
            <div className={`ed-contact__card${hasItems && hasForm ? '' : ' ed-contact__card--single'}`}>
              {hasItems && (
                <div className="ed-contact__panel">
                  <ul className="ed-contact__list">
                    {items.map((item: any, i: number) => {
                      const href = contactHref(item.icon, item.value)
                      return (
                        <li key={item.id || i} className="ed-contact__item">
                          <Icon name={item.icon} size={24} />
                          <div>
                            <h3>{item.label}</h3>
                            <p>{href ? <a href={href}>{item.value}</a> : item.value}</p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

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
