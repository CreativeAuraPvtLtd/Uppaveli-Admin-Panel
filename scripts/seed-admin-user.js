
const admin = require('firebase-admin');
const path = require('path');

// Initialize Firebase Admin
// Try import or require service account
try {
    const serviceAccount = require('../service-account.json');
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin Initialized');
} catch (error) {
    console.error('Error initializing Firebase Admin:', error);
    process.exit(1);
}

const db = admin.firestore();

async function seedAdminUser() {
    console.log('Seeding "admin-user" into admins collection...');
    try {
        await db.collection('admins').doc('admin-user').set({
            username: 'admin',
            role: 'master',
            description: 'Ghost admin user for Env Login Bridge',
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        console.log('✅ Successfully created admins/admin-user document.');
    } catch (error) {
        console.error('❌ Error seeding admin user:', error);
    } finally {
        process.exit(0);
    }
}

seedAdminUser();
