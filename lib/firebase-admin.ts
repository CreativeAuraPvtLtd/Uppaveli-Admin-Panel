// lib/firebase-admin.ts - Firebase Admin SDK setup

import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// Helper to get config
const getFirebaseAdminConfig = () => {
  // 1. Try Local File (Best for local dev)
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const serviceAccount = require('../service-account.json');
    console.log('✅ Loaded Firebase Admin from service-account.json');
    return {
      credential: cert(serviceAccount)
    };
  } catch (e) {
    // Usage: Explicitly ignore module not found to fall back
  }

  // 2. Try Env Vars (Production / Vercel)
  if (process.env.FIREBASE_PRIVATE_KEY) {
    return {
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    };
  }

  console.warn("⚠️ No Firebase Admin credentials found.");
  return {};
};

const firebaseAdminConfig = getFirebaseAdminConfig();

// Initialize Firebase Admin
export const adminApp = getApps().length === 0
  ? initializeApp(firebaseAdminConfig)
  : getApps()[0];

export const adminDb = getFirestore(adminApp);
export const adminAuth = getAuth(adminApp);
