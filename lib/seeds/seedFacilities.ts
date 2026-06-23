import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const FACILITIES_DATA = [
    {
        id: 'fac-001',
        name: 'Beach front Swimming pool',
        hours: '7 AM - 9 PM ( Everyday )',
        imageUrl: 'assets/images/Facilities/pool.png',
        description:
            'The beachfront swimming pool offers uninterrupted views of the ocean, allowing guests to relax just steps from the shoreline. Surrounded by sea breeze and open skies, it is an ideal spot for a refreshing swim, sunbathing, or enjoying the calm coastal atmosphere throughout the day.',
        type: 'pool',
        guidelines: [
            { icon: '👶', text: 'PROPER POOL ATTIRE SHOULD BE WORN ALL TIMES' },
            { icon: '📏', text: 'MAXIMUM DEPTH IS 1.2 METERS' },
            { icon: '🚿', text: 'PLEASE SHOWER BEFORE ENTERING THE POOL' },
            {
                icon: '👨‍👩‍👧',
                text: 'CHILDREN MUST BE SUPERVISED AT ALL TIMES',
            },
            { icon: '🏊', text: 'NO DIVING' },
            { icon: '🏋️', text: 'NO LIFEGUARD ON DUTY' },
            { icon: '🍺', text: 'NO GLASS CONTAINERS OR ALCOHOLIC DRINKS' },
        ],
    },
    {
        id: 'fac-002',
        name: 'GYM',
        hours: '24 hrs ( Everyday )',
        imageUrl: 'assets/images/Facilities/gym.png',
        description:
            'Our gym is designed to support your fitness and well-being in a calm, comfortable setting. Equipped with essential workout facilities, it offers a convenient space to stay active, energized, and balanced during your stay at Uppuveli Beach by DSK.',
        type: 'gym',
        gallery: [
            'assets/images/beach.png',
            'assets/images/breeze.png',
            'assets/images/garden.png',
            'assets/images/room.png',
        ],
        etiquette: [
            {
                icon: '🏋️',
                text: 'GYM FACILITIES ARE AVAILABLE EXCLUSIVELY FOR IN-HOUSE GUESTS',
            },
            {
                icon: '👟',
                text: 'KINDLY WEAR APPROPRIATE FITNESS ATTIRE AND TRAINING SHOES',
            },
            {
                icon: '💪',
                text: 'EXERCISE MINDFULLY AND WITHIN YOUR PERSONAL CAPACITY',
            },
            {
                icon: '🧘',
                text: 'BEGIN EACH SESSION WITH A WARM-UP AND CONCLUDE WITH A COOL-DOWN',
            },
            { icon: '📋', text: 'MAINTAIN HYDRATION THROUGHOUT YOUR WORKOUT' },
            {
                icon: '⚠️',
                text: 'DISCONTINUE EXERCISE IMMEDIATELY IF YOU EXPERIENCE DISCOMFORT OR DIZZINESS',
            },
        ],
    },
    {
        id: 'fac-003',
        name: 'Pool Bar',
        hours: '2 PM - 5 PM ( Everyday )',
        imageUrl: 'assets/images/Facilities/beachclub.png',
        description:
            'The Pool Bar offers a relaxed atmosphere where guests can enjoy refreshing beverages, light meals, and stunning ocean views. Perfect for unwinding after a day at the beach or pool.',
        type: 'dining',
        menu: {
            'APPERATIEF (50 ML)': [
                { name: 'Martini Bianco', price: 650.0 },
                { name: 'Martini Rosso', price: 650.0 },
                { name: 'Martini Dry', price: 650.0 },
                { name: 'Ricard', price: 1900.0 },
                { name: 'Pernod', price: 1900.0 },
            ],
            'SHERY & PORT (50 ML)': [
                { name: 'Cockhurns ruby', price: 1150.0 },
                { name: 'Cockhurns tawny', price: 1150.0 },
            ],
            'WHISKY (25 ML)': [],
            'PREMIUM': [
                { name: 'Glenliger', price: 2800.0 },
                { name: 'Glenfiddish 12y', price: 2475.0 },
                { name: 'Aberfeldy', price: 2350.0 },
                { name: 'Monkey shoulder', price: 2200.0 },
                { name: 'Chivas regais', price: 2100.0 },
                { name: 'Markers Mark', price: 1790.0 },
            ],
        },
    },
    {
        id: 'fac-004',
        name: 'Thendral Bliss',
        hours: '9 AM - 8 PM ( Everyday )',
        imageUrl: 'assets/images/Facilities/threndalBlissSpa.jpg',
        description:
            'Thendral Bliss Spa offers a serene sanctuary for relaxation and rejuvenation. Experience traditional Ayurvedic treatments, therapeutic massages, and wellness therapies in a tranquil setting that harmonizes mind, body, and spirit.',
        type: 'spa',
        guidelines: [
            {
                icon: '🧘',
                text: 'APPOINTMENTS ARE RECOMMENDED FOR ALL TREATMENTS',
            },
            {
                icon: '⏰',
                text: 'ARRIVE 15 MINUTES BEFORE YOUR SCHEDULED APPOINTMENT',
            },
            {
                icon: '🔇',
                text: 'MAINTAIN SILENCE TO PRESERVE THE PEACEFUL ATMOSPHERE',
            },
            { icon: '📱', text: 'PLEASE KEEP MOBILE DEVICES ON SILENT MODE' },
            {
                icon: '👕',
                text: 'COMFORTABLE ATTIRE IS RECOMMENDED FOR TREATMENTS',
            },
            {
                icon: '💆',
                text: 'INFORM YOUR THERAPIST OF ANY MEDICAL CONDITIONS OR ALLERGIES',
            },
            {
                icon: '🌿',
                text: 'TREATMENTS USE NATURAL AYURVEDIC OILS AND HERBS',
            },
        ],
    },
];

export async function seedFacilities() {
    try {
        console.log('Starting facilities seeding...');
        const collectionRef = collection(db, 'facilities');

        for (const item of FACILITIES_DATA) {
            await setDoc(doc(collectionRef, item.id), {
                ...item,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });
            console.log(`✅ Seeded facility: ${item.name}`);
        }
        console.log('✅ All facilities seeded successfully!');
        return { success: true, count: FACILITIES_DATA.length };
    } catch (error) {
        console.error('❌ Error seeding facilities:', error);
        return { success: false, error };
    }
}
