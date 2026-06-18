import { NextRequest, NextResponse } from 'next/server';

const locales = [
  'en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'pl', 'ru', 'ja',
  'zh-CN', 'zh-TW', 'ko', 'ar', 'he', 'hi', 'tr', 'vi', 'th',
  'id', 'ms', 'tl', 'sv', 'da', 'fi', 'no', 'cs', 'sk', 'hu', 'ro'
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect to default locale
  const defaultLocale = 'en';
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, assets, api)
    '/((?!_next|api|.*\\..*).*)',
  ],
};
