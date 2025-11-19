import { token } from '@/lib/token-service';
import { type NextRequest, NextResponse } from 'next/server';
import { PublicPages } from './src/config/public-pages';

export function middleware(request: NextRequest) {
  const isLoggedIn = !!request.cookies.get(token.accessToken);

  if (!isLoggedIn) {
    return NextResponse.redirect(new URL(PublicPages.LOGIN, request.url));
  }
  return NextResponse.next();
}
// ! не работает запрет!!!!!
export const config = {
  matcher: '/dashboard/:path*',
};
