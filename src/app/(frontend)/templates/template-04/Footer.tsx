import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { Campus } from './Decor'
import { fonts } from './font'

/** Evening navy: address and ruled link lists, with the college front in the dusk at the right. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`t4-footer ${fonts}`}>
      <div className="t4-wrap t4-footer__grid">
        <section className="t4-footer__brand" aria-label="Contact">
          <FooterLogos logos={logos} className="t4-footer__logos" />
          {(org || lines.length > 0) && (
            <address>
              {org && <span className="t4-footer__org">{org}</span>}
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          )}
          {reach.length > 0 && (
            <ul className="t4-footer__reach">
              {reach.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <Icon name={item.icon} size={18} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {socials.length > 0 && (
            <ul className="t4-footer__social" aria-label="Social media">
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
        {columns.length > 0 && (
          <div className={`t4-footer__cols t4-footer__cols--n${Math.min(columns.length, 4)}`}>
            {columns.map((col) => (
              <nav key={col.key} aria-label={col.heading || 'Links'}>
                {col.heading && <h2 className="t4-footer__heading">{col.heading}</h2>}
                <ul>
                  {col.links.map((link, i) => (
                    <li key={link.id || i}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        )}
        <Campus className="t4-footer__campus" />
      </div>
      <div className="t4-footer__bar">
        <div className="t4-wrap t4-footer__legal">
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
