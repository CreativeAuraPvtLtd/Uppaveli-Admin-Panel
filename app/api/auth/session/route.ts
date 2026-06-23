// app/api/auth/session/route.ts
// Exchanges a freshly-issued Firebase ID token for a secure, server-verified
// admin session cookie. This is the server side of the login bridge.
import { NextRequest, NextResponse } from 'next/server';
import { createAdminSessionCookie, SESSION_COOKIE } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
    try {
        const { idToken } = await request.json();

        if (!idToken || typeof idToken !== 'string') {
            return NextResponse.json({ error: 'Missing idToken' }, { status: 400 });
        }

        const { cookie, maxAgeMs } = await createAdminSessionCookie(idToken);

        const response = NextResponse.json({ success: true });
        response.cookies.set(SESSION_COOKIE, cookie, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: Math.floor(maxAgeMs / 1000),
        });
        return response;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : '';
        const status = message === 'not-admin' ? 403 : 401;
        return NextResponse.json(
            {
                error:
                    status === 403
                        ? 'This account is not authorized as an admin'
                        : 'Invalid or expired credentials',
            },
            { status }
        );
    }
}
