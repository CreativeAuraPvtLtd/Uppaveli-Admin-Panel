'use client';


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Hotel,
    CalendarCheck,
    Sparkles,
    UtensilsCrossed,
    Users,
    Settings,
    BarChart3,
    LogOut,
    Compass,
    Bell,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

// Real-time Bookings & Monitoring
const bookingNavigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Activity Bookings', href: '/activities', icon: CalendarCheck, badge: 'bookings' },
    { name: 'Spa Appointments', href: '/spa-appointments', icon: Sparkles, badge: 'spa' },
];

// Content Management
const contentNavigation = [
    { name: 'Notifications', href: '/notifications', icon: Bell },
    { name: 'Experiences', href: '/experiences', icon: Compass },
    { name: 'Spa & Wellness', href: '/spa', icon: Sparkles },

];

// System
const systemNavigation = [
    { name: 'Users', href: '/users', icon: Users },

];

export function Sidebar() {
    const pathname = usePathname();
    const [counts, setCounts] = useState({
        bookings: 0,
        spa: 0,
        activities: 0,
    });

    useEffect(() => {
        // Track combined experience bookings (activities + spa) with 'pending' status
        let totalExperienceBookings = 0;

        const activityQuery = query(collection(db, 'activity_bookings'), where('status', '==', 'pending'));
        const unsubActivities = onSnapshot(activityQuery, {
            next: (snapshot) => {
                totalExperienceBookings = snapshot.size;

                // Also add spa count
                const spaQuery = query(collection(db, 'spa_appointments'), where('status', '==', 'pending'));
                const unsubSpa = onSnapshot(spaQuery, {
                    next: (spaSnapshot) => {
                        setCounts({
                            bookings: totalExperienceBookings + spaSnapshot.size,
                            spa: 0, // Not used anymore
                            activities: 0, // Not used anymore
                        });
                    },
                    error: (error) => {
                        if (error.code !== 'permission-denied') {
                            console.error('Error in Spa Sidebar listener:', error);
                        }
                    }
                });
            },
            error: (error) => {
                if (error.code !== 'permission-denied') {
                    console.error('Error in Activities Sidebar listener:', error);
                }
            }
        });

        return () => {
            // Cleanup will be handled by the nested unsubscribe
        };
    }, []);

    const handleLogout = async () => {
        try {
            // Revoke + clear the server session cookie...
            await fetch('/api/auth/logout', { method: 'POST' });
            // ...and sign out the Firebase client SDK session.
            const { auth } = await import('@/lib/firebase');
            const { signOut } = await import('firebase/auth');
            await signOut(auth);
        } catch {
            // Fall through to the redirect regardless.
        }
        window.location.href = '/login';
    };

    return (
        <aside className="w-[280px] bg-white border-r border-gray-200 flex flex-col h-screen">
            {/* Logo Area */}
            <div className="p-6 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#C9A633] rounded-lg flex items-center justify-center">
                        <Hotel className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-[#2C3E3F]">Uppuveli Hotel</h1>
                        <p className="text-xs text-[#7A8A8D]">Admin Panel</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {/* Real-time Bookings Section */}
                <div className="mb-4">
                    <p className="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Real-time Monitoring
                    </p>
                    {bookingNavigation.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/' && pathname.startsWith(item.href + '/'));

                        const count = item.badge ? counts[item.badge as keyof typeof counts] : 0;

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all group',
                                    isActive
                                        ? 'bg-[#C9A633] text-white shadow-sm'
                                        : 'text-[#2C3E3F] hover:bg-[#FEF3C7] hover:text-[#C9A633]'
                                )}
                            >
                                <div className="flex items-center">
                                    <item.icon className="w-5 h-5 mr-3" />
                                    <span>{item.name}</span>
                                </div>
                                {count > 0 && (
                                    <span className={cn(
                                        "px-2 py-0.5 rounded-full text-xs font-bold",
                                        isActive
                                            ? "bg-white text-[#C9A633]"
                                            : "bg-[#C9A633] text-white"
                                    )}>
                                        {count}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 my-4"></div>

                {/* Content Management Section */}
                <div className="mb-4">
                    <p className="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Content Management
                    </p>
                    {contentNavigation.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/' && pathname.startsWith(item.href + '/'));

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all',
                                    isActive
                                        ? 'bg-[#C9A633] text-white shadow-sm'
                                        : 'text-[#2C3E3F] hover:bg-[#FEF3C7] hover:text-[#C9A633]'
                                )}
                            >
                                <item.icon className="w-5 h-5 mr-3" />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-200 my-4"></div>

                {/* System Section */}
                <div>
                    {systemNavigation.map((item) => {
                        const isActive = pathname === item.href ||
                            (item.href !== '/' && pathname.startsWith(item.href));

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all',
                                    isActive
                                        ? 'bg-[#C9A633] text-white shadow-sm'
                                        : 'text-[#2C3E3F] hover:bg-[#FEF3C7] hover:text-[#C9A633]'
                                )}
                            >
                                <item.icon className="w-5 h-5 mr-3" />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* User Profile & Logout */}
            <div className="p-4 border-t border-gray-200">
                <div className="mb-4 px-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-[#FEF3C7] rounded-full flex items-center justify-center">
                            <span className="text-[#C9A633] font-semibold text-sm">AD</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#2C3E3F] truncate">Admin User</p>
                            <p className="text-xs text-[#7A8A8D]">admin@uppuveli.com</p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-medium rounded-lg transition-colors"
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
