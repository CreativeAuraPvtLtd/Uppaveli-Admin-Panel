// app/bookings/page.tsx - Experience Bookings Management (Activities + Spa)
'use client';

import { useEffect, useState, useMemo } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, where, Timestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { Booking } from '../../../types';

export default function ExperienceBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'upcoming' | 'past'>('all');

    useEffect(() => {
        const bookingsQuery = query(
            collection(db, 'activity_bookings'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(bookingsQuery, {
            next: (snapshot) => {
                const bookingsData: Booking[] = [];
                snapshot.forEach((doc) => {
                    bookingsData.push({ ...doc.data() as Booking, bookingId: doc.id });
                });
                setBookings(bookingsData);
                setLoading(false);
            },
            error: (error) => {
                if (error.code === 'permission-denied') {
                    console.warn('Permission denied for bookings. Ensure you are an admin.');
                    setLoading(false);
                } else {
                    console.error('Error fetching bookings:', error);
                    setLoading(false);
                }
            }
        });

        return () => unsubscribe();
    }, []);

    const filteredBookings = useMemo(() => {
        let filtered = [...bookings];

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(b => b.status === statusFilter);
        }

        // Date filter
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (dateFilter === 'today') {
            filtered = filtered.filter(b => {
                const activityDate = b.date?.toDate?.() || new Date(b.date);
                return activityDate.toDateString() === today.toDateString();
            });
        } else if (dateFilter === 'upcoming') {
            filtered = filtered.filter(b => {
                const activityDate = b.date?.toDate?.() || new Date(b.date);
                return activityDate >= today;
            });
        } else if (dateFilter === 'past') {
            filtered = filtered.filter(b => {
                const activityDate = b.date?.toDate?.() || new Date(b.date);
                return activityDate < today;
            });
        }

        // Search filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(b =>
                b.guestInfo?.firstName?.toLowerCase().includes(query) ||
                b.guestInfo?.lastName?.toLowerCase().includes(query) ||
                b.guestInfo?.email?.toLowerCase().includes(query) ||
                b.bookingId?.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [bookings, statusFilter, searchQuery, dateFilter]);

    const updateBookingStatus = async (bookingId: string, newStatus: Booking['status']) => {
        try {
            await updateDoc(doc(db, 'activity_bookings', bookingId), {
                status: newStatus,
                updatedAt: new Date(),
            });
        } catch (error) {
            console.error('Error updating booking:', error);
            alert('Failed to update booking status');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-500">Loading bookings...</div>
            </div>
        );
    }

    const stats = {
        total: bookings.length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        cancelled: bookings.filter(b => b.status === 'cancelled').length,
        completed: bookings.filter(b => b.status === 'completed').length,
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Experience Bookings</h1>
                    <p className="text-gray-600 mt-1">Activities & Spa appointments - {filteredBookings.length} bookings</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <StatCard label="Total" value={stats.total} color="blue" />
                <StatCard label="Confirmed" value={stats.confirmed} color="green" />
                <StatCard label="Completed" value={stats.completed} color="purple" />
                <StatCard label="Cancelled" value={stats.cancelled} color="red" />
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                        <input
                            type="text"
                            placeholder="Search by name, email, or ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none"
                        />
                    </div>

                    {/* Status Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none"
                        >
                            <option value="all">All Statuses</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>

                    {/* Date Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                        <select
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value as 'all' | 'today' | 'upcoming' | 'past')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none"
                        >
                            <option value="all">All Dates</option>
                            <option value="today">Checking in Today</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="past">Past</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Guest
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Activity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date & Time
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Guests
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredBookings.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                                        No bookings found
                                    </td>
                                </tr>
                            ) : (
                                filteredBookings.map((booking) => (
                                    <tr key={booking.bookingId} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div>
                                                {booking.guestInfo ? (
                                                    <>
                                                        <div className="font-medium text-gray-900">
                                                            {booking.guestInfo.firstName} {booking.guestInfo.lastName}
                                                        </div>
                                                        <div className="text-sm text-gray-500">{booking.guestInfo.email}</div>
                                                        <div className="text-xs text-gray-400">{booking.guestInfo.phone}</div>
                                                    </>
                                                ) : (
                                                    <div className="text-sm text-gray-400 italic">
                                                        User: {booking.userId?.substring(0, 8)}...
                                                        <div className="text-xs">(Legacy booking - no contact)</div>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900">
                                                {booking.activityName || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {booking.date?.toDate?.().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) || 'N/A'}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {booking.time || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {booking.guests || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-[#C9A633]">
                                                USD {booking.totalAmount?.toLocaleString() || '0'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                                    booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <select
                                                value={booking.status}
                                                onChange={(e) => updateBookingStatus(booking.bookingId, e.target.value as Booking['status'])}
                                                className="px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700 border-blue-200',
        green: 'bg-green-50 text-green-700 border-green-200',
        purple: 'bg-purple-50 text-purple-700 border-purple-200',
        red: 'bg-red-50 text-red-700 border-red-200',
    }[color];

    return (
        <div className={`${colors} border rounded-lg p-4`}>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-sm font-medium mt-1">{label}</div>
        </div>
    );
}
