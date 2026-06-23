/**
 * Firebase Database Audit Script
 * Checks for invalid/problematic documents in spa_services and activities collections
 */

const admin = require('firebase-admin');
const path = require('path');

const serviceAccountPath = path.join(__dirname, '../service-account.json');

try {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin Initialized\n');
} catch (error) {
    console.error('Error initializing:', error);
    process.exit(1);
}

const db = admin.firestore();

// Expected fields for each collection
const EXPECTED_FIELDS = {
    spa_services: ['name', 'description', 'price', 'duration', 'category', 'imageUrl'],
    activities: ['name', 'description', 'price', 'duration', 'imageUrl', 'location'],
};

async function auditCollection(collectionName, expectedFields) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`AUDITING: ${collectionName}`);
    console.log('='.repeat(60));

    const snapshot = await db.collection(collectionName).get();
    console.log(`Total documents: ${snapshot.size}\n`);

    if (snapshot.size === 0) {
        console.log('⚠️  Collection is empty!');
        return { total: 0, issues: [] };
    }

    const issues = [];
    let docNum = 0;

    for (const doc of snapshot.docs) {
        docNum++;
        const data = doc.data();
        const docIssues = [];

        // Check for missing required fields
        for (const field of expectedFields) {
            if (data[field] === undefined || data[field] === null || data[field] === '') {
                docIssues.push(`Missing/empty: ${field}`);
            }
        }

        // Check imageUrl - should be http URL for Firebase Storage, not local asset
        if (data.imageUrl) {
            if (data.imageUrl.startsWith('assets/')) {
                docIssues.push(`Invalid imageUrl (local asset): ${data.imageUrl}`);
            } else if (!data.imageUrl.startsWith('http')) {
                docIssues.push(`Invalid imageUrl (not http): ${data.imageUrl}`);
            }
        }

        // Check for invalid price (should be a number > 0)
        if (data.price !== undefined && (typeof data.price !== 'number' || data.price <= 0)) {
            docIssues.push(`Invalid price: ${data.price}`);
        }

        // Log issues for this document
        if (docIssues.length > 0) {
            issues.push({
                id: doc.id,
                name: data.name || 'UNNAMED',
                issues: docIssues
            });
        }
    }

    // Print summary
    if (issues.length === 0) {
        console.log('✅ No issues found!');
    } else {
        console.log(`⚠️  Found ${issues.length} documents with issues:\n`);
        for (const item of issues) {
            console.log(`  📄 ${item.name} (${item.id})`);
            for (const issue of item.issues) {
                console.log(`     ❌ ${issue}`);
            }
            console.log('');
        }
    }

    return { total: snapshot.size, issues };
}

async function listAllDocs(collectionName) {
    console.log(`\n📋 Listing all documents in '${collectionName}':\n`);
    const snapshot = await db.collection(collectionName).get();

    snapshot.docs.forEach((doc, i) => {
        const data = doc.data();
        console.log(`${i + 1}. ${data.name || 'UNNAMED'}`);
        console.log(`   ID: ${doc.id}`);
        console.log(`   imageUrl: ${data.imageUrl || 'NONE'}`);
        console.log(`   price: ${data.price || 'NONE'}`);
        console.log('');
    });
}

async function main() {
    console.log('🔍 FIREBASE DATABASE AUDIT');
    console.log('==========================\n');

    const results = {};

    // Audit spa_services
    results.spa_services = await auditCollection('spa_services', EXPECTED_FIELDS.spa_services);

    // Audit activities
    results.activities = await auditCollection('activities', EXPECTED_FIELDS.activities);

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('AUDIT SUMMARY');
    console.log('='.repeat(60));

    for (const [collection, result] of Object.entries(results)) {
        const status = result.issues.length === 0 ? '✅' : '⚠️';
        console.log(`${status} ${collection}: ${result.total} docs, ${result.issues.length} with issues`);
    }

    // Optionally list all documents for review
    console.log('\n' + '='.repeat(60));
    console.log('DOCUMENT LISTING (for review)');
    console.log('='.repeat(60));

    await listAllDocs('spa_services');
    await listAllDocs('activities');

    console.log('\n✅ Audit complete!');
    process.exit(0);
}

main().catch(err => {
    console.error('Audit failed:', err);
    process.exit(1);
});
