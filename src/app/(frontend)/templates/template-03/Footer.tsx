import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { Mosaic } from './Decor'
import { poppins } from './font'

/** Contact and links on periwinkle beside a tile mosaic that runs off the edge of the screen. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`t3-footer ${poppins.variable}`}>
      <div className="t3-footer__main">
        <div className="t3-wrap t3-footer__grid">
          <section className="t3-footer__brand" aria-label="Address">
            <FooterLogos logos={logos} className="t3-footer__logos" />
            {(org || lines.length > 0) && (
              <address>
                {org && <span className="t3-footer__org">{org}</span>}
                {lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            )}
          </section>
          {columns.length > 0 && (
            <div className={`t3-footer__cols t3-footer__cols--n${Math.min(columns.length, 4)}`}>
              {columns.map((col) => (
                <nav key={col.key} aria-label={col.heading || 'Links'}>
                  {col.heading && <h2 className="t3-footer__heading">{col.heading}</h2>}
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
          {(reach.length > 0 || socials.length > 0) && (
            <section className="t3-footer__bar" aria-label="Contact">
              {reach.length > 0 && (
                <ul className="t3-footer__reach">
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
                <ul className="t3-footer__social" aria-label="Social media">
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
        <Mosaic />
      </div>
      <div className="t3-footer__legal">
        <div className="t3-wrap">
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
