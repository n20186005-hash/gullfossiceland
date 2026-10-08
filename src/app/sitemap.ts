import type { MetadataRoute } from 'next';
import {
  getAbsoluteUrl,
  getHreflang,
  getLocalePath,
  siteConfig,
  type SiteLocale,
} from '@/lib/site';
import { topicSlugs } from '@/lib/topics';

const paths = ['', ...topicSlugs.map((slug) => `/${slug}`)];
const secondaryPaths = ['/privacy-policy', '/terms-of-service', '/cookie-settings'];

function languagesFor(pathname: string) {
  const languages: Record<string, string> = {};

  for (const locale of siteConfig.locales) {
    languages[getHreflang(locale)] = getAbsoluteUrl(getLocalePath(locale, pathname));
  }

  languages['x-default'] = getAbsoluteUrl(getLocalePath(siteConfig.defaultLocale, pathname));

  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const primary = paths.flatMap((pathname) =>
    siteConfig.locales.map((locale: SiteLocale) => ({
      url: getAbsoluteUrl(getLocalePath(locale, pathname)),
      lastModified: now,
      changeFrequency: pathname === '' ? ('weekly' as const) : ('monthly' as const),
      priority: pathname === '' ? 1 : 0.8,
      alternates: { languages: languagesFor(pathname) },
    })),
  );

  const secondary = secondaryPaths.flatMap((pathname) =>
    siteConfig.locales.map((locale: SiteLocale) => ({
      url: getAbsoluteUrl(getLocalePath(locale, pathname)),
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
      alternates: { languages: languagesFor(pathname) },
    })),
  );

  return [...primary, ...secondary];
}
