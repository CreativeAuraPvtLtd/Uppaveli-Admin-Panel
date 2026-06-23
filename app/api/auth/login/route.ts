// app/api/auth/login/route.ts - Login API
import { NextRequest, NextResponse } from 'next/server';
import { adminAuth } from '../../../../lib/firebase-admin';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;

export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json();

        if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
            return NextResponse.json(
                { error: 'Admin credentials are not configured' },
                { status: 500 }
            );
        }

        // Master Admin (env vars) fallback — Mechanism A.
        // Returns a custom token; the client signs in with it and then exchanges
        // the resulting ID token for a verified session cookie at /api/auth/session.
        // The real session cookie is never set here, so there is no forgeable
        // "admin_authenticated=true" cookie anymore.
        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            const token = await adminAuth.createCustomToken('admin-user', { admin: true });
            return NextResponse.json({ success: true, token });
        }

        return NextResponse.json(
            { error: 'Invalid username or password' },
            { status: 401 }
        );

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'An error occurred' },
            { status: 500 }
        );
    }
}
