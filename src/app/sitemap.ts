import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jamunsoap.com'

  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/product/jadui-jamun-soap',
    '/track-order',
    '/privacy-policy',
    '/terms',
    '/shipping-policy',
    '/refund-policy',
  ]

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : route.includes('/product') ? 0.9 : 0.8,
  }))
}
