import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://jamunsoap.com'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/checkout/', '/order-success/', '/cart/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
