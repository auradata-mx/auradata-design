import type { MetadataRoute } from 'next';
import { siteUrl } from '@docs/lib/shared';
import { source } from '@docs/lib/source';

export const dynamic = 'force-static';

/** The home and every docs page, with the trailing slash the static server answers without a redirect. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...source.getPages().map((page) => `${page.url}/`)].map((path) => ({ url: siteUrl + path }));
}
