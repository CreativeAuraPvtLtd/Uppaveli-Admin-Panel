// Server component: verifies the admin session cookie on every dashboard
// navigation before rendering. This is the real auth gate (middleware only does
// a fast cookie-presence redirect for UX).
import { redirect } from 'next/navigation';
import { getVerifiedSession } from '@/lib/auth/session';
import { DashboardShell } from '@/components/layout/DashboardShell';

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getVerifiedSession();
    if (!session) {
        redirect('/login');
    }

    return <DashboardShell>{children}</DashboardShell>;
}
