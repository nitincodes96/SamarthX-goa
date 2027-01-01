import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { Steps } from './Decor'
import { fonts } from './font'

/** Address, link columns and contact on the dark band, with squares stepping up from its top edge. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`${fonts} t9-footer t9-ink`}>
      <Steps />
      <div className="t9-wrap t9-footer__main">
        {(logos.length > 0 || org || lines.length > 0) && (
          <section className="t9-footer__brand" aria-label="Address">
            <FooterLogos logos={logos} className="t9-footer__logos" />
            {(org || lines.length > 0) && (
              <address>
                {org && <span className="t9-footer__org">{org}</span>}
                {lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            )}
          </section>
        )}
        {columns.map((col) => (
          <nav key={col.key} aria-label={col.heading || 'Links'}>
            {col.heading && <h2 className="t9-footer__heading">{col.heading}</h2>}
            <ul className="t9-footer__links">
              {col.links.map((link, i) => (
                <li key={link.id || i}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
        {(reach.length > 0 || socials.length > 0) && (
          <section className="t9-footer__contact" aria-label="Contact">
            {reach.length > 0 && (
              <ul className="t9-footer__reach">
                {reach.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      <Icon name={item.icon} size={18} />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {socials.length > 0 && (
              <ul className="t9-footer__social" aria-label="Social media">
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
        )}
      </div>
      <div className="t9-footer__legal">
        <div className="t9-wrap">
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
