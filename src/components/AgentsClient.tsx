'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'

export interface AgentItem {
  id: string | number
  slug: string
  name: string
  category: string
  badge: string
  iconSvg: string
  description: string
  capabilities: Array<{ text: string }>
  cadence: string
  deliverable: string
}

const CAT_LABELS: Record<string, string> = {
  all: 'All',
  search: 'Search & AI',
  content: 'Content',
  social: 'Social & Distribution',
  technical: 'Technical',
}

export function AgentsClient({ agents }: { agents: AgentItem[] }) {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState<AgentItem | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const visible = filter === 'all' ? agents : agents.filter((a) => a.category === filter)
  const counts = (cat: string) => (cat === 'all' ? agents.length : agents.filter((a) => a.category === cat).length)

  return (
    <>
      <div className="sq-controls">
        <div className="sq-tabs">
          {['all', 'search', 'content', 'social', 'technical'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`sq-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {CAT_LABELS[cat]} ({counts(cat)})
            </button>
          ))}
        </div>
      </div>

      <div className="sq-grid sq-grid-3">
        {visible.map((a) => (
          <article
            key={a.slug}
            className="sq-card"
            style={{ cursor: 'pointer' }}
            onClick={() => setSelected(a)}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div className="sq-icon-box" dangerouslySetInnerHTML={{ __html: a.iconSvg }} />
              <span className="sq-badge">
                <span className="sq-dot" />
                {a.badge}
              </span>
            </div>
            <div>
              <h3 className="sq-card-title">{a.name}</h3>
              <p className="sq-card-desc" style={{ marginTop: '0.4rem' }}>{a.description}</p>
            </div>
            <ul className="sq-check-list" style={{ marginTop: 'auto' }}>
              {a.capabilities.map((cap, idx) => (
                <li key={idx}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{cap.text}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.07)', fontFamily: 'var(--sq-font-mono)', fontSize: '0.72rem', color: 'var(--sq-muted)' }}>
              <span>RUN: {a.cadence}</span>
              <span style={{ color: 'var(--sq-fg)' }}>Inspect &rarr;</span>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="sq-modal-backdrop open"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div className="sq-modal">
            <button type="button" className="sq-modal-close" aria-label="Close" onClick={() => setSelected(null)}>
              &times;
            </button>
            <div className="sq-eyebrow" style={{ marginBottom: '0.75rem' }}>
              <span className="sq-dot" />
              {selected.badge} &middot; {selected.cadence}
            </div>
            <h2 className="sq-h2" style={{ marginBottom: '0.5rem' }}>{selected.name}</h2>
            <p className="sq-card-desc" style={{ fontSize: '0.96rem', marginBottom: '1.25rem' }}>{selected.description}</p>
            <div className="sq-stats-bar" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', marginBottom: '1.25rem' }}>
              <div>
                <div className="sq-stat-label">Schedule</div>
                <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{selected.cadence}</div>
              </div>
              <div>
                <div className="sq-stat-label">Primary Deliverable</div>
                <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>{selected.deliverable}</div>
              </div>
            </div>
            <div className="sq-stat-label" style={{ marginBottom: '0.6rem' }}>Autonomous Capabilities</div>
            <ul className="sq-check-list" style={{ marginBottom: '1.5rem' }}>
              {selected.capabilities.map((cap, idx) => (
                <li key={idx}>
                  <span>&mdash;</span>
                  <span>{cap.text}</span>
                </li>
              ))}
            </ul>
            <Link className="sq-btn sq-btn-primary" href="/#waitlist">
              Join Waitlist for {selected.name}
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
