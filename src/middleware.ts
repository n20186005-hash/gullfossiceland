import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { siteConfig, type SiteLocale } from '@/lib/site';

const intlMiddleware = createMiddleware(routing);

const APEX_HOST = 'gullfossiceland.com';

function detectLocaleFromHeader(header: string | null): SiteLocale {
  const value = (header || '').toLowerCase();

  if (value.includes('zh')) {
    return 'zh';
  }

  if (value.includes('is')) {
    return 'is';
  }

  if (value.includes('da')) {
    return 'da';
  }

  return siteConfig.defaultLocale;
}

/** Permanent redirect from the apex domain to the canonical www host. */
function wwwRedirect(request: NextRequest) {
  const host = request.headers.get('host') || '';

  if (host.split(':')[0].toLowerCase() !== APEX_HOST) {
    return null;
  }

  const url = request.nextUrl.clone();
  url.host = `www.${APEX_HOST}`;
  url.protocol = 'https';
  url.port = '';

  return NextResponse.redirect(url, 308);
}

export default function middleware(request: NextRequest) {
  const canonicalHost = wwwRedirect(request);

  if (canonicalHost) {
    return canonicalHost;
  }

  if (request.nextUrl.pathname === '/') {
    const userAgent = request.headers.get('user-agent') || '';
    const isBot = /bot|crawl|spider|slurp|bingpreview/i.test(userAgent);
    const locale = isBot
      ? siteConfig.defaultLocale
      : detectLocaleFromHeader(request.headers.get('accept-language'));

    // Permanent redirect so that `/` and `/en` do not compete in search results.
    const destination = new URL(request.url);
    destination.pathname = `/${locale}`;
    return NextResponse.redirect(destination, isBot ? 308 : 302);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
