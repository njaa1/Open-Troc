import { NextRequest, NextResponse } from 'next/server';

// User-agents de bots connus malveillants / scrapers agressifs
const BLOCKED_UA_PATTERNS = [
  /sqlmap/i,
  /nikto/i,
  /masscan/i,
  /zgrab/i,
  /python-requests\/[01]\./i,
  /curl\/[0-6]\./i,
  /go-http-client\/1\.1/i,
];

// Chemins sensibles à bloquer (tentatives de scan)
const BLOCKED_PATHS = [
  '/.env',
  '/.git',
  '/wp-admin',
  '/wp-login',
  '/xmlrpc',
  '/admin',
  '/phpmyadmin',
  '/config',
  '/.htaccess',
  '/etc/passwd',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get('user-agent') || '';

  // Bloque les paths de scan
  if (BLOCKED_PATHS.some((p) => pathname.toLowerCase().startsWith(p))) {
    return new NextResponse(null, { status: 404 });
  }

  // Bloque les user-agents malveillants
  if (BLOCKED_UA_PATTERNS.some((re) => re.test(ua))) {
    return new NextResponse(null, { status: 403 });
  }

  // Bloque les requêtes sans user-agent (bots basiques)
  if (!ua || ua.trim().length < 5) {
    return new NextResponse(null, { status: 403 });
  }

  const response = NextResponse.next();

  // Retire les headers qui révèlent la stack technique
  response.headers.delete('X-Powered-By');
  response.headers.set('X-Robots-Tag', 'index, follow');

  return response;
}

export const config = {
  matcher: [
    // Applique à toutes les routes sauf les assets statiques Next.js
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)',
  ],
};
