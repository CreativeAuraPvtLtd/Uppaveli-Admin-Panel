// lib/auth/session.ts - Server-side admin session helpers
// Uses Firebase session cookies (signed JWTs) instead of a forgeable static cookie.

import { cookies } from 'next/headers';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

export const SESSION_COOKIE = '__session';
const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

/**
 * An account is an authorized admin if it carries the `admin` custom claim
 * OR has a document in the `admins` collection (set by scripts/create-admin.js).
 */
async function isAuthorizedAdmin(decoded: { uid: string; admin?: boolean }): Promise<boolean> {
    if (decoded.admin === true) {
        return true;
    }
    const doc = await adminDb.collection('admins').doc(decoded.uid).get();
    return doc.exists;
}

/**
 * Verify a freshly-issued Firebase ID token, ensure the account is an admin,
 * and mint a signed Firebase session cookie. Throws 'not-admin' or rethrows
 * verification errors for the caller to map to a status code.
 */
export async function createAdminSessionCookie(
    idToken: string
): Promise<{ cookie: string; maxAgeMs: number }> {
    const decoded = await adminAuth.verifyIdToken(idToken, true);
    if (!(await isAuthorizedAdmin(decoded))) {
        throw new Error('not-admin');
    }
    const cookie = await adminAuth.createSessionCookie(idToken, {
        expiresIn: SESSION_MAX_AGE_MS,
    });
    return { cookie, maxAgeMs: SESSION_MAX_AGE_MS };
}

/**
 * Read and cryptographically verify the current session cookie.
 * Returns the decoded token for an authorized admin, otherwise null.
 * This is the real auth gate — use it in server components and protected routes.
 */
export async function getVerifiedSession(): Promise<DecodedIdToken | null> {
    const store = await cookies();
    const sessionCookie = store.get(SESSION_COOKIE)?.value;
    if (!sessionCookie) {
        return null;
    }
    try {
        // checkRevoked = true so a logout (revokeRefreshTokens) invalidates it.
        const decoded = await adminAuth.verifySessionCookie(sessionCookie, true);
        if (!(await isAuthorizedAdmin(decoded))) {
            return null;
        }
        return decoded;
    } catch {
        return null;
    }
}
