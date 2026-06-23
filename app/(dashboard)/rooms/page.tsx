// Admin Panel - Rooms Management Page
'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { Room } from '../../../types';
import Link from 'next/link';


export default function RoomsPage() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    useEffect(() => {
        const q = query(collection(db, 'rooms'), orderBy('price', 'asc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const roomsData: Room[] = [];
            snapshot.forEach((doc) => {
                roomsData.push({ id: doc.id, ...doc.data() } as Room);
            });
            setRooms(roomsData);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const toggleAvailability = async (roomId: string, currentStatus: boolean) => {
        try {
            await updateDoc(doc(db, 'rooms', roomId), {
                available: !currentStatus,
                updatedAt: new Date(),
            });
        } catch (error) {
            console.error('Error toggling availability:', error);
            alert('Failed to update availability');
        }
    };

    const deleteRoom = async (roomId: string) => {
        try {
            await deleteDoc(doc(db, 'rooms', roomId));
            setDeleteConfirm(null);
        } catch (error) {
            console.error('Error deleting room:', error);
            alert('Failed to delete room');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-gray-500">Loading rooms...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Rooms Management</h1>
                <Link
                    href="/rooms/new"
                    className="bg-[#C9A633] text-white px-6 py-3 rounded-lg hover:bg-[#B39429] transition-colors font-semibold"
                >
                    + Add New Room
                </Link>
            </div>

            {/* Info Banner - Content Management Only */}
            <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div>
                        <h3 className="text-sm font-semibold text-blue-900 mb-1">Content Management</h3>
                        <p className="text-sm text-blue-700">
                            This page is for managing room content (details, pricing, images). Room bookings are handled externally through a 3rd party booking system.
                        </p>
                    </div>
                </div>
            </div>
            {rooms.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-12 text-center">
                    <p className="text-gray-500 mb-4">No rooms yet. Add your first room to get started.</p>
                    <Link
                        href="/rooms/new"
                        className="inline-block bg-[#C9A633] text-white px-6 py-3 rounded-lg hover:bg-[#B39429] transition-colors font-semibold"
                    >
                        + Add New Room
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Room
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Details
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Price/Night
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Rating
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {rooms.map((room) => (
                                <tr key={room.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-16 w-16 flex-shrink-0">
                                                {room.images && room.images[0] ? (
                                                    <img
                                                        src={room.images[0]}
                                                        alt={room.name}
                                                        className="h-16 w-16 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="h-16 w-16 rounded-lg bg-gray-200 flex items-center justify-center">
                                                        <span className="text-gray-400 text-xs">No Image</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">{room.name}</div>
                                                <div className="text-sm text-gray-500">{room.location}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{room.bedType}</div>
                                        <div className="text-sm text-gray-500">
                                            {room.sqft} sq ft • {room.guests} guests
                                        </div>
                                        <div className="text-sm text-gray-500">{room.viewType}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-semibold text-gray-900">
                                            LKR {room.price.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <span className="text-yellow-400 mr-1">⭐</span>
                                            <span className="text-sm text-gray-900">{room.rating}</span>
                                            <span className="text-sm text-gray-500 ml-1">({room.reviews})</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <button
                                            onClick={() => toggleAvailability(room.id, room.available)}
                                            className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${room.available
                                                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                                : 'bg-red-100 text-red-800 hover:bg-red-200'
                                                } transition-colors cursor-pointer`}
                                        >
                                            {room.available ? 'Available' : 'Unavailable'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Link
                                            href={`/rooms/${room.id}`}
                                            className="text-[#C9A633] hover:text-[#B39429] mr-4"
                                        >
                                            Edit
                                        </Link>
                                        {deleteConfirm === room.id ? (
                                            <span className="space-x-2">
                                                <button
                                                    onClick={() => deleteRoom(room.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Confirm
                                                </button>
                                                <button
                                                    onClick={() => setDeleteConfirm(null)}
                                                    className="text-gray-600 hover:text-gray-900"
                                                >
                                                    Cancel
                                                </button>
                                            </span>
                                        ) : (
                                            <button
                                                onClick={() => setDeleteConfirm(room.id)}
                                                className="text-red-600 hover:text-red-900"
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

            {/* Summary Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm text-gray-600 mb-1">Total Rooms</div>
                    <div className="text-3xl font-bold text-gray-800">{rooms.length}</div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm text-gray-600 mb-1">Available</div>
                    <div className="text-3xl font-bold text-green-600">
                        {rooms.filter(r => r.available).length}
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm text-gray-600 mb-1">Unavailable</div>
                    <div className="text-3xl font-bold text-red-600">
                        {rooms.filter(r => !r.available).length}
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="text-sm text-gray-600 mb-1">Avg. Price</div>
                    <div className="text-3xl font-bold text-[#C9A633]">
                        LKR {rooms.length > 0 ? Math.round(rooms.reduce((sum, r) => sum + r.price, 0) / rooms.length).toLocaleString() : 0}
                    </div>
                </div>
            </div>
        </div>
    );
}
