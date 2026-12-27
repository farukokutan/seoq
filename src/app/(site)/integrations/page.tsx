import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCms } from '@/lib/payload'
import { getIconSvg } from '@/lib/icons'
import { IntegrationsClient, type IntegrationItem } from '@/components/IntegrationsClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Integrations | seoq',
  description: 'Connect Google, Gemini, ChatGPT, Claude, Perplexity, Reddit, GitHub, WordPress, Webflow, and 30+ more channels.',
}

export default async function IntegrationsPage() {
  const payload = await getCms()
  const res = await payload.find({
    collection: 'integrations',
    sort: 'sortOrder',
    limit: 100,
  })

  const items: IntegrationItem[] = res.docs.map((doc) => ({
    id: doc.id,
    name: doc.name,
    category: doc.category,
    status: doc.status || 'Live',
    iconSvg: getIconSvg(doc.iconKey),
    description: doc.description,
  }))

  return (
    <div className="sq-container-wide">
      <section className="sq-page-hero">
        <div className="sq-eyebrow">
          <span className="sq-dot" />
          {items.length} Native Integrations
        </div>
        <h1 className="sq-h1">Connected to Every Surface That Ranks or Cites.</h1>
        <p className="sq-lead">
          From Google and Bing to ChatGPT, Gemini, Perplexity, Reddit, GitHub, and your headless CMS — seoq unifies signals and publishing under one workspace.
        </p>
      </section>

      <IntegrationsClient items={items} />

      <div className="sq-container">
        <div className="sq-cta-band">
          <h2 className="sq-h2">Need a custom webhook or internal API?</h2>
          <p>Tell us what platform you use and we will prioritize it in the next cohort release.</p>
          <Link className="sq-btn sq-btn-primary" href="/#waitlist">Join Waitlist &rarr;</Link>
        </div>
      </div>
    </div>
  )
}
