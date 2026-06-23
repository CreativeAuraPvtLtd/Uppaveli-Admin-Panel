
const admin = require('firebase-admin');
const { beverages, spaServices, onsiteLocations } = require('./data');
const path = require('path');

// Initialize Firebase Admin
// Finding the service account file automatically or using the known one
const serviceAccountPath = path.join(__dirname, '../service-account.json');

try {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin Initialized');
} catch (error) {
    console.error('Error initializing Firebase Admin:', error);
    process.exit(1);
}

const db = admin.firestore();

async function seedBeverages() {
    console.log('Seeding Beverages...');
    const batch = db.batch();
    const collectionRef = db.collection('menu_items');

    let count = 0;
    for (const item of beverages) {
        const docRef = collectionRef.doc(); // Auto-ID
        // Ensure all fields are present
        const docData = {
            name: item.name,
            price: item.price,
            currency: item.currency,
            category: item.category,
            volume: item.volume || null,
            description: item.description || null,
            type: 'beverage', // Tagging as beverage
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };
        batch.set(docRef, docData);
        count++;

        // Batches have a limit of 500
        if (count % 400 === 0) {
            await batch.commit();
            console.log(`Committed ${count} beverages...`);
            // Start new batch
        }
    }

    await batch.commit();
    console.log(`Successfully seeded ${count} beverages.`);
}

async function seedSpaServices() {
    console.log('Seeding Spa Services...');

    // Step 1: Clear existing documents
    console.log('Clearing existing spa_services...');
    const collectionRef = db.collection('spa_services');
    const snapshot = await collectionRef.get();

    if (snapshot.size > 0) {
        const deleteBatch = db.batch();
        snapshot.docs.forEach((doc) => {
            deleteBatch.delete(doc.ref);
        });
        await deleteBatch.commit();
        console.log(`Deleted ${snapshot.size} existing spa services.`);
    }

    // Step 2: Seed new data
    const batch = db.batch();
    let count = 0;

    // Helper to get image based on category
    const getPlaceholderImage = (categoryName) => {
        const lower = categoryName.toLowerCase();
        if (lower.includes('body')) return 'assets/images/beach.png'; // Example
        if (lower.includes('face') || lower.includes('skin')) return 'assets/images/breeze.png';
        if (lower.includes('foot') || lower.includes('feet')) return 'assets/images/garden.png';
        return 'assets/images/room.png';
    };

    for (const category of spaServices) {
        const categoryName = category.category_name;

        if (category.services) {
            for (const service of category.services) {
                const docRef = collectionRef.doc(); // Auto-ID or use service.service_id if unique

                const docData = {
                    name: service.name,
                    subtitle: service.subtitle || '',
                    description: service.description,
                    category: categoryName,

                    // Store pricing array directly 
                    pricing: service.pricing.map(p => ({
                        duration: p.duration,
                        price: p.price,
                        currency: p.currency
                    })),

                    // Legacy/Compat fields for existing model (will need to update Flutter model too)
                    price: service.pricing[0]?.price || 0, // Fallback for list view sort/display if needed
                    duration: service.pricing[0]?.duration || '',
                    priceUnit: service.pricing[0]?.currency || 'USD',

                    // Defaults
                    categoryColor: '#C9A633',
                    rating: 5.0,
                    reviews: 0,
                    imageUrl: getPlaceholderImage(categoryName),
                    included: [],
                    benefits: [],
                    therapistQualification: 'Certified Therapist',
                    productsUsed: 'Natural Oils',
                    contraindications: [],
                    preTreatment: [],
                    availableTimes: ['09:00', '20:00'],
                    gallery: [],

                    createdAt: admin.firestore.FieldValue.serverTimestamp()
                };

                batch.set(docRef, docData);
                count++;
            }
        }
    }

    await batch.commit();
    console.log(`Successfully seeded ${count} spa services.`);
}

async function seedOnsiteLocations() {
    console.log('Seeding On-site Locations...');
    const batch = db.batch();
    // Using 'onsite_locations' as the collection name per plan
    const collectionRef = db.collection('onsite_locations');

    let count = 0;
    for (const location of onsiteLocations) {
        // Use the ID provided in data.js to ensure easy linking later (optional, but good for stability)
        const docRef = location.id ? collectionRef.doc(location.id) : collectionRef.doc();

        const docData = {
            ...location,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        };

        batch.set(docRef, docData);
        count++;
    }

    await batch.commit();
    console.log(`Successfully seeded ${count} on-site locations.`);
}

async function main() {
    try {
        // Commenting out previous seed functions to avoid duplicate/extra costs if re-run frequently,
        // or keep them if idempotency is managed. Since we auto-ID beverages, re-running seedBeverages invalidly duplicates data.
        // Assuming user wants to run THIS new seeding mainly.
        // await seedBeverages(); 
        await seedSpaServices();

        // Only running the new one for now to stay safe.
        // await seedOnsiteLocations();

        console.log('Seeding complete!');
    } catch (error) {
        console.error('Seeding failed:', error);
    } finally {
        // Exit headers
        process.exit(0);
    }
}

main();
