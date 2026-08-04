import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

const routes = [
  { path: '/', priority: 1 },
  { path: '/solutions', priority: 0.9 },
  { path: '/international', priority: 0.9 },
  { path: '/industries', priority: 0.7 },
  { path: '/about', priority: 0.7 },
  { path: '/profile', priority: 0.5 },
  { path: '/insights', priority: 0.5 },
  { path: '/contact', priority: 0.8 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: r.priority,
  }));
}
