// admin/lib/hooks/useBookingEmailWatcher.ts
'use client';

import { useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy, limit, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Booking } from '@/types';

/**
 * Hook to watch for new bookings and automatically send confirmation emails
 * This runs in the admin panel - no Firebase Functions needed!
 */
export function useBookingEmailWatcher() {
    useEffect(() => {
        // Watch for new bookings created in the last 5 minutes
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

        const q = query(
            collection(db, 'bookings'),
            where('createdAt', '>', fiveMinutesAgo),
            orderBy('createdAt', 'desc'),
            limit(10)
        );

        const unsubscribe = onSnapshot(q, {
            next: (snapshot) => {
                snapshot.docChanges().forEach(async (change) => {
                    if (change.type === 'added') {
                        const booking = { id: change.doc.id, ...change.doc.data() } as Booking & { id: string };

                        // Fetch user data
                        // Fetch user data
                        const userDocRef = doc(db, 'users', booking.userId);
                        const userDoc = await getDoc(userDocRef);
                        const user = userDoc.exists() ? userDoc.data() : null;

                        // Send email via API route
                        try {
                            const response = await fetch('/api/send-booking-email', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ booking, user }),
                            });

                            if (response.ok) {
                                console.log('✅ Booking email sent for:', booking.id);
                            } else {
                                console.error('❌ Failed to send email');
                            }
                        } catch (error) {
                            console.error('Error sending email:', error);
                        }
                    }
                });
            },
            error: (error) => {
                if (error.code === 'permission-denied') {
                    console.warn('⚠️ Firestore Permission Denied for Bookings Watcher. Ignoring to prevent log spam.');
                    console.warn('👉 Make sure your account is in the "admins" collection.');
                } else {
                    console.error('❌ Firestore Error in Bookings Watcher:', error);
                }
            }
        });

        return () => unsubscribe();
    }, []);
}
