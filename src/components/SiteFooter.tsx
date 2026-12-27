import React from 'react'
import Link from 'next/link'

export function SiteFooter({
  copyright,
  showAgentsNav,
  showIntegrationsNav,
  showBlogNav,
  showPricingNav,
}: {
  copyright: string
  showAgentsNav: boolean
  showIntegrationsNav: boolean
  showBlogNav: boolean
  showPricingNav: boolean
}) {
  return (
    <footer className="sq-footer">
      <div className="sq-footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/" style={{ fontWeight: 600, color: 'var(--sq-fg)', fontSize: '0.88rem', letterSpacing: '-0.015em' }}>
            seoq<span style={{ fontFamily: 'var(--sq-font-mono)', fontSize: '0.75rem', color: 'var(--sq-muted)' }}>.net</span>
          </Link>
          <div className="sq-footer-links">
            {showAgentsNav && <Link href="/agents">Agents</Link>}
            {showIntegrationsNav && <Link href="/integrations">Integrations</Link>}
            {showBlogNav && <Link href="/blog">Blog</Link>}
            {showPricingNav && <Link href="/pricing">Pricing</Link>}
          </div>
        </div>
        <div className="sq-footer-copy">{copyright}</div>
      </div>
    </footer>
  )
}
