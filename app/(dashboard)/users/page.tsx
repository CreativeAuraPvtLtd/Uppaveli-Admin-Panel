// app/users/page.tsx - Users Management
'use client';

import { useEffect, useState, useMemo } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, where } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import type { User } from '../../../types';

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
        const unsub = onSnapshot(q, {
            next: (snapshot) => {
                const data: User[] = [];
                snapshot.forEach((doc) => data.push({ ...doc.data() as User, uid: doc.id }));
                setUsers(data);
                setLoading(false);
            },
            error: (error) => {
                if (error.code !== 'permission-denied') {
                    console.error('Error fetching users:', error);
                } else {
                    console.warn('Permission denied for users. Ensure you are an admin.');
                }
                setLoading(false);
            }
        });
        return () => unsub();
    }, []);

    const filtered = useMemo(() => {
        if (!search) {
            return users;
        } else {
            const q = search.toLowerCase();
            return users.filter(u =>
                u.displayName?.toLowerCase().includes(q) ||
                u.email?.toLowerCase().includes(q) ||
                u.uid?.toLowerCase().includes(q)
            );
        }
    }, [users, search]);

    if (loading) return <div className="flex items-center justify-center h-full"><div className="text-gray-500">Loading...</div></div>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Users</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-700">{users.length}</div>
                    <div className="text-sm font-medium text-blue-700 mt-1">Total Users</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-700">{users.filter(u => u.bookingsCount && u.bookingsCount > 0).length}</div>
                    <div className="text-sm font-medium text-green-700 mt-1">Users with Bookings</div>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="text-2xl font-bold text-purple-700">{users.filter(u => u.ordersCount && u.ordersCount > 0).length}</div>
                    <div className="text-sm font-medium text-purple-700 mt-1">Users with Orders</div>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
                <input
                    type="text"
                    placeholder="Search by name, email, or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A633] outline-none"
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="px-6 py-12 text-center text-gray-500">No users found</td></tr>
                        ) : (
                            filtered.map((user) => (
                                <tr key={user.uid} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {user.photoURL ? (
                                                <img src={user.photoURL} alt="" className="w-10 h-10 rounded-full mr-3" />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                                                    <span className="text-gray-600 font-semibold">{user.displayName?.[0] || user.email?.[0] || '?'}</span>
                                                </div>
                                            )}
                                            <div>
                                                <div className="font-medium text-gray-900">{user.displayName || 'Guest User'}</div>
                                                <div className="text-xs text-gray-500">{user.uid}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-900">{user.email || '-'}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {user.createdAt?.toDate?.().toLocaleDateString() || '-'}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {user.lastLogin?.toDate?.().toLocaleDateString() || '-'}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full">
                                            {user.bookingsCount || 0}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full">
                                            {user.ordersCount || 0}
                                        </span>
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
