import React from 'react'
import type { Metadata } from 'next'
import './globals.css'
import { getSiteSettings } from '@/lib/payload'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'seoq — Autonomous Search & Intelligence Engine',
  description:
    'seoq interconnects semantic vector embeddings, conversational AI search visibility, and grounded editorial workflows.',
}

const faviconSvg =
  '<svg width="32" height="32" viewBox="-2 -2 17 20" fill="none" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect x="-2" y="-2" width="17" height="20" rx="3" fill="#09090b"/><path d="M6 0h1v1H6zM5 1h3v1H5zM4 2h5v1H4zM3 3h7v1H3zM3 4h1v4H3zM9 4h1v4H9zM5 5h1v2H5zM7 5h1v2H7zM3 8h7v1H3zM2 9h9v1H2zM1 10h2v1H1zM4 10h5v1H4zM10 10h2v1h-2zM0 11h2v1H0zM4 11h5v1H4zM11 11h2v1h-2zM0 12h1v1H0zM5 12h3v1H5zM12 12h1v1h-1zM5 13h1v1H5zM7 13h1v1H7zM6 13h1v2H6z" fill="#ffffff"/></svg>'
const faviconUrl = `data:image/svg+xml;base64,${Buffer.from(faviconSvg).toString('base64')}`

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSiteSettings()

  return (
    <html lang="en">
      <head>
        <link rel="icon" href={faviconUrl} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader
          brandName={s.brandName}
          waitlistEnabled={s.waitlistEnabled}
          waitlistButtonText={s.waitlistButtonText}
          announcementEnabled={s.announcementEnabled}
          announcementText={s.announcementText}
          announcementLink={s.announcementLink}
          showAgentsNav={s.showAgentsNav}
          showIntegrationsNav={s.showIntegrationsNav}
          showBlogNav={s.showBlogNav}
          showPricingNav={s.showPricingNav}
        />
        <main>{children}</main>
        <SiteFooter
          copyright={s.footerCopyright}
          showAgentsNav={s.showAgentsNav}
          showIntegrationsNav={s.showIntegrationsNav}
          showBlogNav={s.showBlogNav}
          showPricingNav={s.showPricingNav}
        />
      </body>
    </html>
  )
}
