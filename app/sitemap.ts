import type { MetadataRoute } from 'next'

import { getAllPosts } from '@/lib/posts'

const siteUrl = 'https://www.hisedge.org'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...['/about', '/testicular-cancer-awareness', '/resources', '/faq', '/get-involved'].map(
      (path) => ({
        url: `${siteUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: path === '/testicular-cancer-awareness' ? 0.9 : 0.8,
      }),
    ),
    {
      url: `${siteUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/llms.txt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    ...posts,
  ]
}
