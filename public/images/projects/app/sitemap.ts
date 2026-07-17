import type { MetadataRoute } from 'next';
import { categories, publishedProjects } from '@/content/projects';
import { locales, showServices, siteUrl } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/work',
    '/about',
    '/contact',
    ...(showServices ? ['/services'] : []),
    ...categories.map((c) => `/work/${c.slug}`),
    ...publishedProjects().map((p) => `/work/${p.category}/${p.slug}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: path === '' ? 1 : 0.7,
      alternates: {
        languages: {
          fr: `${siteUrl}/fr${path}`,
          en: `${siteUrl}/en${path}`,
        },
      },
    })),
  );
}
