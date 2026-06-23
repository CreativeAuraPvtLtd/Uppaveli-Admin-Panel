// app/(dashboard)/page.tsx - Redesigned Admin Dashboard
'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase'; // Updated import path
import type { Booking, DashboardStats } from '../../types'; // Updated import path
import { PageHeader } from '@/components/layout/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import {
    Hotel,
    DollarSign,
    CalendarCheck,
    Sparkles,
    Compass,
} from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function DashboardPage() {
    const [stats, setStats] = useState<DashboardStats>({
        totalBookings: 0,
        pendingBookings: 0,
        totalRevenue: 0,
        totalUsers: 0,
        todayCheckIns: 0,
        activeSpaAppointments: 0,
        upcomingActivities: 0,
    });

    const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Subscribe to bookings
        const bookingsQuery = query(
            collection(db, 'bookings'),
            orderBy('createdAt', 'desc')
        );

        const unsubBookings = onSnapshot(bookingsQuery, {
            next: (snapshot) => {
                const bookings: Booking[] = [];
                let totalRev = 0;
                let pending = 0;
                let todayCheckins = 0;

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                snapshot.forEach((doc) => {
                    const data = doc.data() as Booking;
                    bookings.push({ ...data, bookingId: doc.id });

                    if (data.status === 'confirmed') {
                        totalRev += data.totalAmount || 0;
                        pending++;
                    }

                    // Check if check-in is today
                    const checkInDate = data.checkIn?.toDate?.() || new Date(data.checkIn);
                    if (checkInDate.toDateString() === today.toDateString()) {
                        todayCheckins++;
                    }
                });

                setRecentBookings(bookings.slice(0, 5));
                setStats(prev => ({
                    ...prev,
                    totalBookings: bookings.length,
                    pendingBookings: pending,
                    totalRevenue: totalRev,
                    todayCheckIns: todayCheckins,
                }));
            },
            error: (error) => {
                if (error.code !== 'permission-denied') {
                    console.error('Error fetching dashboard bookings:', error);
                }
            }
        });

        // Subscribe to spa appointments
        const spaQuery = query(
            collection(db, 'spa_appointments'),
            where('status', 'in', ['pending', 'confirmed'])
        );

        const unsubSpa = onSnapshot(spaQuery, {
            next: (snapshot) => {
                setStats(prev => ({ ...prev, activeSpaAppointments: snapshot.size }));
            },
            error: (error) => {
                if (error.code !== 'permission-denied') console.error("Spa error:", error);
            }
        });

        // Subscribe to activities
        const activitiesQuery = query(
            collection(db, 'activity_bookings'),
            where('status', 'in', ['pending', 'confirmed'])
        );

        const unsubActivities = onSnapshot(activitiesQuery, {
            next: (snapshot) => {
                setStats(prev => ({ ...prev, upcomingActivities: snapshot.size }));
            },
            error: (error) => {
                if (error.code !== 'permission-denied') console.error("Activity error:", error);
            }
        });

        setLoading(false);

        return () => {
            unsubBookings();
            unsubSpa();
            unsubActivities();
        };
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-[#7A8A8D]">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <PageHeader
                title="Dashboard"
                description="Welcome back! Here's what's happening today."
            />

            {/* Primary Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatsCard
                    icon={Hotel}
                    title="Total Bookings"
                    value={stats.totalBookings}
                    subtitle={`${stats.pendingBookings} pending`}
                    color="blue"
                    trend={12.5}
                />
                <StatsCard
                    icon={DollarSign}
                    title="Total Revenue"
                    value={formatCurrency(stats.totalRevenue)}
                    subtitle="From confirmed bookings"
                    color="green"
                    trend={8.3}
                />
                <StatsCard
                    icon={CalendarCheck}
                    title="Today's Check-ins"
                    value={stats.todayCheckIns}
                    subtitle="Arriving today"
                    color="purple"
                />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatsCard
                    icon={Sparkles}
                    title="Spa Appointments"
                    value={stats.activeSpaAppointments}
                    subtitle="Active appointments"
                    color="pink"
                />
                <StatsCard
                    icon={Compass}
                    title="Activity Bookings"
                    value={stats.upcomingActivities}
                    subtitle="Upcoming activities"
                    color="teal"
                />
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-bold text-[#2C3E3F] mb-4">Recent Bookings</h2>
                {recentBookings.length === 0 ? (
                    <p className="text-[#7A8A8D]">No bookings yet</p>
                ) : (
                    <div className="space-y-3">
                        {recentBookings.map((booking) => (
                            <div key={booking.bookingId} className="border-b border-gray-100 last:border-0 pb-3">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-semibold text-[#2C3E3F]">
                                            {booking.guestInfo?.firstName} {booking.guestInfo?.lastName}
                                        </p>
                                        <p className="text-sm text-[#7A8A8D]">
                                            {booking.roomName || `${booking.rooms} room(s)`}
                                        </p>
                                        <p className="text-xs text-[#9CA3AF]">
                                            {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-[#C9A633]">
                                            {formatCurrency(booking.totalAmount || 0)}
                                        </p>
                                        <span className={`text-xs px-2 py-1 rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                'bg-gray-100 text-gray-800'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

