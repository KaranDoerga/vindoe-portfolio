import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://vindoe.nl'
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/contact`, changeFrequency: 'yearly', priority: 0.5 },
  ]
}
