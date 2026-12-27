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
            <Link className="sq-brand" href="/">
              <SpaceShuttleMascot size="sm" />
              <span>{props.brandName}</span>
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
