// app/activities/page.tsx - Activity Bookings Management
'use client';

import { useEffect, useState, useMemo } from 'react';
import { collection, onSnapshot, query, where, addDoc, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { ActivityBooking } from '../../../types';

export default function ActivitiesPage() {
    const [bookings, setBookings] = useState<ActivityBooking[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const q = query(collection(db, 'activity_bookings'), orderBy('createdAt', 'desc'));
        const unsub = onSnapshot(q, {
            next: (snapshot) => {
                const data: ActivityBooking[] = [];
                snapshot.forEach((doc) => data.push({ ...doc.data() as ActivityBooking, id: doc.id }));
                setBookings(data);
                setLoading(false);
            },
            error: (error) => {
                console.error('Error fetching activities:', error);
                setLoading(false);
            }
        });
        return () => unsub();
    }, []);

    const filtered = useMemo(() => {
        let result = [...bookings];
        if (statusFilter !== 'all') result = result.filter(b => b.status === statusFilter);
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(b =>
                b.activityName?.toLowerCase().includes(q) ||
                b.contactInfo?.name?.toLowerCase().includes(q) ||
                b.id?.toLowerCase().includes(q)
            );
        }
        return result;
    }, [bookings, statusFilter, search]);

    const updateStatus = async (id: string, status: ActivityBooking['status']) => {
        try {
            await updateDoc(doc(db, 'activity_bookings', id), { status });
        } catch (error) {
            alert('Failed to update');
        }
    };

    if (loading) return <div className="flex items-center justify-center h-full"><div className="text-gray-500">Loading...</div></div>;

    const stats = {
        total: bookings.length,
        pending: bookings.filter(b => b.status === 'pending').length,
        confirmed: bookings.filter(b => b.status === 'confirmed').length,
        completed: bookings.filter(b => b.status === 'completed').length,
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Activity Bookings</h1>
            <div className="grid grid-cols-4 gap-4 mb-6">
                <StatCard label="Total" value={stats.total} color="blue" />
                <StatCard label="Pending" value={stats.pending} color="yellow" />
                <StatCard label="Confirmed" value={stats.confirmed} color="green" />
                <StatCard label="Completed" value={stats.completed} color="purple" />
            </div>
            <div className="bg-white rounded-lg shadow p-4 mb-6 grid grid-cols-2 gap-4">
                <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#C9A633] outline-none" />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#C9A633] outline-none">
                    <option value="all">All</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Activity</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date & Time</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Guests</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={7} className="px-6 py-12 text-center text-gray-500">No bookings</td></tr>
                        ) : (
                            filtered.map((b) => (
                                <tr key={b.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4"><div className="font-medium">{b.activityName}</div><div className="text-sm text-gray-500">{b.id?.substring(0, 12)}...</div></td>
                                    <td className="px-6 py-4">
                                        {b.guestInfo ? (
                                            <>
                                                <div className="font-medium">{b.guestInfo.firstName} {b.guestInfo.lastName}</div>
                                                <div className="text-sm text-gray-500">{b.guestInfo.email}</div>
                                                <div className="text-xs text-gray-400">{b.guestInfo.phone}</div>
                                            </>
                                        ) : b.contactInfo ? (
                                            <>
                                                <div>{b.contactInfo.name}</div>
                                                <div className="text-sm text-gray-500">{b.contactInfo.email}</div>
                                            </>
                                        ) : (
                                            <div className="text-sm text-gray-400 italic">User: {b.userId?.substring(0, 8)}...</div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4"><div>{b.date?.toDate?.().toLocaleDateString()}</div><div className="text-sm text-gray-500">{b.time}</div></td>
                                    <td className="px-6 py-4">{b.guests || b.numberOfGuests || 'N/A'}</td>
                                    <td className="px-6 py-4 font-semibold text-[#C9A633]">USD {b.totalAmount?.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${b.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            b.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                b.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                                            }`}>{b.status}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select value={b.status} onChange={(e) => updateStatus(b.id, e.target.value as ActivityBooking['status'])}
                                            className="px-3 py-1 border rounded text-sm focus:ring-2 focus:ring-[#C9A633] outline-none">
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
    );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
    const colors = {
        blue: 'bg-blue-50 text-blue-700 border-blue-200', yellow: 'bg-yellow-50 text-yellow-700 border-yellow-200',
        green: 'bg-green-50 text-green-700 border-green-200', purple: 'bg-purple-50 text-purple-700 border-purple-200'
    }[color];
    return <div className={`${colors} border rounded-lg p-4`}><div className="text-2xl font-bold">{value}</div><div className="text-sm font-medium mt-1">{label}</div></div>;
}
