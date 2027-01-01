import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { interTight } from './font'
import ScrollVar from './motion/ScrollVar'

/** The footer as a flight of steps: address, link columns and contact, each block one step higher than the last. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  const steps = [
    (logos.length > 0 || org || lines.length > 0) && (
      <section key="brand" aria-label="Address">
        <FooterLogos logos={logos} className="t7-footer__logos" />
        {(org || lines.length > 0) && (
          <address>
            {org && <span className="t7-footer__org">{org}</span>}
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
        )}
      </section>
    ),
    ...columns.map((col) => (
      <nav key={col.key} aria-label={col.heading || 'Links'}>
        {col.heading && <h2 className="t7-footer__heading">{col.heading}</h2>}
        <ul className="t7-footer__links">
          {col.links.map((link, i) => (
            <li key={link.id || i}>
              <FooterLink link={link} />
            </li>
          ))}
        </ul>
      </nav>
    )),
    (reach.length > 0 || socials.length > 0) && (
      <section key="contact" className="t7-ink" aria-label="Contact">
        {reach.length > 0 && (
          <ul className="t7-footer__reach">
            {reach.map((item) => (
              <li key={item.href}>
                <a href={item.href}>
                  <Icon name={item.icon} size={20} />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {socials.length > 0 && (
          <ul className="t7-footer__social" aria-label="Social media">
            {socials.map((social) => (
              <li key={social.key}>
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={social.icon} size={18} />
                  <span className="sr-only">{social.label}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    ),
  ].filter((step): step is React.JSX.Element => Boolean(step))

  return (
    <footer className={`${interTight.variable} t7-footer`}>
      {steps.length > 0 && (
        <ScrollVar
          className="t7-wrap t7-footer__steps"
          start="top bottom"
          end="clamp(bottom bottom)"
          style={{ '--n': steps.length } as React.CSSProperties}
        >
          {steps.map((step, i) => (
            <div key={step.key} className="t7-footer__step" style={{ '--i': i } as React.CSSProperties}>
              {step}
            </div>
          ))}
        </ScrollVar>
      )}
      <div className="t7-footer__legal">
        <div className="t7-wrap">
          <p>{copyright}</p>
          <FooterStatus label={props.data.lastUpdated?.label} date={props.lastUpdated} />
          {meta.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </footer>
  )
}
