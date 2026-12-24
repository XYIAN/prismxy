import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/site';

const ROUTES = ['', '/about', '/portfolio', '/contact', '/create', '/dashboard', '/privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(route => ({ url: `${SITE_URL}${route}` }));
}
