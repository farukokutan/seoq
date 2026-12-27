import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCms } from '@/lib/payload'
import { getIconSvg } from '@/lib/icons'
import { AgentsClient, type AgentItem } from '@/components/AgentsClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Agents | seoq',
  description: 'Explore all autonomous SEO, GEO, AEO, content, coding, and community agents inside seoq.',
}

export default async function AgentsPage() {
  const payload = await getCms()
  const res = await payload.find({
    collection: 'agents',
    sort: 'sortOrder',
    limit: 50,
  })

  const agents: AgentItem[] = res.docs.map((doc) => ({
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    category: doc.category,
    badge: doc.badge,
    iconSvg: getIconSvg(doc.iconKey),
    description: doc.description,
    capabilities: (doc.capabilities || []).map((c: { text: string }) => ({ text: c.text })),
    cadence: doc.cadence || 'Continuous',
    deliverable: doc.deliverable || 'Verified output',
  }))

  return (
    <div className="sq-container-wide">
      <section className="sq-page-hero">
        <div className="sq-eyebrow">
          <span className="sq-dot" />
          Autonomous Agent Swarm &middot; {agents.length} Specialists
        </div>
        <h1 className="sq-h1">Your Search &amp; Growth Team, Running 24/7.</h1>
        <p className="sq-lead">
          Every seoq agent owns a focused surface across traditional SERPs, AI Overviews, generative citations, technical codebases, and high-intent communities.
        </p>
      </section>

      <div className="sq-stats-bar">
        <div style={{ textAlign: 'center' }}><div className="sq-stat-val">{agents.length}</div><div className="sq-stat-label">Specialized Agents</div></div>
        <div style={{ textAlign: 'center' }}><div className="sq-stat-val">35+</div><div className="sq-stat-label">Connected Surfaces</div></div>
        <div style={{ textAlign: 'center' }}><div className="sq-stat-val">24/7</div><div className="sq-stat-label">Continuous Loops</div></div>
        <div style={{ textAlign: 'center' }}><div className="sq-stat-val">0</div><div className="sq-stat-label">Unverified Citations</div></div>
      </div>

      <AgentsClient agents={agents} />

      <div className="sq-container">
        <div className="sq-cta-band">
          <h2 className="sq-h2">Deploy the full swarm on your domain.</h2>
          <p>Early access seats are onboarded in order. Reserve your spot to connect your first site.</p>
          <Link className="sq-btn sq-btn-primary" href="/#waitlist">Join Waitlist &rarr;</Link>
        </div>
      </div>
    </div>
  )
}
