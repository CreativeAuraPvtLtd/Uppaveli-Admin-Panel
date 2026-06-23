const admin = require('firebase-admin');
const path = require('path');

// Initialize Firebase Admin
const serviceAccountPath = path.join(__dirname, '../service-account.json');

try {
    if (!require('fs').existsSync(serviceAccountPath)) {
        throw new Error(`Service account file not found at: ${serviceAccountPath}\nPlease generate a new key from Firebase Console and save it as 'service-account.json' in the admin directory.`);
    }

    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('✅ Firebase Admin Initialized');
} catch (error) {
    console.error('❌ Error initializing Firebase Admin:', error.message);
    process.exit(1);
}

const db = admin.firestore();

// Import data
const { rooms, activities, loyaltyRewards } = require('./data-extended');

async function seedRooms() {
    console.log('\n📦 Seeding Rooms...');
    const batch = db.batch();
    const collectionRef = db.collection('rooms');

    let count = 0;
    for (const room of rooms) {
        const docRef = collectionRef.doc();
        const docData = {
            ...room,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };
        batch.set(docRef, docData);
        count++;
        console.log(`  ✓ ${room.name}`);
    }

    await batch.commit();
    console.log(`✅ Successfully seeded ${count} rooms.\n`);
}

async function seedActivities() {
    console.log('📦 Seeding Activities...');
    const batch = db.batch();
    const collectionRef = db.collection('activities');

    let count = 0;
    for (const activity of activities) {
        const docRef = collectionRef.doc();
        const docData = {
            ...activity,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        };
        batch.set(docRef, docData);
        count++;
        console.log(`  ✓ ${activity.name}`);
    }

    await batch.commit();
    console.log(`✅ Successfully seeded ${count} activities.\n`);
}

async function seedLoyaltyRewards() {
    console.log('📦 Seeding Loyalty Rewards...');
    const batch = db.batch();
    const collectionRef = db.collection('loyalty_rewards');

    let count = 0;
    for (const reward of loyaltyRewards) {
        const docRef = collectionRef.doc();
        const docData = {
            ...reward,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };
        batch.set(docRef, docData);
        count++;
        console.log(`  ✓ ${reward.name}`);
    }

    await batch.commit();
    console.log(`✅ Successfully seeded ${count} loyalty rewards.\n`);
}

async function createSampleUsers() {
    console.log('📦 Creating Sample Users...');
    const batch = db.batch();
    const collectionRef = db.collection('users');

    const sampleUsers = [
        {
            uid: 'sample-user-1',
            email: 'john.doe@example.com',
            displayName: 'John Doe',
            phoneNumber: '+94771234567',
            profile: {
                firstName: 'John',
                lastName: 'Doe',
                nationality: 'Sri Lankan'
            },
            loyaltyPoints: 5000,
            loyaltyTier: 'Silver',
            bookingsCount: 3,
            ordersCount: 5,
            preferences: {
                roomType: 'Ocean View',
                bedType: 'King Bed',
                dietaryRestrictions: []
            },
            isActive: true
        },
        {
            uid: 'sample-user-2',
            email: 'jane.smith@example.com',
            displayName: 'Jane Smith',
            phoneNumber: '+94777654321',
            profile: {
                firstName: 'Jane',
                lastName: 'Smith',
                nationality: 'British'
            },
            loyaltyPoints: 12000,
            loyaltyTier: 'Gold',
            bookingsCount: 7,
            ordersCount: 12,
            preferences: {
                roomType: 'Garden Villa',
                bedType: 'Queen Bed',
                dietaryRestrictions: ['Vegetarian']
            },
            isActive: true
        }
    ];

    let count = 0;
    for (const user of sampleUsers) {
        const docRef = collectionRef.doc(user.uid);
        const docData = {
            ...user,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            lastLogin: admin.firestore.FieldValue.serverTimestamp()
        };
        batch.set(docRef, docData);
        count++;
        console.log(`  ✓ ${user.displayName} (${user.email})`);
    }

    await batch.commit();
    console.log(`✅ Successfully created ${count} sample users.\n`);
}

async function main() {
    console.log('\n🌟 Starting Database Seeding...\n');
    console.log('═'.repeat(50));

    try {
        // Seed all collections
        await seedRooms();
        await seedActivities();
        await seedLoyaltyRewards();
        await createSampleUsers();

        console.log('═'.repeat(50));
        console.log('\n🎉 Seeding Complete!\n');
        console.log('Summary:');
        console.log(`  • ${rooms.length} rooms`);
        console.log(`  • ${activities.length} activities`);
        console.log(`  • ${loyaltyRewards.length} loyalty rewards`);
        console.log('  • 2 sample users\n');
    } catch (error) {
        console.error('\n❌ Seeding failed:', error);
        process.exit(1);
    } finally {
        process.exit(0);
    }
}

main();
