'use client'

import React, { useState } from 'react'

export interface IntegrationItem {
  id: string | number
  name: string
  category: string
  status: string
  iconSvg: string
  description: string
}

const CAT_LABELS: Record<string, string> = {
  all: 'All',
  ai: 'AI',
  search: 'Search',
  social: 'Social',
  cms: 'CMS',
  dev: 'Dev',
}

const FULL_LABELS: Record<string, string> = {
  ai: 'AI Model',
  search: 'Search',
  social: 'Social & Content',
  cms: 'CMS & Analytics',
  dev: 'Developer',
}

export function IntegrationsClient({ items }: { items: IntegrationItem[] }) {
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')

  const q = query.trim().toLowerCase()
  const visible = items.filter((item) => {
    const okCat = cat === 'all' || item.category === cat
    const okQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (FULL_LABELS[item.category] || '').toLowerCase().includes(q)
    return okCat && okQ
  })
  const counts = (c: string) => (c === 'all' ? items.length : items.filter((x) => x.category === c).length)

  return (
    <>
      <div className="sq-controls sq-controls-split">
        <div className="sq-tabs">
          {['all', 'ai', 'search', 'social', 'cms', 'dev'].map((c) => (
            <button
              key={c}
              type="button"
              className={`sq-tab ${cat === c ? 'active' : ''}`}
              onClick={() => setCat(c)}
            >
              {CAT_LABELS[c]} ({counts(c)})
            </button>
          ))}
        </div>
        <div className="sq-search-wrap">
          <svg className="sq-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            className="sq-search"
            placeholder="Filter integrations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--sq-muted)', fontFamily: 'var(--sq-font-mono)', fontSize: '0.85rem', padding: '2.5rem 0' }}>
          No integrations match your filter.
        </p>
      ) : (
        <div className="sq-grid sq-grid-4">
          {visible.map((item) => (
            <article key={`${item.name}-${item.id}`} className="sq-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <div className="sq-icon-box" dangerouslySetInnerHTML={{ __html: item.iconSvg }} />
                <span className="sq-badge">{item.status === 'Soon' ? 'Coming Soon' : item.status}</span>
              </div>
              <div>
                <h3 className="sq-card-title">{item.name}</h3>
                <p className="sq-card-desc" style={{ marginTop: '0.35rem' }}>{item.description}</p>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.06)', fontFamily: 'var(--sq-font-mono)', fontSize: '0.7rem', color: 'var(--sq-muted-dim)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {FULL_LABELS[item.category] || item.category}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
