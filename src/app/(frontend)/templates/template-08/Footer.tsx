import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { Tracery } from './Decor'
import { fonts } from './font'
import ScrollVar from './motion/ScrollVar'

/** Address, link columns and contact on the dark band, with one window standing on the legal line. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`${fonts} t8-footer t8-ink`}>
      <ScrollVar className="t8-wrap t8-footer__main" start="top 95%" end="clamp(bottom bottom)">
        {(logos.length > 0 || org || lines.length > 0) && (
          <section className="t8-footer__brand" aria-label="Address">
            <FooterLogos logos={logos} className="t8-footer__logos" />
            {(org || lines.length > 0) && (
              <address>
                {org && <span className="t8-footer__org">{org}</span>}
                {lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            )}
          </section>
        )}
        {columns.map((col) => (
          <nav key={col.key} aria-label={col.heading || 'Links'}>
            {col.heading && <h2 className="t8-footer__heading">{col.heading}</h2>}
            <ul className="t8-footer__links">
              {col.links.map((link, i) => (
                <li key={link.id || i}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
        {(reach.length > 0 || socials.length > 0) && (
          <section className="t8-footer__contact" aria-label="Contact">
            {reach.length > 0 && (
              <ul className="t8-footer__reach">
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
              <ul className="t8-footer__social" aria-label="Social media">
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
        <Tracery onScroll className="t8-footer__window" />
      </ScrollVar>
      <div className="t8-footer__legal">
        <div className="t8-wrap">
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
