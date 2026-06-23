require('./load-env')();
const admin = require('firebase-admin');

const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : undefined
};

console.log('Testing credentials from .env...');
console.log('Project ID:', serviceAccount.projectId);
console.log('Client Email:', serviceAccount.clientEmail);
// Don't log private key for security

if (!serviceAccount.privateKey) {
    console.error('Error: No private key found in .env');
    process.exit(1);
}

try {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
} catch (error) {
    console.error('Error initializing:', error);
    process.exit(1);
}

const db = admin.firestore();

async function verify() {
    try {
        const snapshot = await db.collection('spa_services').get();
        console.log(`Verification Success! Found ${snapshot.size} documents.`);
    } catch (error) {
        console.error('Verification failed:', error.code, error.message);
    }
}

verify();
