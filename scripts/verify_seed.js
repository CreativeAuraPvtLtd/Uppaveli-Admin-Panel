const admin = require('firebase-admin');
const path = require('path');

const serviceAccountPath = path.join(__dirname, '../service-account.json');

try {
    const serviceAccount = require(serviceAccountPath);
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
        console.log(`Verification: Found ${snapshot.size} documents in 'spa_services' collection.`);

        if (snapshot.size > 0) {
            const firstDoc = snapshot.docs[0].data();
            console.log('Sample Document Name:', firstDoc.name);
            console.log('Sample Pricing:', JSON.stringify(firstDoc.pricing));
        }
    } catch (error) {
        console.error('Verification failed!');
        console.error('Error Code:', error.code);
        console.error('Error Message:', error.message);
    }
}

verify();
