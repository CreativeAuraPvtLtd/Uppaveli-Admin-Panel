import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const ACTIVITIES_DATA = [
    {
        id: 'snorkeling',
        name: 'Snorkeling at Pigeon Island',
        category: 'Snorkeling',
        categoryColor: '#00BCD4',
        rating: 4.8,
        reviews: 125,
        duration: '2 hours',
        difficulty: 'Beginner',
        price: 3500,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/snokeling.jpg',
        description: 'Explore vibrant coral reefs at Pigeon Island National Park',
    },
    {
        id: 'cultural-tour',
        name: 'Cultural Tour – Koneswaram Temple',
        category: 'Cultural Tour',
        categoryColor: '#E76F51',
        rating: 4.9,
        reviews: 87,
        duration: '3 hours',
        difficulty: 'Easy',
        price: 2500,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/cultural.png',
        description: 'Visit the ancient Koneswaram Temple on Swami Rock',
    },
    {
        id: 'whale-watching',
        name: 'Whale Watching',
        category: 'Adventure',
        categoryColor: '#1B5E6B',
        rating: 4.7,
        reviews: 203,
        duration: '4 hours',
        difficulty: 'Moderate',
        price: 8000,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/whale.png',
        description: 'Witness majestic blue whales in their natural habitat',
    },
    {
        id: 'sunset-bbq',
        name: 'Sunset Beach BBQ',
        category: 'Dining',
        categoryColor: '#FFD700', // Gold
        rating: 4.9,
        reviews: 156,
        duration: '2.5 hours',
        difficulty: 'Easy',
        price: 5500,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/sunsetBeach.png',
        description: 'Enjoy grilled seafood and Sri Lankan specialties on the beach',
    },
    {
        id: 'kayaking',
        name: 'Kayaking Adventure',
        category: 'Adventure',
        categoryColor: '#1B5E6B',
        rating: 4.6,
        reviews: 92,
        duration: '2 hours',
        difficulty: 'Moderate',
        price: 4000,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/deepseafishing.jpg',
        description: 'Paddle through calm coastal waters and mangroves',
    },
    {
        id: 'fort-tour',
        name: 'Trincomalee Fort Tour',
        category: 'Cultural Tour',
        categoryColor: '#E76F51',
        rating: 4.5,
        reviews: 64,
        duration: '2 hours',
        difficulty: 'Easy',
        price: 2000,
        priceUnit: 'per person',
        imageUrl: 'assets/images/Popular/cultural.png',
        description: 'Explore the historic Dutch and Portuguese fortifications',
    },
];

export async function seedActivities() {
    try {
        console.log('Starting activities seeding...');
        const collectionRef = collection(db, 'activities');

        for (const item of ACTIVITIES_DATA) {
            await setDoc(doc(collectionRef, item.id), {
                ...item,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });
            console.log(`✅ Seeded activity: ${item.name}`);
        }
        console.log('✅ All activities seeded successfully!');
        return { success: true, count: ACTIVITIES_DATA.length };
    } catch (error) {
        console.error('❌ Error seeding activities:', error);
        return { success: false, error };
    }
}
