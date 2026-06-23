/**
 * Data Seeding Script for Rooms
 * 
 * This script seeds the initial 4 rooms into Firestore.
 * Run this ONCE to populate the database with initial data.
 * 
 * Usage:
 * 1. In admin panel, create a temporary page or API route
 * 2. Call this function
 * 3. Remove after seeding is complete
 */

import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

const INITIAL_ROOMS = [
    {
        name: 'Beach Bliss',
        slug: 'beach-bliss',
        price: 66000,
        rating: 4.8,
        reviews: 124,
        images: ['assets/images/beach.png'], // TODO: Upload to Firebase Storage
        sqft: 490,
        guests: 2,
        bedType: '1 King Bed',
        viewType: 'Ocean View',
        features: ['Ocean View', 'Beach Access', 'Air Conditioning', 'Free WiFi', 'Mini Bar', 'Balcony'],
        description: 'Experience ultimate beach luxury with stunning ocean views',
        location: 'Uppuveli, Trincomalee',
        available: true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
    },
    {
        name: 'Breeze Bliss',
        slug: 'breeze-bliss',
        price: 60000,
        rating: 4.7,
        reviews: 98,
        images: ['assets/images/breeze.png'],
        sqft: 560,
        guests: 3,
        bedType: '1 King Bed',
        viewType: 'Garden & Ocean',
        features: ['Garden View', 'Ocean View', 'Air Conditioning', 'Free WiFi', 'Mini Bar'],
        description: 'Spacious rooms with garden and partial ocean views',
        location: 'Main Building',
        available: true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
    },
    {
        name: 'Garden Bliss',
        slug: 'garden-bliss',
        price: 54000,
        rating: 4.6,
        reviews: 87,
        images: ['assets/images/garden.png'],
        sqft: 560,
        guests: 3,
        bedType: '2 Twin Beds',
        viewType: 'Garden View',
        features: ['Garden View', 'Air Conditioning', 'Free WiFi', 'Safe', 'Work Desk'],
        description: 'Relax surrounded by lush tropical gardens',
        location: 'Main Building',
        available: true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
    },
    {
        name: 'Family Suite',
        slug: 'family-suite',
        price: 85000,
        rating: 4.9,
        reviews: 56,
        images: ['assets/images/room.png'],
        sqft: 850,
        guests: 5,
        bedType: '1 King + 2 Singles',
        viewType: 'Ocean View',
        features: ['Ocean View', 'Separate Living Room', 'Kitchenette', 'Air Conditioning', 'Free WiFi', '2 Bathrooms'],
        description: 'Perfect for families with separate living spaces',
        location: 'Beachfront',
        available: true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
    },
];

export async function seedRooms() {
    try {
        console.log('Starting room seeding...');

        const roomsRef = collection(db, 'rooms');

        for (const room of INITIAL_ROOMS) {
            const docRef = await addDoc(roomsRef, room);
            console.log(`✅ Seeded room: ${room.name} (ID: ${docRef.id})`);
        }

        console.log('✅ All rooms seeded successfully!');
        return { success: true, count: INITIAL_ROOMS.length };
    } catch (error) {
        console.error('❌ Error seeding rooms:', error);
        return { success: false, error };
    }
}
