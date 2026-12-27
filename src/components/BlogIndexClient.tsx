'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export interface PostSummary {
  slug: string
  title: string
  category: string
  excerpt: string
  dateDisplay: string
  readTime: string
  issueLabel: string
  featured: boolean
}

const CATEGORIES = ['all', 'GEO', 'AEO', 'SEO', 'Engineering', 'Research', 'Deployment']

export function BlogIndexClient({ posts }: { posts: PostSummary[] }) {
  const [filter, setFilter] = useState('all')

  const featured = posts.find((p) => p.featured) || posts[0]
  const rest = posts.filter((p) => p.slug !== featured?.slug)
  const showFeatured = featured && (filter === 'all' || featured.category === filter)
  const visibleRest = rest.filter((p) => filter === 'all' || p.category === filter)

  return (
    <>
      <div className="sq-controls">
        <div className="sq-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`sq-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? `All (${posts.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      {showFeatured && featured && (
        <Link className="sq-blog-featured" href={`/blog/${featured.slug}`}>
          <div>
            <div className="sq-blog-meta" style={{ marginBottom: '0.85rem' }}>
              <span className="sq-badge">
                <span className="sq-dot" />
                Featured &middot; {featured.category}
              </span>
              <span>{featured.dateDisplay}</span>
              <span>&middot;</span>
              <span>{featured.readTime}</span>
            </div>
            <h2 className="sq-h2" style={{ marginBottom: '0.75rem', lineHeight: 1.2 }}>{featured.title}</h2>
            <p className="sq-card-desc" style={{ fontSize: '0.96rem', marginBottom: '1.25rem' }}>{featured.excerpt}</p>
            <span style={{ fontFamily: 'var(--sq-font-mono)', fontSize: '0.8rem', color: 'var(--sq-fg)' }}>
              Read full playbook &rarr;
            </span>
          </div>
          <div className="sq-blog-visual">
            <svg width="46" height="56" viewBox="-1 -1 15 18" fill="none" shapeRendering="crispEdges" style={{ color: 'var(--sq-fg)', opacity: 0.9 }}>
              <path d="M6 0h1v1H6zM5 1h3v1H5zM4 2h5v1H4zM3 3h7v1H3zM3 4h1v4H3zM9 4h1v4H9zM5 5h1v2H5zM7 5h1v2H7zM3 8h7v1H3zM2 9h9v1H2zM1 10h2v1H1zM4 10h5v1H4zM10 10h2v1h-2zM0 11h2v1H0zM4 11h5v1H4zM11 11h2v1h-2zM0 12h1v1H0zM5 12h3v1H5zM12 12h1v1h-1z" fill="currentColor" />
            </svg>
            <span>{featured.issueLabel} &middot; FIELD GUIDE</span>
            <span style={{ color: 'var(--sq-muted-dim)' }}>SEOQ / RESEARCH</span>
          </div>
        </Link>
      )}

      <div className="sq-grid sq-grid-3">
        {visibleRest.map((p) => (
          <Link key={p.slug} className="sq-card" href={`/blog/${p.slug}`}>
            <div className="sq-blog-meta">
              <span className="sq-badge">{p.category}</span>
              <span>{p.dateDisplay}</span>
              <span>&middot;</span>
              <span>{p.readTime}</span>
            </div>
            <h3 className="sq-card-title" style={{ fontSize: '1.12rem', lineHeight: 1.32 }}>{p.title}</h3>
            <p className="sq-card-desc">{p.excerpt}</p>
            <div style={{ marginTop: 'auto', paddingTop: '0.75rem', fontFamily: 'var(--sq-font-mono)', fontSize: '0.76rem', color: 'var(--sq-fg)' }}>
              Read article &rarr;
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
