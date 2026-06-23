// app/(dashboard)/notifications/page.tsx - Admin Notifications Management
'use client';

import { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot, addDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { PageHeader } from '@/components/layout/PageHeader';
import type { Notification } from '../../../types';
import { Bell, Send, Trash2, Loader2 } from 'lucide-react';

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const q = query(
            collection(db, 'notifications'),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, {
            next: (snapshot) => {
                const notifs: Notification[] = [];
                snapshot.forEach((doc) => {
                    notifs.push({ id: doc.id, ...doc.data() } as Notification);
                });
                setNotifications(notifs);
                setLoading(false);
            },
            error: (error) => {
                console.error('Error fetching notifications:', error);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const handleSendNotification = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !message.trim()) return;

        setSending(true);
        try {
            await addDoc(collection(db, 'notifications'), {
                title: title.trim(),
                message: message.trim(),
                createdAt: Timestamp.now(),
                createdBy: 'admin',
                isActive: true,
            });
            setTitle('');
            setMessage('');
        } catch (error) {
            console.error('Error sending notification:', error);
            alert('Failed to send notification. Please try again.');
        } finally {
            setSending(false);
        }
    };

    const handleDeleteNotification = async (id: string) => {
        if (!confirm('Are you sure you want to delete this notification?')) return;

        try {
            await deleteDoc(doc(db, 'notifications', id));
        } catch (error) {
            console.error('Error deleting notification:', error);
            alert('Failed to delete notification.');
        }
    };

    const formatDate = (timestamp: any) => {
        if (!timestamp) return 'Unknown';
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="p-8">
            <PageHeader
                title="Notifications"
                description="Send push notifications to all mobile app users"
            />

            {/* Send New Notification Form */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#C9A633]/10 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-[#C9A633]" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#2C3E3F]">Send New Notification</h2>
                        <p className="text-sm text-[#7A8A8D]">This will be visible to all app users</p>
                    </div>
                </div>

                <form onSubmit={handleSendNotification} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-[#2C3E3F] mb-2">
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter notification title..."
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#C9A633] focus:border-[#C9A633] outline-none transition-all"
                            maxLength={100}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-[#2C3E3F] mb-2">
                            Message
                        </label>
                        <textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Enter notification message..."
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#C9A633] focus:border-[#C9A633] outline-none transition-all resize-none"
                            maxLength={500}
                            required
                        />
                        <p className="text-xs text-[#7A8A8D] mt-1">{message.length}/500 characters</p>
                    </div>

                    <button
                        type="submit"
                        disabled={sending || !title.trim() || !message.trim()}
                        className="inline-flex items-center px-6 py-3 bg-[#C9A633] text-white font-semibold rounded-lg hover:bg-[#b8952e] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {sending ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Sending...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4 mr-2" />
                                Send Notification
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Past Notifications List */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-[#2C3E3F] mb-4">Past Notifications</h2>

                {loading ? (
                    <div className="text-center py-8 text-[#7A8A8D]">Loading notifications...</div>
                ) : notifications.length === 0 ? (
                    <div className="text-center py-8">
                        <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-[#7A8A8D]">No notifications sent yet</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {notifications.map((notif) => (
                            <div
                                key={notif.id}
                                className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-[#2C3E3F] truncate">{notif.title}</h3>
                                        <p className="text-sm text-[#7A8A8D] mt-1 line-clamp-2">{notif.message}</p>
                                        <p className="text-xs text-[#9CA3AF] mt-2">{formatDate(notif.createdAt)}</p>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteNotification(notif.id)}
                                        className="ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Delete notification"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
