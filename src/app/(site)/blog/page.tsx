import React from 'react'
import type { Metadata } from 'next'
import { getCms } from '@/lib/payload'
import { BlogIndexClient, type PostSummary } from '@/components/BlogIndexClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog | seoq',
  description: 'In-depth playbooks, research notes, and engineering breakdowns on SEO, GEO, AEO, and autonomous search systems.',
}

function fmtDate(val: string | Date) {
  return new Date(val).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

export default async function BlogPage() {
  const payload = await getCms()
  const res = await payload.find({
    collection: 'posts',
    where: { status: { equals: 'published' } },
    sort: '-publishedAt',
    limit: 50,
  })

  const posts: PostSummary[] = res.docs.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    excerpt: p.excerpt,
    dateDisplay: fmtDate(p.publishedAt),
    readTime: p.readTime || '6 min read',
    issueLabel: p.issueLabel || 'ISSUE',
    featured: Boolean(p.featured),
  }))

  return (
    <div className="sq-container-wide">
      <section className="sq-page-hero">
        <div className="sq-eyebrow">
          <span className="sq-dot" />
          seoq Research &amp; Notes
        </div>
        <h1 className="sq-h1">Notes on Autonomous Search, GEO &amp; Growth.</h1>
        <p className="sq-lead">
          In-depth playbooks, engineering breakdowns, and experiments managed live from Payload CMS.
        </p>
      </section>

      <BlogIndexClient posts={posts} />
    </div>
  )
}
