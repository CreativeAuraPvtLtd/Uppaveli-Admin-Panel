
require('./load-env')();
const admin = require('firebase-admin');
const path = require('path');

const serviceAccountPath = path.join(__dirname, '../service-account.json');
console.log('Loading service account from:', serviceAccountPath);

try {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin Initialized');
} catch (error) {
    console.error('Error initializing Firebase Admin:', error);
    console.error('Make sure "admin/service-account.json" exists and is valid.');
    console.error('You can download a new key from Firebase Console -> Project Settings -> Service Accounts.');
    process.exit(1);
}

const auth = admin.auth();
const db = admin.firestore();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error('ADMIN_EMAIL and ADMIN_PASSWORD must be set before running this script.');
    process.exit(1);
}

async function createAdminUser() {
    console.log(`\nCreating Admin User: ${ADMIN_EMAIL}...`);

    try {
        // 1. Create or Get User in Auth
        let userRecord;
        try {
            userRecord = await auth.getUserByEmail(ADMIN_EMAIL);
            console.log('  User already exists in Auth. Updating password...');
            await auth.updateUser(userRecord.uid, {
                password: ADMIN_PASSWORD,
                emailVerified: true
            });
        } catch (error) {
            if (error.code === 'auth/user-not-found') {
                console.log('  User not found. Creating new user...');
                userRecord = await auth.createUser({
                    email: ADMIN_EMAIL,
                    password: ADMIN_PASSWORD,
                    emailVerified: true,
                    displayName: 'Admin User'
                });
            } else {
                throw error;
            }
        }

        const uid = userRecord.uid;
        console.log(`  Auth User Ready: ${uid}`);

        // 2. Add to Admins Collection in Firestore
        console.log('  Granting admin privileges in Firestore...');
        await db.collection('admins').doc(uid).set({
            email: ADMIN_EMAIL,
            username: 'admin', // For backward compatibility if needed
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            role: 'super_admin'
        });

        console.log('  ✓ Added to "admins" collection.');

        // 3. Optional: Add custom custom claims
        await auth.setCustomUserClaims(uid, { admin: true });
        console.log('  ✓ Set custom admin claim.');

        console.log('\nSUCCESS! Admin user created/updated.');
        console.log('------------------------------------------------');
        console.log(`Email:    ${ADMIN_EMAIL}`);
        console.log('Password: configured from ADMIN_PASSWORD');
        console.log('------------------------------------------------\n');

    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        process.exit(0);
    }
}

createAdminUser();
