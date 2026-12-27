import type { MetadataRoute } from 'next'
import { getCms } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://seoq.net'
  const staticRoutes = ['', '/agents', '/integrations', '/blog', '/pricing'].map((p) => ({
    url: `${siteUrl}${p}`,
    changeFrequency: 'weekly' as const,
  }))

  try {
    const payload = await getCms()
    const posts = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      limit: 200,
    })
    const postRoutes = posts.docs.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: 'monthly' as const,
    }))
    return [...staticRoutes, ...postRoutes]
  } catch {
    return staticRoutes
  }
}
