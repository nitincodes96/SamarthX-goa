'use client'

import React, { useEffect, useId, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from '../shared/icons'
import { interTight } from './font'
import ScrollMeter from './motion/ScrollMeter'
import SmoothScroll, { setScrollLocked } from './motion/SmoothScroll'
import { PillLink } from './ui'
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

type ButtonStyle = 'primary' | 'secondary' | 'ghost'

/** A CMS number within bounds, or the fallback when unset. */
const bounded = (value: number | null | undefined, min: number, max: number, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback

/** The header's CMS sizes as CSS variables on the body, so page sections know the header's height. */
function headerCss(data: HeaderData) {
  const scope = 'body:where([data-template="template-07"])'
  const hasCrest = Boolean(
    (typeof data.centerLogo?.image === 'object' && data.centerLogo.image?.url) || data.centerLogo?.title,
  )
  // Phones: the crest drops to a second row of the bar (56px + 40px).
  const phone = hasCrest
    ? `@media (max-width:719px){${scope}{--t7-header:${96 + (data.appearance?.style !== 'bar' ? 16 : 0)}px}}`
    : ''
  return `${scope}{${headerVars(data)}}${phone}`
}

function headerVars(data: HeaderData) {
  const look = data.appearance || {}
  const floating = look.style !== 'bar'
  const logoH = bounded(data.leftLogo?.height, 20, 120, 40)
  // The department crest is never drawn smaller than the main logo; its width
  // follows its own proportions, so a narrow max width cannot shrink it.
  const crestH = Math.max(bounded(data.centerLogo?.height, 16, 120, 32), logoH)
  const crest = typeof data.centerLogo?.image === 'object' ? data.centerLogo.image : null
  const crestRatio = crest?.width && crest?.height ? crest.width / crest.height : null
  const crestW = crestRatio
    ? Math.min(520, Math.max(bounded(data.centerLogo?.maxWidth, 40, 520, 300), Math.ceil(crestH * crestRatio)))
    : 520
  const barH = Math.max(bounded(look.barHeight, 48, 140, 72), logoH + 16, crestH + 16)
  return [
    `--t7-header: ${barH + (floating ? 16 : 0)}px`,
    `--t7-bar-h: ${barH}px`,
    `--t7-logo-h: ${logoH}px`,
    `--t7-logo-w: ${bounded(data.leftLogo?.maxWidth, 40, 480, 200)}px`,
    `--t7-crest-h: ${crestH}px`,
    `--t7-crest-w: ${crestW}px`,
    `--t7-nav-size: ${bounded(look.navFontSize, 12, 22, 15)}px`,
  ].join(';')
}

/** A panel that opens on hover, click or keyboard and closes on Escape, outside click or focus leaving. */
function MenuPanel({
  label,
  links,
  isActive,
  variant = 'link',
  active = false,
  buttonStyle = 'primary',
}: {
  label: string
  links: MenuLink[]
  isActive: (url: string) => boolean
  variant?: 'link' | 'login'
  active?: boolean
  buttonStyle?: ButtonStyle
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
      className={`t7-menu ${open ? 'is-open' : ''} ${variant === 'login' ? 't7-menu--login' : ''}`}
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
        className={
          variant === 'login'
            ? `t7-btn t7-btn--${buttonStyle} t7-btn--sm`
            : `t7-nav__link ${active ? 'is-active' : ''}`
        }
      >
        {variant === 'login' && <Icon name="LogIn" size={16} />}
        {label}
        <Icon name="ChevronDown" size={14} className="t7-menu__chevron" />
      </button>
      <div id={panelId} className="t7-menu__panel">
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

/**
 * template 07 header: brand and crest, the nav, the CTA and the portal logins
 * gathered under one Login button. Style (floating bar or full-width bar),
 * sizes, nav alignment and button position come from the Header global.
 * Small screens get a menu card.
 * It also runs the template's smooth scrolling, so every page has it.
 */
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
    setScrollLocked(true)
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      setScrollLocked(false)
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
  const loginLabel = look.loginLabel?.trim() || 'Login'

  const logo =
    data.leftLogo?.image && typeof data.leftLogo.image === 'object' ? data.leftLogo.image : null
  const crest =
    data.centerLogo?.image && typeof data.centerLogo.image === 'object'
      ? data.centerLogo.image
      : null
  const { title: crestTitle, subtitle: crestSubtitle } = data.centerLogo || {}
  const cta = data.ctaButton?.enabled && data.ctaButton.label ? data.ctaButton : null

  const actions = (cta || loginLinks.length > 0) && (
    <div className="t7-header__actions">
      {cta && (
        <PillLink
          href={cta.url || '#'}
          variant={(cta.style as ButtonStyle) || 'secondary'}
          className="t7-btn--sm t7-header__cta"
        >
          {cta.label}
        </PillLink>
      )}
      {loginLinks.length > 0 && (
        <MenuPanel
          label={loginLabel}
          links={loginLinks}
          isActive={isActive}
          variant="login"
          buttonStyle={(look.loginStyle as ButtonStyle) || 'primary'}
        />
      )}
    </div>
  )

  const classes = [
    interTight.variable,
    't7-header',
    look.style === 'bar' ? 't7-header--bar' : 't7-header--floating',
    look.sticky === false ? 't7-header--static' : '',
    scrolled ? 'is-scrolled' : '',
    mobileOpen ? 'is-open' : '',
  ]

  return (
    <header id="top" className={classes.filter(Boolean).join(' ')}>
      <style>{headerCss(data)}</style>
      <SmoothScroll />
      {data.topBar?.enabled && data.topBar.text && (
        <p
          className="t7-topbar"
          style={
            data.topBar.backgroundColor ? { background: data.topBar.backgroundColor } : undefined
          }
        >
          {data.topBar.text}
        </p>
      )}

      <div className="t7-header__bar">
        <div className="t7-header__start">
          <div className="t7-brand">
            {logo?.url ? (
              <a href={data.leftLogo?.url || '/'} className="t7-brand__logo">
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
              <Link href="/" className="t7-brand__text">
                SamarthX
              </Link>
            )}
            {(crest?.url || crestTitle) && (
              <a href={data.centerLogo?.url || '/'} className="t7-brand__crest">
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

        <div className="t7-header__middle t7-header__middle--center">
          <nav className="t7-nav" aria-label="Main">
            {mainItems.map((item, i) => {
              const links = childLinks(item)
              const key = item.id || i
              if (links.length) {
                return (
                  <MenuPanel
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
                  className={`t7-nav__link ${active ? 'is-active' : ''}`}
                >
                  {item.label.trim()}
                </a>
              )
            })}
          </nav>
          {position === 'afterNav' && actions}
        </div>

        <div className="t7-header__end">
          {position === 'right' && actions}
          <button
            type="button"
            className="t7-burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="t7-mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
          </button>
        </div>
        <ScrollMeter />
      </div>

      <div id="t7-mobile-menu" className="t7-mobile" hidden={!mobileOpen}>
        <nav aria-label="Main">
          <ul className="t7-mobile__list">
            {mainItems.map((item, i) => {
              const links = childLinks(item)
              return (
                <li key={item.id || i} style={{ '--i': i } as React.CSSProperties}>
                  {links.length ? (
                    <>
                      <p className="t7-mobile__group">{item.label.trim()}</p>
                      <ul>
                        {links.map((link) => (
                          <li key={link.key}>
                            <a
                              href={link.url}
                              aria-current={isActive(link.url) ? 'page' : undefined}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <a
                      href={item.url || '#'}
                      className="t7-mobile__link"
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
            <div className="t7-mobile__logins">
              <p className="t7-mobile__group">Portal login</p>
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
            <a href={cta.url || '#'} className="t7-btn t7-btn--primary">
              {cta.label}
              <Icon name="ArrowRight" size={18} />
            </a>
          )}
        </nav>
      </div>
    </header>
  )
}
