import { NextResponse, type NextRequest } from 'next/server';

const LOCALES = ['fr', 'en'];

/** Envoie / vers /fr, et devine la langue à partir du navigateur. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  const header = request.headers.get('accept-language') ?? '';
  const locale = header.toLowerCase().startsWith('en') ? 'en' : 'fr';
  return NextResponse.redirect(new URL(`/${locale}${pathname === '/' ? '' : pathname}`, request.url));
}

export const config = {
  matcher: ['/((?!api|_next|images|favicon|robots.txt|sitemap.xml|.*\\..*).*)'],
};
