import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCms, getSiteSettings } from '@/lib/payload'
import { RichTextView, extractHeadings } from '@/components/RichTextView'
import { WaitlistForm } from '@/components/WaitlistForm'

export const dynamic = 'force-dynamic'

function fmtDate(val: string | Date) {
  return new Date(val).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const payload = await getCms()
  const res = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    limit: 1,
  })
  const post = res.docs[0]
  if (!post) return { title: 'Post Not Found | seoq' }
  return {
    title: `${post.title} | seoq Blog`,
    description: post.excerpt,
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [settings, payload] = await Promise.all([getSiteSettings(), getCms()])
  const res = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    limit: 1,
  })
  const post = res.docs[0]
  if (!post) notFound()

  const relatedRes = await payload.find({
    collection: 'posts',
    where: { slug: { not_equals: slug }, status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 3,
  })

  const headings = extractHeadings(post.content)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://seoq.net'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { '@type': 'Organization', name: post.author || 'seoq Research Team', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'seoq', url: siteUrl },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  }

  return (
    <div className="sq-article-wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }}
      />
      <nav className="sq-breadcrumb" aria-label="Breadcrumb">
        <Link href="/blog">Blog</Link>
        <span>/</span>
        <span>{post.category}</span>
        <span>/</span>
        <span style={{ color: 'var(--sq-fg-soft)' }}>{post.issueLabel || 'ARTICLE'}</span>
      </nav>

      <header className="sq-article-header">
        <div className="sq-blog-meta">
          <span className="sq-badge">
            <span className="sq-dot" />
            {post.category}
          </span>
          <span>{fmtDate(post.publishedAt)}</span>
          <span>&middot;</span>
          <span>{post.readTime || '6 min read'}</span>
        </div>
        <h1 className="sq-article-title">{post.title}</h1>
        <p className="sq-article-excerpt">{post.excerpt}</p>
        <div className="sq-author-row">
          <div className="sq-author-avatar" aria-hidden="true">
            <svg width="16" height="20" viewBox="-1 -1 15 18" fill="none" shapeRendering="crispEdges">
              <path d="M6 0h1v1H6zM5 1h3v1H5zM4 2h5v1H4zM3 3h7v1H3zM3 4h1v4H3zM9 4h1v4H9zM5 5h1v2H5zM7 5h1v2H7zM3 8h7v1H3zM2 9h9v1H2zM1 10h2v1H1zM4 10h5v1H4zM10 10h2v1h-2zM0 11h2v1H0zM4 11h5v1H4zM11 11h2v1h-2z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <div className="sq-author-name">{post.author || 'seoq Research Team'}</div>
            <div className="sq-author-meta">Autonomous Search &amp; AI Visibility</div>
          </div>
        </div>
      </header>

      <div className="sq-article-layout">
        <article className="sq-article-content">
          <RichTextView content={post.content} />

          {settings.newsletterEnabled && (
            <div className="sq-cta-band" style={{ margin: '3rem 0 0', padding: '2rem 1.5rem', textAlign: 'left' }}>
              <div className="sq-eyebrow" style={{ marginBottom: '0.75rem' }}>
                <span className="sq-dot" />
                Newsletter
              </div>
              <h3 style={{ fontFamily: 'var(--sq-font-display)', fontSize: '1.3rem', margin: '0 0 0.4rem' }}>
                Get the next research note via email.
              </h3>
              <p style={{ margin: '0 0 1.25rem', maxWidth: 'none' }}>
                Practical breakdowns on GEO, AEO, and autonomous search engineering.
              </p>
              <WaitlistForm
                type="newsletter"
                placeholder="Enter your work email..."
                buttonText="Subscribe"
                align="left"
              />
            </div>
          )}
        </article>

        <aside className="sq-toc" aria-label="Table of contents">
          <div className="sq-toc-title">On this page</div>
          {headings.map((h) => (
            <a key={h.id} href={`#${h.id}`}>{h.text}</a>
          ))}
          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--sq-border)' }}>
            <Link href="/blog" style={{ fontFamily: 'var(--sq-font-mono)', fontSize: '0.74rem', color: 'var(--sq-fg)' }}>
              &larr; All articles
            </Link>
          </div>
        </aside>
      </div>

      <section className="sq-related">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 className="sq-h2" style={{ fontSize: '1.35rem', margin: 0 }}>Continue Reading</h2>
          <Link href="/blog" style={{ fontFamily: 'var(--sq-font-mono)', fontSize: '0.78rem', color: 'var(--sq-muted)' }}>
            View all posts &rarr;
          </Link>
        </div>
        <div className="sq-grid sq-grid-3">
          {relatedRes.docs.map((r) => (
            <Link key={r.id} className="sq-card" href={`/blog/${r.slug}`}>
              <div className="sq-blog-meta">
                <span className="sq-badge">{r.category}</span>
                <span>{fmtDate(r.publishedAt)}</span>
              </div>
              <h3 className="sq-card-title" style={{ fontSize: '1rem', lineHeight: 1.35 }}>{r.title}</h3>
              <div style={{ marginTop: 'auto', fontFamily: 'var(--sq-font-mono)', fontSize: '0.72rem', color: 'var(--sq-fg)' }}>
                Read article &rarr;
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
