# Uppuveli Admin Panel

This repository contains the Next.js admin panel for managing hotel content, bookings, spa services, activities, users, notifications, and outbound booking emails.

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Firebase client SDK
- Firebase Admin SDK
- Nodemailer for booking confirmation email delivery
- Tailwind CSS 4

## Setup

1. Install Node.js 20 or newer.
2. Install project dependencies:

```bash
npm install
```

3. Create a local environment file:

```bash
cp .env.example .env.local
```

4. Fill in the Firebase, admin login, and email values in `.env.local`.
5. Start the development server:

```bash
npm run dev
```

6. Open the local app at:

```text
http://localhost:3000
```

## Production Build

Run a production build locally with:

```bash
npm run build
```

Start the built application with:

```bash
npm run start
```

## Environment Variables

Create `.env.local` for local development and configure the same variables in the hosting provider for production.

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

ADMIN_USERNAME=
ADMIN_PASSWORD=
ADMIN_EMAIL=

EMAIL_USER=
EMAIL_PASSWORD=
```

### Firebase Client Variables

These fields are used by `lib/firebase.ts` in browser/client-side Firebase SDK calls. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser by Next.js, so they should only contain Firebase web app configuration values.

| Variable | Required | Used For | Where To Get It |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Yes | Identifies the Firebase web app when the browser SDK connects to Firebase services. | Firebase Console, Project Settings, General, Web app config. |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Yes | Firebase Authentication domain for the project. Usually `<project-id>.firebaseapp.com`. | Firebase Console, Project Settings, General, Web app config. |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Yes | Project ID used by the client SDK for Firestore, Auth, and Storage references. | Firebase Console, Project Settings, General. |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Yes | Storage bucket used by image upload features. | Firebase Console, Project Settings, General, or Firebase Storage bucket settings. |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Yes | Firebase sender ID included in the web app config. | Firebase Console, Project Settings, General, Web app config. |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Yes | Unique Firebase web app identifier. | Firebase Console, Project Settings, General, Web app config. |

### Firebase Admin Variables

These fields are used by `lib/firebase-admin.ts` and server-side scripts that need privileged Firebase access. They must stay server-side only and should be configured through `.env.local` locally or the hosting provider's protected environment variable settings in production.

| Variable | Required | Used For | Where To Get It |
| --- | --- | --- | --- |
| `FIREBASE_PROJECT_ID` | Yes | Selects the Firebase project for server-side Admin SDK operations. | Firebase Console, Project Settings, General, or the service account JSON file. |
| `FIREBASE_CLIENT_EMAIL` | Yes | Service account identity used by Firebase Admin SDK. | Firebase Console, Project Settings, Service Accounts, generated private key JSON. |
| `FIREBASE_PRIVATE_KEY` | Yes | Private key used to authenticate Firebase Admin SDK requests. | Firebase Console, Project Settings, Service Accounts, generated private key JSON. |

When adding `FIREBASE_PRIVATE_KEY` to `.env.local` or a deployment dashboard, keep the full key value and preserve escaped newlines as `\n`.

For local-only development, the app can also load a `service-account.json` file from the repository root. Do not commit this file.

### Admin Login Variables

These fields control the admin login endpoint in `app/api/auth/login/route.ts` and the admin-user creation utility in `scripts/create-admin.js`.

| Variable | Required | Used For | Notes |
| --- | --- | --- | --- |
| `ADMIN_USERNAME` | Yes | Username accepted on the admin login screen. | Choose a private username for the handover recipient. |
| `ADMIN_PASSWORD` | Yes | Password accepted on the admin login screen. Also used by `scripts/create-admin.js` when creating or updating a Firebase Auth admin user. | Use a strong generated password and store it outside the repository. |
| `ADMIN_EMAIL` | Required for `scripts/create-admin.js` | Email address for the Firebase Auth admin user created by the script. | This is separate from the username used by the simple admin login endpoint. |

### Email Variables

These fields are used by `lib/email/emailService.ts` to send booking confirmation emails through Nodemailer.

| Variable | Required | Used For | Notes |
| --- | --- | --- | --- |
| `EMAIL_USER` | Yes, if booking emails are enabled | Mailbox address used as the sender for booking emails. | For Outlook, use the full email address. |
| `EMAIL_PASSWORD` | Yes, if booking emails are enabled | Password used by Nodemailer to authenticate with the mailbox provider. | Use an app password when the provider supports it. Do not use or commit a personal account password. |

## General Configuration

### Firebase

Firebase client initialization lives in `lib/firebase.ts`.

Firebase Admin initialization lives in `lib/firebase-admin.ts`. It first tries to load a local `service-account.json` file for development, then falls back to the `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` environment variables.

### Authentication

The admin login endpoint is `app/api/auth/login/route.ts`. It validates `ADMIN_USERNAME` and `ADMIN_PASSWORD`, creates a Firebase custom token for the admin session, and sets an `admin_authenticated` HTTP-only cookie.

### Email

Booking email delivery is handled by `lib/email/emailService.ts` and `app/api/send-booking-email/route.ts`. The dashboard layout uses `lib/hooks/useBookingEmailWatcher.ts` to watch for new bookings and trigger email delivery.

### Firebase Storage CORS

Storage CORS configuration is stored in `cors.json`. Apply it to the Firebase Storage bucket when image uploads need browser access from the deployed domain.

### Seed And Maintenance Scripts

The `scripts` directory contains utility scripts for seeding and verifying Firebase data. Run scripts from the repository root after configuring Firebase Admin credentials.

Common commands:

```bash
npm run lint
node scripts/verify_env.js
node scripts/seed.js
node scripts/create-admin.js
```

When running `scripts/create-admin.js`, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the shell or in the environment before executing the script.

## Handover Notes

Do not include `.env`, `.env.local`, service account JSON files, downloaded Firebase private keys, lint output files, audit output files, or personal notes in handover archives. These files are ignored by `.gitignore` and should be supplied through secure deployment settings or a password manager instead.
