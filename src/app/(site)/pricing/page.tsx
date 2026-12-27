import React from 'react'
import type { Metadata } from 'next'
import { getCms, getSiteSettings } from '@/lib/payload'
import { PricingClient, type PricingPlanItem } from '@/components/PricingClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Pricing | seoq',
  description: 'Preview plans for solo founders, SaaS teams, and agencies. All plans are currently marked Coming Soon.',
}

export default async function PricingPage() {
  const [settings, payload] = await Promise.all([getSiteSettings(), getCms()])
  const res = await payload.find({
    collection: 'pricing-plans',
    sort: 'sortOrder',
    limit: 10,
  })

  const plans: PricingPlanItem[] = res.docs.map((doc) => ({
    id: doc.id,
    badge: doc.badge,
    secondaryBadge: doc.secondaryBadge,
    name: doc.name,
    description: doc.description,
    monthlyPrice: doc.monthlyPrice,
    annualPrice: doc.annualPrice,
    ctaLabel: doc.ctaLabel || 'Coming Soon',
    featured: Boolean(doc.featured),
    features: (doc.features || []).map((f: { text: string }) => ({ text: f.text })),
  }))

  return (
    <div className="sq-container-wide">
      <section className="sq-page-hero" style={{ paddingBottom: '1rem' }}>
        <div className="sq-eyebrow">
          <span className="sq-dot" />
          Preview Pricing &middot; Coming Soon
        </div>
        <h1 className="sq-h1">Scale Your Search Swarm Without Agency Retainers.</h1>
        <p className="sq-lead">
          Start with one domain and add autonomous agents as your organic and AI citation footprint grows.
        </p>
      </section>

      <PricingClient plans={plans} noticeText={settings.pricingNoticeText} />
    </div>
  )
}
