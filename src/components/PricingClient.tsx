'use client'

import React, { useState } from 'react'

export interface PricingPlanItem {
  id: string | number
  badge: string
  secondaryBadge?: string | null
  name: string
  description: string
  monthlyPrice: string
  annualPrice: string
  ctaLabel: string
  featured: boolean
  features: Array<{ text: string }>
}

const FAQS = [
  {
    q: 'Are payments live right now?',
    a: 'No. Every plan is currently marked Coming Soon with zero billing or credit card collection. You can join the waitlist from the home page to be notified when early access opens.',
  },
  {
    q: 'Can I turn Newsletter or Waitlist signups off from the admin panel?',
    a: 'Yes. Open /admin → Globals → Site Settings and toggle Newsletter Signup Enabled or Waitlist Signup Enabled anytime with zero code changes or redeploys.',
  },
  {
    q: 'Do agents auto-publish without approval?',
    a: 'No. By default every article, community reply draft, and technical SEO change lands in a review queue so your team stays in full control.',
  },
  {
    q: 'Where are collected emails stored on Coolify?',
    a: 'Every signup is stored persistently in the SQLite database inside /data/seoq.db (mounted as a Coolify volume) and can be viewed, searched, or exported as CSV from /admin.',
  },
]

export function PricingClient({ plans, noticeText }: { plans: PricingPlanItem[]; noticeText: string }) {
  const [annual, setAnnual] = useState(false)
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <>
      <div style={{ textAlign: 'center' }}>
        <div className="sq-toggle-wrap" role="group" aria-label="Billing interval">
          <button type="button" className={`sq-toggle-btn ${!annual ? 'active' : ''}`} onClick={() => setAnnual(false)}>
            Monthly
          </button>
          <button type="button" className={`sq-toggle-btn ${annual ? 'active' : ''}`} onClick={() => setAnnual(true)}>
            Annual <span style={{ opacity: 0.7, fontFamily: 'var(--sq-font-mono)', fontSize: '0.72rem' }}>-20%</span>
          </button>
        </div>
        {noticeText && (
          <p style={{ margin: '-1.5rem auto 2.25rem', fontFamily: 'var(--sq-font-mono)', fontSize: '0.75rem', color: 'var(--sq-muted)' }}>
            {noticeText}
          </p>
        )}
      </div>

      <div className="sq-grid sq-grid-3" style={{ marginBottom: '4rem' }}>
        {plans.map((plan) => (
          <div key={plan.id} className={`sq-card sq-price-card ${plan.featured ? 'featured' : ''}`}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                className="sq-badge"
                style={
                  plan.featured
                    ? { background: 'var(--sq-fg)', color: 'var(--sq-bg)', borderColor: 'var(--sq-fg)', fontWeight: 600 }
                    : undefined
                }
              >
                {plan.badge}
              </span>
              {plan.secondaryBadge && (
                <span className="sq-badge" style={{ opacity: plan.featured ? 1 : 0.65 }}>
                  {plan.secondaryBadge}
                </span>
              )}
            </div>
            <div>
              <h2 className="sq-card-title" style={{ fontSize: '1.35rem' }}>{plan.name}</h2>
              <p className="sq-card-desc" style={{ marginTop: '0.35rem', minHeight: '2.9rem' }}>
                {plan.description}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', margin: '0.5rem 0' }}>
              <span className="sq-price-amount">{annual ? plan.annualPrice : plan.monthlyPrice}</span>
              <span className="sq-price-unit">/ month</span>
            </div>
            <button
              type="button"
              disabled
              className={`sq-btn ${plan.featured ? 'sq-btn-primary' : 'sq-btn-ghost'}`}
              style={{ width: '100%', opacity: 0.72, cursor: 'not-allowed' }}
              title="Payments are disabled — coming soon"
            >
              {plan.ctaLabel || 'Coming Soon'}
            </button>
            <ul className="sq-check-list" style={{ marginTop: '0.75rem' }}>
              {plan.features.map((f, idx) => (
                <li key={idx}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="sq-section">
        <div className="sq-section-head">
          <h2 className="sq-h2">Frequently Asked Questions</h2>
        </div>
        <div className="sq-faq">
          {FAQS.map((item, idx) => (
            <div key={idx} className={`sq-faq-item ${openIdx === idx ? 'open' : ''}`}>
              <button type="button" className="sq-faq-q" onClick={() => setOpenIdx(openIdx === idx ? null : idx)}>
                <span>{item.q}</span>
                <span className="sq-faq-plus">+</span>
              </button>
              <div className="sq-faq-a">
                <div className="sq-faq-a-inner">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
