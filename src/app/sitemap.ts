import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE.url}/privacy/`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${SITE.url}/delete-account/`,
      lastModified: new Date('2026-12-16'),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];
}
