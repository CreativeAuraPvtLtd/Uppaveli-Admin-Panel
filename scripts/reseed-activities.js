/**
 * Clear and Re-seed Activities Collection with USD Data
 * This script removes ALL existing activities and inserts fresh data from assets
 */

const admin = require('firebase-admin');
const path = require('path');
const fs = require('fs');

const serviceAccountPath = path.join(__dirname, '../service-account.json');

try {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('✅ Firebase Admin Initialized\n');
} catch (error) {
    console.error('❌ Error initializing:', error);
    process.exit(1);
}

const db = admin.firestore();

async function clearActivities() {
    console.log('🗑️  Clearing existing activities...');

    const snapshot = await db.collection('activities').get();

    if (snapshot.empty) {
        console.log('   Collection is already empty.');
        return 0;
    }

    const batch = db.batch();
    snapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
    });

    await batch.commit();
    console.log(`   ✅ Deleted ${snapshot.size} activities\n`);
    return snapshot.size;
}

async function seedActivities() {
    console.log('🌱 Seeding new USD activities...\n');

    // Read seed data from assets folder
    const seedDataPath = path.join(__dirname, '../../assets/uppuveli_tour_activities_usd.json');
    const seedData = JSON.parse(fs.readFileSync(seedDataPath, 'utf8'));

    console.log(`   Found ${seedData.length} activities to seed\n`);

    let count = 0;
    for (const raw of seedData) {
        // Transform data to match app's expected structure
        // Handle pricing - use first pricing option if available, otherwise use flat price
        let price = raw.price || 0;
        let priceUnit = raw.priceUnit || 'per person';

        if (raw.pricing_options && raw.pricing_options.length > 0) {
            price = raw.pricing_options[0].price;
            priceUnit = raw.pricing_options[0].priceUnit;
        }

        const activityData = {
            name: raw.name,
            description: raw.description,
            imageUrl: raw.imageUrl || '',
            price: price,
            priceUnit: priceUnit,
            duration: raw.duration || '',
            category: raw.category || 'Activity',
            categoryColor: raw.categoryColor || '#C9A633',
            location: raw.location || '',
            difficulty: raw.difficulty || 'Easy',
            rating: raw.rating || 4.5,
            reviews: raw.reviews || 0,
            isActive: raw.isActive !== false,
            included: raw.included || [],
            toBring: raw.toBring || [],
            availableTimes: raw.departureTime ? [raw.departureTime] : [],
            minGuests: raw.minGuests || 1,
            maxGuests: raw.maxGuests || 10,
            // Store original pricing options for reference
            pricingOptions: raw.pricing_options || null,
            season: raw.season || null,
            distance: raw.distance || null,
            additionalInfo: raw.additionalInfo || null,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };

        const docRef = await db.collection('activities').add(activityData);
        count++;
        console.log(`   ${count}. ${raw.name} → USD ${price}/${priceUnit}`);
    }

    console.log(`\n   ✅ Seeded ${count} activities with USD pricing\n`);
    return count;
}

async function main() {
    console.log('='.repeat(60));
    console.log('ACTIVITIES COLLECTION RE-SEED (USD VERSION)');
    console.log('='.repeat(60) + '\n');

    try {
        const deleted = await clearActivities();
        const seeded = await seedActivities();

        console.log('='.repeat(60));
        console.log('SUMMARY');
        console.log('='.repeat(60));
        console.log(`Deleted: ${deleted} old activities`);
        console.log(`Created: ${seeded} new USD activities`);
        console.log('\n✅ Re-seed complete!');

    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }

    process.exit(0);
}

main();
