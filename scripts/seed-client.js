require('./load-env')();

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, serverTimestamp } = require('firebase/firestore');

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const missingConfig = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key);

if (missingConfig.length > 0) {
    console.error(`Missing Firebase client config: ${missingConfig.join(', ')}`);
    process.exit(1);
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Import data
const { rooms, activities, loyaltyRewards } = require('./data-extended');

async function seedWithClientSDK() {
    console.log('\n🌟 Starting Database Seeding (Client SDK)...\n');
    console.log('═'.repeat(50));

    try {
        // Seed Rooms
        console.log('\n📦 Seeding Rooms...');
        for (const room of rooms) {
            await addDoc(collection(db, 'rooms'), {
                ...room,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            console.log(`  ✓ ${room.name}`);
        }

        // Seed Activities
        console.log('\n📦 Seeding Activities...');
        for (const activity of activities) {
            await addDoc(collection(db, 'activities'), {
                ...activity,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            console.log(`  ✓ ${activity.name}`);
        }

        // Seed Loyalty Rewards
        console.log('\n📦 Seeding Loyalty Rewards...');
        for (const reward of loyaltyRewards) {
            await addDoc(collection(db, 'loyalty_rewards'), {
                ...reward,
                createdAt: serverTimestamp()
            });
            console.log(`  ✓ ${reward.name}`);
        }

        console.log('\n═'.repeat(50));
        console.log('\n🎉 Seeding Complete!\n');
    } catch (error) {
        console.error('\n❌ Seeding failed:', error);
    }
}

seedWithClientSDK();
