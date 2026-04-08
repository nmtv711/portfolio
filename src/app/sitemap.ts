import type { MetadataRoute } from 'next';
import { getAllProductSlugs } from '@/data/products';
import { getBaseUrl } from '@/utils/Helpers';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const routes = ['', '/products', '/cv'];
  const productRoutes = getAllProductSlugs().map(
    (slug) => `/products/${slug}` as const
  );
  const allRoutes = [...routes, ...productRoutes];

  return allRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
