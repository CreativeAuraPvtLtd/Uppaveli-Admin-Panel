// app/api/auth/logout/route.ts - Logout API
import { NextResponse } from 'next/server';
import { adminAuth } from '@/lib/firebase-admin';
import { getVerifiedSession, SESSION_COOKIE } from '@/lib/auth/session';

export async function POST() {
    // Best-effort: revoke refresh tokens so the session cookie can't be reused.
    try {
        const session = await getVerifiedSession();
        if (session) {
            await adminAuth.revokeRefreshTokens(session.uid);
        }
    } catch {
        // Ignore — we still clear the cookie below.
    }

    const response = NextResponse.json({ success: true });
    response.cookies.delete(SESSION_COOKIE);
    // Clear the legacy cookie too, in case an old session is still around.
    response.cookies.delete('admin_authenticated');
    return response;
}
