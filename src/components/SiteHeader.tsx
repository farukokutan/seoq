'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SpaceShuttleMascot } from './SpaceShuttleMascot'

export interface HeaderProps {
  brandName: string
  waitlistEnabled: boolean
  waitlistButtonText: string
  announcementEnabled: boolean
  announcementText: string
  announcementLink: string
  showAgentsNav: boolean
  showIntegrationsNav: boolean
  showBlogNav: boolean
  showPricingNav: boolean
}

export function SiteHeader(props: HeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    props.showAgentsNav ? { href: '/agents', label: 'Agents' } : null,
    props.showIntegrationsNav ? { href: '/integrations', label: 'Integrations' } : null,
    props.showBlogNav ? { href: '/blog', label: 'Blog' } : null,
    props.showPricingNav ? { href: '/pricing', label: 'Pricing' } : null,
  ].filter(Boolean) as Array<{ href: string; label: string }>

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  const safeAnnouncementLink =
    props.announcementLink &&
    (props.announcementLink.startsWith('/') || props.announcementLink.startsWith('https://'))
      ? props.announcementLink
      : '/agents'

  return (
    <>
      <div className="sq-corner-grid left" aria-hidden="true" />
      <div className="sq-corner-grid right" aria-hidden="true" />
      {props.announcementEnabled && props.announcementText && (
        <div className="sq-announcement">
          <Link href={safeAnnouncementLink}>
            <span className="sq-dot" />
            <span>{props.announcementText}</span>
            <span>&rarr;</span>
          </Link>
        </div>
      )}
      <header className="sq-header">
        <div className="sq-header-wrap">
          <div className="sq-header-inner">
            <Link className="sq-brand" href="/" aria-label="seoq">
              <SpaceShuttleMascot size="sm" />
              <svg
                viewBox="0 0 28 9"
                height="21"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                shapeRendering="crispEdges"
                className="sq-wordmark"
                aria-hidden="true"
              >
                <path d="M1 0h3v1H1zM0 1h1v2H0zM4 1h1v1H4zM1 3h3v1H1zM4 4h1v2H4zM0 5h1v1H0zM1 6h3v1H1z" fill="#FFFFFF" />
                <path d="M8 0h3v1H8zM7 1h1v5H7zM11 1h1v3H11zM8 3h3v1H8zM11 5h1v1H11zM8 6h3v1H8z" fill="#FFFFFF" />
                <path d="M15 0h3v1H15zM14 1h1v5H14zM18 1h1v5H18zM15 6h3v1H15z" fill="#FFFFFF" />
                <path d="M22 0h3v1H22zM21 1h1v5H21zM25 1h1v5H25zM22 6h4v1H22zM26 7h1v1H26zM27 8h1v1H27z" fill="#FF6B2B" />
              </svg>
            </Link>
            <nav className="sq-nav" aria-label="Main">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="sq-header-actions">
              {props.waitlistEnabled && (
                <Link className="sq-btn sq-btn-primary" href="/#waitlist">
                  <span>{props.waitlistButtonText}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              )}
              <button
                type="button"
                className="sq-mobile-toggle"
                aria-label="Toggle Menu"
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {open && (
          <nav className="sq-mobile-menu open" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={isActive(l.href) ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  )
}
