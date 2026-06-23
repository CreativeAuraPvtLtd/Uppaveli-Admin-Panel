// app/spa/page.tsx - Spa Services Content Management
'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import Link from 'next/link';

interface SpaService {
    id: string;
    name: string;
    category: string;
    categoryColor: string;
    duration: string;
    price: number;
    priceUnit: string;
    rating: number;
    reviews: number;
    imageUrl: string;
    description: string;
    benefits?: string[];
    included?: string[];
    contraindications?: string[];
    preTreatment?: string[];
    availableTimes?: string[];
    isActive?: boolean;
    createdAt?: any;
    updatedAt?: any;
}

export default function SpaServicesPage() {
    const [services, setServices] = useState<SpaService[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    useEffect(() => {
        const q = query(collection(db, 'spa_services'), orderBy('price', 'asc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const servicesData: SpaService[] = [];
            snapshot.forEach((doc) => {
                servicesData.push({ id: doc.id, ...doc.data() } as SpaService);
            });
            setServices(servicesData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const toggleAvailability = async (serviceId: string, currentStatus: boolean) => {
        try {
            await updateDoc(doc(db, 'spa_services', serviceId), {
                isActive: !currentStatus,
                updatedAt: new Date(),
            });
        } catch (error) {
            console.error('Error toggling availability:', error);
            alert('Failed to update availability');
        }
    };

    const deleteService = async (serviceId: string) => {
        try {
            await deleteDoc(doc(db, 'spa_services', serviceId));
            setDeleteConfirm(null);
        } catch (error) {
            console.error('Error deleting service:', error);
            alert('Failed to delete service');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-500">Loading spa services...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-[#2C3E3F]">Spa & Wellness Services</h1>
                    <p className="text-gray-600 mt-1">Manage spa treatments and packages</p>
                </div>
                <Link
                    href="/spa/new"
                    className="bg-[#C9A633] text-white px-6 py-3 rounded-lg hover:bg-[#B39429] transition-colors font-semibold"
                >
                    + Add New Service
                </Link>
            </div>

            {/* Info Banner */}
            <div className="mb-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
                <div className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div>
                        <h3 className="text-sm font-semibold text-purple-900 mb-1">Content Management</h3>
                        <p className="text-sm text-purple-700">
                            Manage spa services that guests can book through the mobile app. Bookings are tracked in Spa Appointments under Real-time Monitoring.
                        </p>
                    </div>
                </div>
            </div>

            {services.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <p className="text-gray-500 mb-4">No spa services yet. Add your first service to get started.</p>
                    <Link
                        href="/spa/new"
                        className="inline-block bg-[#C9A633] text-white px-6 py-3 rounded-lg hover:bg-[#B39429] transition-colors font-semibold"
                    >
                        + Add New Service
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Service
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Duration
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Rating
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
                            {services.map((service) => (
                                <tr key={service.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-12 w-12 flex-shrink-0">
                                                <img
                                                    className="h-12 w-12 rounded-lg object-cover"
                                                    src={service.imageUrl || '/placeholder.png'}
                                                    alt={service.name}
                                                />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{service.name}</div>
                                                <div className="text-xs text-gray-500 line-clamp-1">{service.description}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full"
                                            style={{
                                                backgroundColor: `${service.categoryColor || '#C9A633'}20`,
                                                color: service.categoryColor || '#C9A633'
                                            }}
                                        >
                                            {service.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        {service.duration}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-semibold text-[#C9A633]">
                                            ${service.price}
                                        </div>
                                        <div className="text-xs text-gray-500">{service.priceUnit}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">
                                        ⭐ {service.rating} ({service.reviews})
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleAvailability(service.id, service.isActive ?? true)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${service.isActive !== false
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-100 text-gray-800'
                                                }`}
                                        >
                                            {service.isActive !== false ? 'Active' : 'Inactive'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 text-sm space-x-2">
                                        <Link
                                            href={`/spa/${service.id}/edit`}
                                            className="text-[#C9A633] hover:text-[#B39429] font-medium"
                                        >
                                            Edit
                                        </Link>
                                        {deleteConfirm === service.id ? (
                                            <div className="inline-flex space-x-2">
                                                <button
                                                    onClick={() => deleteService(service.id)}
                                                    className="text-red-600 hover:text-red-800 font-medium"
                                                >
                                                    Confirm
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirm(null)}
                                                    className="text-gray-600 hover:text-gray-800 font-medium"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => setDeleteConfirm(service.id)}
                                                className="text-red-600 hover:text-red-800 font-medium"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
