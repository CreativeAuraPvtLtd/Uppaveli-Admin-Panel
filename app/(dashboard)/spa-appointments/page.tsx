// app/spa-appointments/page.tsx - Spa Appointments Management
'use client';

import { useEffect, useState, useMemo } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';

interface SpaAppointment {
    appointmentId: string;
    userId: string;
    serviceId?: string;
    serviceName: string;
    duration: string; // App saves as string like "60 min"
    date: any;
    time: string;
    therapistPreference?: string;
    totalAmount: number;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    guestInfo?: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    specialRequests?: string;
    firstTimeGuest?: boolean;
    createdAt: any;
    selectedPackage?: {
        duration: string;
        price: number;
        currency: string;
    };
}

export default function SpaAppointmentsPage() {
    const [appointments, setAppointments] = useState<SpaAppointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'upcoming' | 'past'>('all');

    useEffect(() => {
        const appointmentsQuery = query(
            collection(db, 'spa_appointments'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(appointmentsQuery, {
            next: (snapshot) => {
                const appointmentsData: SpaAppointment[] = [];
                snapshot.forEach((doc) => {
                    appointmentsData.push({ ...doc.data() as SpaAppointment, appointmentId: doc.id });
                });
                setAppointments(appointmentsData);
                setLoading(false);
            },
            error: (error) => {
                console.error('Error fetching spa appointments:', error);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const filteredAppointments = useMemo(() => {
        let filtered = [...appointments];

        // Status filter
        if (statusFilter !== 'all') {
            filtered = filtered.filter(a => a.status === statusFilter);
        }

        // Date filter
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (dateFilter === 'today') {
            filtered = filtered.filter(a => {
                const appointmentDate = a.date?.toDate?.() || new Date(a.date);
                return appointmentDate.toDateString() === today.toDateString();
            });
        } else if (dateFilter === 'upcoming') {
            filtered = filtered.filter(a => {
                const appointmentDate = a.date?.toDate?.() || new Date(a.date);
                return appointmentDate >= today;
            });
        } else if (dateFilter === 'past') {
            filtered = filtered.filter(a => {
                const appointmentDate = a.date?.toDate?.() || new Date(a.date);
                return appointmentDate < today;
            });
        }

        // Search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(a =>
                a.guestInfo?.firstName?.toLowerCase().includes(query) ||
                a.guestInfo?.lastName?.toLowerCase().includes(query) ||
                a.guestInfo?.email?.toLowerCase().includes(query) ||
                a.serviceName?.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [appointments, statusFilter, dateFilter, searchQuery]);

    const stats = useMemo(() => {
        return {
            total: appointments.length,
            confirmed: appointments.filter(a => a.status === 'confirmed').length,
            pending: appointments.filter(a => a.status === 'pending').length,
            completed: appointments.filter(a => a.status === 'completed').length,
            cancelled: appointments.filter(a => a.status === 'cancelled').length,
        };
    }, [appointments]);

    const updateAppointmentStatus = async (appointmentId: string, newStatus: SpaAppointment['status']) => {
        try {
            await updateDoc(doc(db, 'spa_appointments', appointmentId), {
                status: newStatus,
                updatedAt: new Date(),
            });
        } catch (error) {
            console.error('Error updating appointment status:', error);
            alert('Failed to update status');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg text-gray-600">Loading spa appointments...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#2C3E3F] mb-2">Spa Appointments</h1>
                <p className="text-gray-600">
                    Manage spa bookings - {appointments.length} appointment{appointments.length !== 1 ? 's' : ''}
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stats.total}</div>
                    <div className="text-sm text-blue-800 font-medium">Total</div>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.pending}</div>
                    <div className="text-sm text-yellow-800 font-medium">Pending</div>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <div className="text-3xl font-bold text-green-600 mb-1">{stats.confirmed}</div>
                    <div className="text-sm text-green-800 font-medium">Confirmed</div>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                    <div className="text-3xl font-bold text-purple-600 mb-1">{stats.completed}</div>
                    <div className="text-sm text-purple-800 font-medium">Completed</div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by name, email, or service..."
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
                            <option value="pending">Pending</option>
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
                            <option value="today">Today</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="past">Past</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Appointments Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Guest
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Service
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date & Time
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Therapist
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
                            {filteredAppointments.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                                        No appointments found
                                    </td>
                                </tr>
                            ) : (
                                filteredAppointments.map((appointment) => (
                                    <tr key={appointment.appointmentId} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="font-medium text-gray-900">
                                                    {appointment.guestInfo?.firstName} {appointment.guestInfo?.lastName}
                                                </div>
                                                <div className="text-sm text-gray-500">{appointment.guestInfo?.email}</div>
                                                <div className="text-xs text-gray-400">{appointment.guestInfo?.phone}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900">
                                                {appointment.serviceName}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {appointment.duration || appointment.selectedPackage?.duration || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {appointment.date?.toDate?.().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) || 'N/A'}
                                            </div>
                                            <div className="text-xs text-gray-500">
                                                {appointment.time || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {appointment.therapistPreference || 'No Preference'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-[#C9A633]">
                                                USD {appointment.totalAmount?.toFixed(2) || '0.00'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                appointment.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                                    appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {appointment.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm">
                                            <select
                                                value={appointment.status}
                                                onChange={(e) => updateAppointmentStatus(appointment.appointmentId, e.target.value as SpaAppointment['status'])}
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
