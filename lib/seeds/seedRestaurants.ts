import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const RESTAURANTS_DATA = [
    {
        id: 'sunset-terrace',
        name: 'Sunset Terrace',
        cuisine: 'Sri Lankan & International',
        hours: '7:00 AM - 10:00 PM ( Everyday )',
        priceRange: 'LKR 2,000 - 5,000',
        imageUrl: 'assets/images/beach.png',
        description:
            'Enjoy authentic Sri Lankan cuisine with international favorites at Sunset Terrace, our signature restaurant overlooking the Indian Ocean. Experience the perfect blend of traditional flavors and contemporary dining in a relaxed, elegant atmosphere.\n\nOur talented chefs prepare dishes using the freshest local ingredients, from freshly caught seafood to organic vegetables and aromatic spices. Whether you\'re craving a traditional rice and curry, a perfectly grilled steak, or a light Mediterranean salad, our diverse menu has something for every palate.\n\nThe restaurant features both indoor and outdoor seating, with the outdoor terrace offering breathtaking sunset views. Live music performances on Friday evenings create a vibrant, festive atmosphere perfect for a memorable dining experience.',
        features: [
            'Ocean View',
            'Live Music Fridays',
            'Outdoor Seating',
            'Kids Menu Available',
            'Vegetarian Options',
            'Private Dining Area',
        ],
        menuHighlights: {
            'Appetizers': [
                'Prawn Tempura with Sweet Chili Sauce',
                'Spring Rolls with Dipping Sauce',
                'Deviled Chicken',
                'Coconut Soup',
            ],
            'Mains': [
                'Grilled Seafood Platter',
                'Traditional Chicken Curry with Rice',
                'Pasta Alfredo',
                'Beef Steak with Peppercorn Sauce',
                'Vegetable Kottu Roti',
            ],
            'Desserts': [
                'Watalappan (Traditional Sri Lankan Pudding)',
                'Chocolate Lava Cake',
                'Fresh Fruit Platter',
                'Ice Cream Selection',
            ],
            'Drinks': [
                'Fresh Fruit Juices',
                'Cocktails & Mocktails',
                'Wine Selection',
                'Local & Imported Beers',
            ],
        },
        gallery: [
            'assets/images/beach.png',
            'assets/images/breeze.png',
            'assets/images/garden.png',
            'assets/images/room.png',
        ],
    },
    {
        id: 'beach-grill',
        name: 'Beach Grill',
        cuisine: 'Seafood & BBQ',
        hours: '12:00 PM - 11:00 PM ( Everyday )',
        priceRange: 'LKR 3,000 - 8,000',
        imageUrl: 'assets/images/breeze.png',
        description:
            'Experience the ultimate beachside dining at Beach Grill, where the ocean meets the grill. Our open-air restaurant specializes in fresh seafood and premium BBQ, cooked to perfection over our custom-built grill.\n\nWatch our skilled chefs prepare your meal right before your eyes, using traditional grilling techniques enhanced with local spices and marinades. From whole grilled fish to succulent prawns, tender calamari to perfectly charred steaks, every dish is a celebration of flavor.\n\nThe casual, laid-back atmosphere makes it perfect for families, couples, or groups of friends. Dine with your feet in the sand or at our covered tables, all while enjoying the sound of waves and the cool ocean breeze.',
        features: [
            'Beachfront Location',
            'Live Grill Station',
            'Fresh Daily Catch',
            'BBQ Specialties',
            'Outdoor Dining',
            'Sunset Views',
        ],
        menuHighlights: {
            'Seafood': [
                'Whole Grilled Red Snapper',
                'Prawn Skewers',
                'Grilled Calamari',
                'Lobster Thermidor',
            ],
            'BBQ': [
                'Beef Ribs',
                'Chicken Wings',
                'Lamb Chops',
                'Grilled Vegetables',
            ],
            'Sides': [
                'Garlic Bread',
                'Coleslaw',
                'Grilled Corn',
                'French Fries',
            ],
            'Drinks': [
                'Tropical Cocktails',
                'Fresh Coconut Water',
                'Beer Selection',
                'Wine by the Glass',
            ],
        },
        gallery: [
            'assets/images/breeze.png',
            'assets/images/beach.png',
            'assets/images/garden.png',
        ],
    },
];

export async function seedRestaurants() {
    try {
        console.log('Starting restaurants seeding...');
        const collectionRef = collection(db, 'restaurants');

        for (const item of RESTAURANTS_DATA) {
            await setDoc(doc(collectionRef, item.id), {
                ...item,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });
            console.log(`✅ Seeded restaurant: ${item.name}`);
        }
        console.log('✅ All restaurants seeded successfully!');
        return { success: true, count: RESTAURANTS_DATA.length };
    } catch (error) {
        console.error('❌ Error seeding restaurants:', error);
        return { success: false, error };
    }
}
