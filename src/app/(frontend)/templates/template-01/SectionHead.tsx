import React from 'react'
import RichText, { hasRichText } from './RichText'
import Reveal from './Reveal'

const isFilled = (value: any) => (typeof value === 'object' ? hasRichText(value) : Boolean(value))

/** Section heading and description; each may be plain text or Lexical rich text. */
export default function SectionHead({
  heading,
  description,
  alignment,
}: {
  heading?: any
  description?: any
  alignment?: string | null
}) {
  if (!isFilled(heading) && !isFilled(description)) return null

  return (
    <Reveal className={`ed-head ed-head--${alignment || 'center'}`}>
      {typeof heading === 'object' ? (
        <RichText data={heading} />
      ) : (
        heading && <h2 className="ed-h ed-h--h1">{heading}</h2>
      )}
      {typeof description === 'object' ? (
        <RichText data={description} className="ed-rich--lead" />
      ) : (
        description && <p className="ed-head__text">{description}</p>
      )}
    </Reveal>
  )
}

export function BottomLink({ link }: { link?: any }) {
  if (!link?.enabled || !link.label || !link.url) return null
  return (
    <p className="ed-bottom-link">
      <a href={link.url} className="ed-btn ed-btn--lg">
        {link.label}
      </a>
    </p>
  )
}
