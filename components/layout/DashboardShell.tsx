'use client';

import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { useBookingEmailWatcher } from "@/lib/hooks/useBookingEmailWatcher";

export function DashboardShell({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // ✨ Automatically watches for new bookings and sends confirmation emails
    useBookingEmailWatcher();

    return (
        <div className="flex h-screen bg-[#F9F8F3]">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <TopBar />

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
