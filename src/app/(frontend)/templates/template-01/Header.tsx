'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from './icons'

interface NavChild {
  page?: { title?: string | null; slug?: string | null } | null
  label?: string | null
  id?: string | null
}

interface NavItem {
  label: string
  url?: string | null
  children?: NavChild[] | null
  id?: string | null
}

interface HeaderData {
  topBar?: {
    enabled?: boolean | null
    text?: string | null
    backgroundColor?: string | null
  } | null
  leftLogo?: {
    image?: any
    url?: string | null
    height?: number | null
    maxWidth?: number | null
  } | null
  centerLogo?: {
    image?: any
    title?: string | null
    subtitle?: string | null
    url?: string | null
    height?: number | null
    maxWidth?: number | null
  } | null
  navAlignment?: 'left' | 'center' | 'right' | null
  navItems?: NavItem[] | null
  ctaButton?: {
    enabled?: boolean | null
    label?: string | null
    url?: string | null
  } | null
}

interface HeaderProps {
  data: HeaderData
}

interface MenuLink {
  key: string
  label: string
  url: string
}

const childLinks = (item: NavItem): MenuLink[] =>
  (item.children || []).map((child, i) => ({
    key: child.id || String(i),
    label: child.label || child.page?.title || '',
    url: child.page?.slug === 'home' ? '/' : `/goa/${child.page?.slug}`,
  }))

const isLoginItem = (item: NavItem) => !item.children?.length && /\blogin$/i.test(item.label.trim())

/** Opens on hover, click or keyboard; closes on Escape or when focus leaves. */
function Dropdown({
  label,
  links,
  active = false,
  isActive,
  variant = 'link',
}: {
  label: React.ReactNode
  links: MenuLink[]
  active?: boolean
  isActive: (url?: string | null) => boolean
  variant?: 'link' | 'button'
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  // Blur alone is not enough: iOS does not focus tapped buttons.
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
      className={`site-drop ${open ? 'is-open' : ''}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return
        setOpen(false)
        button.current?.focus()
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={(e) => setOpen(e.detail > 0 || !open)}
        className={variant === 'button' ? 'site-login' : `site-nav__link ${active ? 'is-active' : ''}`}
      >
        {label}
        <Icon name="ChevronDown" size={14} className="site-drop__chevron" />
      </button>
      <div className="site-drop__panel">
        <ul>
          {links.map((link) => (
            <li key={link.key}>
              <a href={link.url} aria-current={isActive(link.url) ? 'page' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const pathname = usePathname()

  // Page content and full-bleed heroes offset themselves by the real header height.
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const root = document.documentElement
    const observer = new ResizeObserver(() =>
      root.style.setProperty('--site-header-height', `${el.offsetHeight}px`),
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--site-header-height')
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setMobileOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.body.style.overflow = 'hidden'
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const isActive = (url?: string | null) => {
    if (!url || url === '#') return false
    if (url === '/') return pathname === '/'
    return pathname === url || pathname.startsWith(`${url}/`)
  }

  const navItems = data.navItems || []
  // Several "… Login" links collapse into one Login menu, so the bar stays a single row.
  const loginItems = navItems.filter(isLoginItem)
  const groupLogins = loginItems.length > 1
  const mainItems = groupLogins ? navItems.filter((item) => !isLoginItem(item)) : navItems
  const loginLinks = loginItems.map((item, i) => ({
    key: item.id || String(i),
    label: item.label.trim(),
    url: item.url || '#',
  }))

  const logo = data.leftLogo?.image?.url ? data.leftLogo.image : null
  const crest = data.centerLogo?.image?.url ? data.centerLogo.image : null
  const { title: crestTitle, subtitle: crestSubtitle } = data.centerLogo || {}
  const hasCrest = Boolean(crest || crestTitle || crestSubtitle)
  const cta = data.ctaButton?.enabled && data.ctaButton.label ? data.ctaButton : null

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-open' : ''}`}
    >
      {data.topBar?.enabled && data.topBar.text && (
        <p className="site-topbar" style={{ backgroundColor: data.topBar.backgroundColor || undefined }}>
          {data.topBar.text}
        </p>
      )}

      <div className="site-bar">
        {logo ? (
          <a href={data.leftLogo?.url || '/'} className="site-logo">
            <Image
              src={logo.url}
              alt="SamarthX home"
              width={logo.width || 200}
              height={logo.height || 80}
              sizes="280px"
              priority
              style={{
                maxHeight: Math.max(data.leftLogo?.height || 0, 76),
                maxWidth: Math.max(data.leftLogo?.maxWidth || 0, 280),
              }}
            />
          </a>
        ) : (
          <Link href="/" className="site-logo site-logo--text">
            SamarthX
          </Link>
        )}

        {hasCrest && (
          <a href={data.centerLogo?.url || '/'} className="site-crest">
            {crest && (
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

        <nav className="site-nav site-nav--right" aria-label="Main">
          {mainItems.map((item, i) => {
            const links = childLinks(item)
            const key = item.id || i
            if (links.length) {
              return (
                <Dropdown
                  key={key}
                  label={item.label.trim()}
                  links={links}
                  active={links.some((link) => isActive(link.url))}
                  isActive={isActive}
                />
              )
            }
            const active = isActive(item.url)
            return (
              <a
                key={key}
                href={item.url || '#'}
                aria-current={active ? 'page' : undefined}
                className={`site-nav__link ${active ? 'is-active' : ''}`}
              >
                {item.label.trim()}
              </a>
            )
          })}
        </nav>

        <div className="site-actions">
          <div className="site-actions__desktop">
            {groupLogins && <Dropdown label="Login" links={loginLinks} isActive={isActive} variant="button" />}
            {cta && (
              <a href={cta.url || '#'} className="site-login site-login--solid">
                {cta.label}
              </a>
            )}
          </div>
          <button
            type="button"
            className="site-icon-btn site-burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="site-mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} size={26} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="site-mobile-menu" className="site-mobile" aria-label="Main">
          <ul>
            {mainItems.map((item, i) => {
              const links = childLinks(item)
              return (
                <li key={item.id || i}>
                  {links.length ? (
                    <>
                      <p>{item.label.trim()}</p>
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
                      className="site-mobile__main"
                      aria-current={isActive(item.url) ? 'page' : undefined}
                    >
                      {item.label.trim()}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
          {groupLogins && (
            <div className="site-mobile__logins">
              {loginLinks.map((link) => (
                <a key={link.key} href={link.url} className="site-login">
                  {link.label}
                </a>
              ))}
            </div>
          )}
          {cta && (
            <a href={cta.url || '#'} className="site-login site-login--solid">
              {cta.label}
            </a>
          )}
        </nav>
      )}
    </header>
  )
}
