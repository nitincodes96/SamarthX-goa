'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from '../shared/icons'
import RevealRoot from './motion/RevealRoot'
import { poppins } from './font'
import { Btn, type BtnVariant } from './ui'
import type { Header as HeaderData, Page } from '@/payload-types'

interface MenuLink {
  key: string
  label: string
  url: string
}

type NavItem = NonNullable<HeaderData['navItems']>[number]

const pageUrl = (page: NonNullable<NavItem['children']>[number]['page']) => {
  if (!page || typeof page !== 'object') return '#'
  const slug = (page as Page).slug
  return slug === 'home' ? '/' : `/goa/${slug}`
}

const childLinks = (item: NavItem): MenuLink[] =>
  (item.children || []).map((child, i) => ({
    key: child.id || String(i),
    label: child.label || (typeof child.page === 'object' ? (child.page as Page)?.title : '') || '',
    url: pageUrl(child.page),
  }))

const isLoginItem = (item: NavItem) => !item.children?.length && /\blogin$/i.test(item.label.trim())

/** The Header global's button styles, in this template's pills. */
const STYLE_TO_VARIANT: Record<string, BtnVariant> = { primary: 'cta', secondary: 'primary', ghost: 'soft' }
const variantOf = (style: string | null | undefined, fallback: BtnVariant): BtnVariant =>
  (style && STYLE_TO_VARIANT[style]) || fallback

const bounded = (value: number | null | undefined, min: number, max: number, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback

/** The header's CMS sizes as CSS variables on the body, so sections know the header's height. */
function headerCss(data: HeaderData) {
  const scope = 'body:where([data-template="template-03"])'
  const look = data.appearance || {}
  const floating = look.style !== 'bar'
  const logoH = bounded(data.leftLogo?.height, 20, 120, 40)
  const crestH = Math.max(bounded(data.centerLogo?.height, 16, 120, 32), logoH)
  const crest = typeof data.centerLogo?.image === 'object' ? data.centerLogo.image : null
  const hasCrest = Boolean(crest?.url || data.centerLogo?.title)
  const crestRatio = crest?.width && crest?.height ? crest.width / crest.height : null
  const crestW = crestRatio
    ? Math.min(520, Math.max(bounded(data.centerLogo?.maxWidth, 40, 520, 300), Math.ceil(crestH * crestRatio)))
    : 520
  const barH = Math.max(bounded(look.barHeight, 48, 140, 72), logoH + 16, crestH + 16)
  const inset = floating ? 24 : 0
  const vars = [
    `--t3-header:${barH + inset}px`,
    `--t3-bar-h:${barH}px`,
    `--t3-logo-h:${logoH}px`,
    `--t3-logo-w:${bounded(data.leftLogo?.maxWidth, 40, 480, 200)}px`,
    `--t3-crest-h:${crestH}px`,
    `--t3-crest-w:${crestW}px`,
    `--t3-nav-size:${bounded(look.navFontSize, 12, 22, 15)}px`,
  ].join(';')
  const phone = hasCrest ? `@media (max-width:719px){${scope}{--t3-header:${96 + inset}px}}` : ''
  return `${scope}{${vars}}${phone}`
}

/** A dropdown that opens on hover, click or keyboard and closes on Escape, outside click or focus leaving. */
function Menu({ label, links, isActive, login = false, active = false, variant = 'primary' }: {
  label: string
  links: MenuLink[]
  isActive: (url: string) => boolean
  login?: boolean
  active?: boolean
  variant?: BtnVariant
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  return (
    <div
      ref={root}
      className={`t3-menu ${open ? 'is-open' : ''} ${login ? 't3-menu--end' : ''}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return
        setOpen(false)
        button.current?.focus()
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={(e) => setOpen(e.detail > 0 || !open)}
        className={login ? `t3-btn t3-btn--${variant} t3-btn--sm` : `t3-nav__link ${active ? 'is-active' : ''}`}
      >
        <span>{label}</span>
        <Icon name="ChevronDown" size={14} className="t3-menu__chevron" />
      </button>
      <div id={panelId} className="t3-menu__panel">
        <ul>
          {links.map((link) => (
            <li key={link.key}>
              <a href={link.url} aria-current={isActive(link.url) ? 'page' : undefined}>
                {link.label}
                <Icon name="ArrowUpRight" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Header({ data }: { data: HeaderData }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setMobileOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const isActive = (url?: string | null) => {
    if (!url || url === '#') return false
    if (url === '/') return pathname === '/'
    return pathname === url || pathname.startsWith(`${url}/`)
  }

  const look = data.appearance || {}
  const groupLogins = look.groupLogins !== false
  const position = look.buttonsPosition || 'right'
  const navItems = data.navItems || []
  const loginItems = groupLogins ? navItems.filter(isLoginItem) : []
  const mainItems = groupLogins ? navItems.filter((item) => !isLoginItem(item)) : navItems
  const loginLinks: MenuLink[] = loginItems.map((item, i) => ({
    key: item.id || String(i),
    label: item.label.trim(),
    url: item.url || '#',
  }))

  const logo = data.leftLogo?.image && typeof data.leftLogo.image === 'object' ? data.leftLogo.image : null
  const crest = data.centerLogo?.image && typeof data.centerLogo.image === 'object' ? data.centerLogo.image : null
  const { title: crestTitle, subtitle: crestSubtitle } = data.centerLogo || {}
  const cta = data.ctaButton?.enabled && data.ctaButton.label ? data.ctaButton : null

  const actions = (cta || loginLinks.length > 0) && (
    <div className="t3-header__actions">
      {cta && (
        <Btn href={cta.url || '#'} size="sm" variant={variantOf(cta.style, 'primary')}>
          {cta.label}
        </Btn>
      )}
      {loginLinks.length > 0 && (
        <Menu
          label={look.loginLabel?.trim() || 'Login'}
          links={loginLinks}
          isActive={isActive}
          login
          variant={variantOf(look.loginStyle, 'cta')}
        />
      )}
    </div>
  )

  const classes = [
    't3-header',
    poppins.variable,
    look.style === 'bar' ? 't3-header--bar' : 't3-header--floating',
    look.sticky === false ? 't3-header--static' : '',
    scrolled ? 'is-scrolled' : '',
    mobileOpen ? 'is-open' : '',
  ]

  return (
    <header id="top" className={classes.filter(Boolean).join(' ')}>
      <style>{headerCss(data)}</style>
      <RevealRoot />
      {data.topBar?.enabled && data.topBar.text && (
        <p
          className="t3-topbar"
          style={data.topBar.backgroundColor ? { background: data.topBar.backgroundColor } : undefined}
        >
          {data.topBar.text}
        </p>
      )}

      <div className="t3-header__bar">
        <div className="t3-header__start">
          <div className="t3-brand">
            {logo?.url ? (
              <a href={data.leftLogo?.url || '/'} className="t3-brand__logo">
                <Image
                  src={logo.url}
                  alt="SamarthX home"
                  width={logo.width || 200}
                  height={logo.height || 80}
                  sizes="180px"
                  priority
                />
              </a>
            ) : (
              <Link href="/" className="t3-brand__text">
                SamarthX
              </Link>
            )}
            {(crest?.url || crestTitle) && (
              <a href={data.centerLogo?.url || '/'} className="t3-brand__crest">
                {crest?.url && (
                  <Image
                    src={crest.url}
                    alt={crestTitle ? '' : 'Government of Goa, Goa State Higher Education Council'}
                    width={crest.width || 300}
                    height={crest.height || 60}
                    unoptimized={/\.svg$/i.test(crest.url)}
                    priority
                  />
                )}
                {(crestTitle || crestSubtitle) && (
                  <span>
                    <strong>{crestTitle}</strong>
                    {crestSubtitle}
                  </span>
                )}
              </a>
            )}
          </div>
          {position === 'left' && actions}
        </div>

        <div className="t3-header__middle">
          <nav className="t3-nav" aria-label="Main">
            {mainItems.map((item, i) => {
              const links = childLinks(item)
              const key = item.id || i
              if (links.length) {
                return (
                  <Menu
                    key={key}
                    label={item.label.trim()}
                    links={links}
                    isActive={isActive}
                    active={links.some((link) => isActive(link.url))}
                  />
                )
              }
              const active = isActive(item.url)
              return (
                <a
                  key={key}
                  href={item.url || '#'}
                  aria-current={active ? 'page' : undefined}
                  className={`t3-nav__link ${active ? 'is-active' : ''}`}
                >
                  {item.label.trim()}
                </a>
              )
            })}
          </nav>
          {position === 'afterNav' && actions}
        </div>

        <div className="t3-header__end">
          {position === 'right' && actions}
          <button
            type="button"
            className="t3-burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="t3-mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="t3-mobile-menu" className="t3-mobile" hidden={!mobileOpen}>
        <nav aria-label="Main">
          <ul className="t3-mobile__list">
            {mainItems.map((item, i) => {
              const links = childLinks(item)
              return (
                <li key={item.id || i}>
                  {links.length ? (
                    <>
                      <p className="t3-mobile__group">{item.label.trim()}</p>
                      <ul>
                        {links.map((link) => (
                          <li key={link.key}>
                            <a href={link.url} aria-current={isActive(link.url) ? 'page' : undefined}>
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <a
                      href={item.url || '#'}
                      className="t3-mobile__link"
                      aria-current={isActive(item.url) ? 'page' : undefined}
                    >
                      {item.label.trim()}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
          {loginLinks.length > 0 && (
            <div className="t3-mobile__logins">
              <p className="t3-mobile__group">{look.loginLabel?.trim() || 'Login'}</p>
              <ul>
                {loginLinks.map((link) => (
                  <li key={link.key}>
                    <a href={link.url}>
                      {link.label}
                      <Icon name="ArrowUpRight" size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {cta && (
            <Btn href={cta.url || '#'} variant="cta">
              {cta.label}
            </Btn>
          )}
        </nav>
      </div>
    </header>
  )
}
