import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE = 'https://[TODO: production-domain]'

  const serviceRoutes = [
    '/residential-rewiring',
    '/service-panel-upgrade',
    '/ev-charger',
    '/standby-generators',
    '/emergency-electrical',
    '/preventative-maintenance',
    '/commercial-electrical',
  ]

  const serviceUrls: MetadataRoute.Sitemap = serviceRoutes.map(slug => ({
    url: `${BASE}${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/services-page`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/about-us`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/contact-us`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.8 },
    { url: `${BASE}/faq`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/blog-unclogme`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    ...serviceUrls,
  ]
}
