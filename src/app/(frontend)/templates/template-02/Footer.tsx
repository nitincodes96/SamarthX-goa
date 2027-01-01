import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { poppins } from './font'

/** Brand panel: logos, address and pill links beside ruled link lists. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`t2-footer ${poppins.variable}`}>
      <div className="t2-wrap t2-footer__grid">
        <section className="t2-footer__brand" aria-label="Contact">
          <FooterLogos logos={logos} className="t2-footer__logos" />
          {(org || lines.length > 0) && (
            <address>
              {org && <span className="t2-footer__org">{org}</span>}
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          )}
          {reach.length > 0 && (
            <ul className="t2-footer__reach">
              {reach.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span className="t2-footer__chip">
                      <Icon name={item.icon} size={18} />
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
        {columns.length > 0 && (
          <div className={`t2-footer__cols t2-footer__cols--n${Math.min(columns.length, 4)}`}>
            {columns.map((col) => (
              <nav key={col.key} aria-label={col.heading || 'Links'}>
                {col.heading && <h2 className="t2-footer__heading">{col.heading}</h2>}
                <ul>
                  {col.links.map((link, i) => (
                    <li key={link.id || i}>
                      <FooterLink link={link}>
                        {link.label}
                        <Icon name="ArrowRight" size={16} />
                      </FooterLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        )}
      </div>
      <div className="t2-wrap">
        <div className="t2-footer__legal">
          <p>{copyright}</p>
          <FooterStatus label={props.data.lastUpdated?.label} date={props.lastUpdated} />
          {meta.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {socials.length > 0 && (
            <ul className="t2-footer__social" aria-label="Social media">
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
        </div>
      </div>
    </footer>
  )
}
