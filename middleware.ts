// middleware.ts - Fast UX redirect for admin routes.
// NOTE: middleware runs on the Edge runtime and cannot verify the Firebase
// session cookie's signature (firebase-admin is Node-only). It only checks for
// the cookie's PRESENCE to redirect unauthenticated users quickly. The real
// cryptographic verification happens server-side in app/(dashboard)/layout.tsx
// via getVerifiedSession(), so a forged/garbage cookie still gets rejected there.
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE = '__session';

export function middleware(request: NextRequest) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

    // Login page: allow through, but bounce already-authenticated users home.
    if (request.nextUrl.pathname === '/login') {
        if (hasSession) {
            return NextResponse.redirect(new URL('/', request.url));
        }
        return NextResponse.next();
    }

    // All other matched (page) routes require a session cookie.
    if (!hasSession) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // Match every page route except Next internals, static files, and API
        // routes (the auth API must be reachable before login; other API routes
        // enforce their own server-side checks).
        '/((?!_next/static|_next/image|favicon.ico|api).*)',
    ],
};
