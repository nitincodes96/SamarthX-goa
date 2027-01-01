import React from 'react'
import Icon from '../shared/icons'
import { FooterLink, FooterLogos, FooterStatus, footerContent, type FooterProps } from '../shared/footer'
import { inter } from './font'

const TRACES = [
  'M0 90H150C190 90 190 130 230 130H420',
  'M0 200H90C130 200 130 165 170 165H300C340 165 340 205 380 205H480',
  'M250 0V50C250 84 330 70 330 104V165',
]

const NODES = [
  [230, 130, 34],
  [330, 165, 26],
  [420, 130, 40],
  [150, 90, 22],
  [380, 205, 24],
]

/** Contact panel in the brand colour with a circuit running through it, wired to the link lists below. */
export default function Footer(props: FooterProps) {
  const { org, lines, logos, reach, socials, columns, copyright, meta } = footerContent(props)

  return (
    <footer className={`t5-footer ${inter.variable}`}>
      <div className="t5-wrap">
        <section className="t5-footer__panel" aria-label="Contact">
          <svg className="t5-footer__art" viewBox="0 0 480 280" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="t5-footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0v40" />
              </pattern>
            </defs>
            <rect className="t5-footer__mesh" width="480" height="280" fill="url(#t5-footer-grid)" />
            {TRACES.map((d, i) => (
              <React.Fragment key={d}>
                <path className="t5-trace" d={d} />
                <path className="t5-pulse" d={d} pathLength={1} style={{ animationDelay: `${i * 1.3}s` }} />
              </React.Fragment>
            ))}
            {NODES.map(([x, y, s]) => (
              <g key={`${x}-${y}`} className="t5-footer__node">
                <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={s * 0.22} />
                <rect x={x - s / 6} y={y - s / 6} width={s / 3} height={s / 3} rx={s * 0.08} />
              </g>
            ))}
          </svg>
          {(org || lines.length > 0) && (
            <address>
              {org && <span className="t5-footer__org">{org}</span>}
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          )}
          {reach.length > 0 && (
            <ul className="t5-footer__reach">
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
        </section>
        <div className="t5-footer__grid">
          <div className="t5-footer__brand">
            <FooterLogos logos={logos} className="t5-footer__logos" />
            {socials.length > 0 && (
              <ul className="t5-footer__social" aria-label="Social media">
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
          {columns.length > 0 && (
            <div className={`t5-footer__cols t5-footer__cols--n${Math.min(columns.length, 4)}`}>
              {columns.map((col) => (
                <nav key={col.key} aria-label={col.heading || 'Links'}>
                  {col.heading && <h2 className="t5-footer__heading">{col.heading}</h2>}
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
        </div>
      </div>
      <div className="t5-footer__bar">
        <div className="t5-wrap t5-footer__legal">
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
