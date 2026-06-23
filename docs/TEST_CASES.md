# Uppuveli Admin Panel — Test Cases

Comprehensive functional, security, and non-functional test plan for the
Uppuveli Hotel admin panel (Next.js 16 / React 19 / Firebase).

- **App under test:** `uppuveliadmin/` (Next.js App Router)
- **Backend:** Firebase project `uppuveli-hotel-app` (Firestore, Auth, Storage)
- **Last updated:** 2026-06-16

---

## How to use this document

Each test case has an ID, priority, preconditions, steps, and an expected
result. Execute against a **non-production / staging Firebase project** wherever
a test creates, edits, deletes, or seeds data — several of these cases mutate
shared Firestore collections that the live mobile app also reads.

**Priority legend:** P0 = critical (blocker), P1 = high, P2 = medium, P3 = low.

**Result column:** mark ✅ Pass / ❌ Fail / ⏭️ Skipped / 🚫 Blocked.

### Prerequisites

1. `cd uppuveliadmin && npm install`
2. `.env.local` populated (web `NEXT_PUBLIC_FIREBASE_*`, admin `FIREBASE_*`,
   `ADMIN_USERNAME`/`ADMIN_PASSWORD`, optional `EMAIL_*`) **or** a
   `service-account.json` in the project root.
3. An admin account exists (Firebase Auth user present in the `admins`
   collection with the `admin: true` claim — created via
   `node scripts/create-admin.js`).
4. `npm run dev` → app served at `http://localhost:3000`.

### Reference test data

| Item | Value |
| --- | --- |
| Admin email (Mechanism B) | `abc@gmail.com` |
| Admin password | `Abc@2002` |
| Env admin (Mechanism A) | `ADMIN_USERNAME` / `ADMIN_PASSWORD` from `.env.local` |
| Firestore collections | `bookings`, `activity_bookings`, `spa_appointments`, `spa_services`, `activities`, `rooms`, `menu_items`, `users`, `notifications`, `admins` |
| Storage folders | `experiences/`, `spa/`, `rooms/`, `menu_items/`, `uploads/` |

---

## 1. Authentication & Session

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| AUTH-01 | P0 | Login page renders | Visit `/login` while logged out | Branded login form with **Email** + **Password** fields and "Sign In" button renders; no console errors | |
| AUTH-02 | P0 | Valid email/password login (Mechanism B) | Enter `abc@gmail.com` / `Abc@2002`, submit | Signs in, redirects to `/` dashboard; `__session` httpOnly cookie set | |
| AUTH-03 | P1 | Env master-admin login (Mechanism A fallback) | Set `ADMIN_USERNAME`/`ADMIN_PASSWORD`, enter those values, submit | Falls back to custom-token flow, signs in, redirects to `/` | |
| AUTH-04 | P0 | Invalid password rejected | Enter valid email + wrong password | Inline error "Invalid email or password"; stays on `/login`; no cookie set | |
| AUTH-05 | P0 | Unknown email rejected | Enter `nobody@example.com` / anything | Inline error; stays on `/login` | |
| AUTH-06 | P1 | Empty fields blocked | Submit with empty email or password | Native `required` validation blocks submit; no network call | |
| AUTH-07 | P1 | Invalid email format blocked | Type `notanemail`, submit | `type="email"` validation prevents submission | |
| AUTH-08 | P0 | Non-admin Firebase user rejected | Sign in with a valid Firebase user that is NOT in `admins` and has no `admin` claim | `/api/auth/session` returns 403; user is signed out; error "This account is not authorized" | |
| AUTH-09 | P1 | Loading state | Submit valid credentials | Button shows spinner + "Signing in..." and is disabled during request | |
| AUTH-10 | P1 | Logout clears session | While logged in, click **Logout** in sidebar | Redirects to `/login`; `__session` cookie cleared; Firebase client signed out; refresh tokens revoked | |
| AUTH-11 | P1 | Logged-in user visiting /login | While authenticated, navigate to `/login` | Middleware redirects to `/` | |
| AUTH-12 | P1 | Session persists across reload | Log in, refresh the page | Stays authenticated on the dashboard (no redirect to login) | |
| AUTH-13 | P2 | Session credentials not configured | Unset `ADMIN_USERNAME`/`ADMIN_PASSWORD`, attempt env login | `/api/auth/login` returns 500 "Admin credentials are not configured"; email/password path unaffected | |
| AUTH-14 | P2 | Re-login after logout | Log out, then log back in | Login succeeds; a fresh session cookie is issued | |

## 2. Authorization & Route Protection (Security)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| SEC-01 | P0 | Unauthenticated dashboard access blocked | Logged out, GET `/` | 307 redirect to `/login` (middleware) | |
| SEC-02 | P0 | All dashboard routes protected | Logged out, visit `/rooms`, `/menu`, `/experiences`, `/spa`, `/spa-appointments`, `/activities`, `/users`, `/notifications`, `/seed` | Each redirects to `/login` | |
| SEC-03 | P0 | Forged cookie rejected server-side | Set `__session=garbage` cookie manually, GET `/` | Server layout (`getVerifiedSession`) rejects → redirect to `/login` (NOT rendered) | |
| SEC-04 | P0 | Expired/revoked session rejected | Log in, then revoke refresh tokens (or log out elsewhere), reload a dashboard page | Session no longer valid → redirect to `/login` | |
| SEC-05 | P0 | `/api/auth/session` rejects bogus ID token | POST `/api/auth/session` with `{ idToken: "not-a-real-token" }` | 401 "Invalid or expired credentials"; no cookie set | |
| SEC-06 | P1 | `/api/auth/session` rejects non-admin token | POST a valid ID token for a non-admin user | 403 "This account is not authorized as an admin" | |
| SEC-07 | P1 | `/api/auth/session` rejects missing token | POST `{}` | 400 "Missing idToken" | |
| SEC-08 | P0 | **`/api/seed` is unauthenticated (KNOWN ISSUE)** | POST `/api/seed` with no auth cookie | ⚠️ Currently returns 200 and seeds the DB. **Expected (target):** 401/403. File as a defect until fixed. | |
| SEC-09 | P0 | **`/api/send-booking-email` is unauthenticated (KNOWN ISSUE)** | POST `/api/send-booking-email` with arbitrary `{ booking, user }` and a `to` you control | ⚠️ Currently sends mail (open relay). **Expected (target):** auth required + `to` validated against the stored booking. File as a defect. | |
| SEC-10 | P1 | HTTPS cookie flag in production | Build with `NODE_ENV=production`, inspect cookie | `__session` cookie has `Secure`, `HttpOnly`, `SameSite=Lax` | |
| SEC-11 | P2 | Firestore rules enforce admin reads | With a forged cookie that passes presence but not verification, confirm client Firestore listeners still get `permission-denied` | Data does not load for non-admins | |
| SEC-12 | P2 | XSS in notification / content fields | Create a notification with `<script>alert(1)</script>` in title/message | Rendered as text, not executed (React escaping) | |

## 3. Dashboard Home (`/`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| DASH-01 | P1 | Page loads with stats | Open `/` | Shows Total Bookings, Total Revenue, Today's Check-ins, Spa Appointments, Activity Bookings cards | |
| DASH-02 | P1 | Total Bookings count | Compare card value to `bookings` collection size | Matches number of booking docs | |
| DASH-03 | P1 | Total Revenue sum | Sum `totalAmount` of `confirmed` bookings manually | Card equals that sum, formatted `LKR x,xxx` | |
| DASH-04 | P2 | "X pending" subtitle accuracy | Inspect the "pending" subtitle under Total Bookings | ⚠️ Known issue: the counter increments on `confirmed`, not `pending` status — verify against intended behavior and file if wrong | |
| DASH-05 | P1 | Today's Check-ins | Create a booking with `checkIn` = today | Card increments; bookings with other dates excluded | |
| DASH-06 | P1 | Spa Appointments count | Card vs `spa_appointments` where status in (pending, confirmed) | Matches | |
| DASH-07 | P1 | Activity Bookings count | Card vs `activity_bookings` where status in (pending, confirmed) | Matches | |
| DASH-08 | P1 | Recent Bookings list | View "Recent Bookings" section | Shows up to 5 most recent bookings with guest name, room, dates, amount, status pill | |
| DASH-09 | P2 | Real-time update | Add a booking in Firestore while dashboard is open | Stats and recent list update live without refresh | |
| DASH-10 | P2 | Empty state | With zero bookings | "No bookings yet" shown; numeric cards show 0 | |
| DASH-11 | P2 | Loading state | Throttle network, reload | "Loading dashboard..." shown before data arrives | |
| DASH-12 | P3 | Status pill colors | Bookings of each status | confirmed=green, cancelled=red, other=gray | |

## 4. Activity Bookings (`/activities`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| ACT-01 | P1 | List loads | Open `/activities` | Table of activity bookings sorted by `createdAt` desc | |
| ACT-02 | P1 | Summary stat cards | Inspect Total/Pending/Confirmed/Completed cards | Counts match the data | |
| ACT-03 | P1 | Search by activity name | Type an activity name | List filters to matching `activityName` | |
| ACT-04 | P2 | Search by contact name / ID | Search a `contactInfo.name` or booking ID substring | Matches found | |
| ACT-05 | P2 | Search miss on guestInfo name | Search by a name that exists only in `guestInfo` (not `contactInfo`) | ⚠️ Known gap: search does not match `guestInfo` names — verify/file | |
| ACT-06 | P1 | Status filter | Select each option (pending/confirmed/completed/cancelled/all) | Table filters accordingly | |
| ACT-07 | P0 | Update status | Change a row's status dropdown | `activity_bookings/{id}.status` updated in Firestore; pill color changes; no confirm dialog | |
| ACT-08 | P2 | Update status failure | Simulate offline, change status | `alert('Failed to update')` shown | |
| ACT-09 | P2 | Guest vs contact vs userId fallback | Rows with `guestInfo`, only `contactInfo`, or neither | Renders guest details, then contact, then `User: <uid>` fallback | |
| ACT-10 | P3 | Empty state | No bookings / filtered to none | "No bookings" row shown | |
| ACT-11 | P3 | Currency label | Inspect amount column | Shows `USD` prefix (note: inconsistent with LKR elsewhere) | |

## 5. Spa Appointments (`/spa-appointments`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| SPA-A-01 | P1 | List loads | Open `/spa-appointments` | Table sorted by `createdAt` desc; header count reflects total | |
| SPA-A-02 | P1 | Stat cards | Total/Pending/Confirmed/Completed | Match data | |
| SPA-A-03 | P1 | Search | Search by guest first/last name, email, or service name | Filters correctly | |
| SPA-A-04 | P1 | Status filter | Select each status | Filters correctly | |
| SPA-A-05 | P1 | Date filter — Today | Select "Today" | Only appointments with `date` = today shown | |
| SPA-A-06 | P1 | Date filter — Upcoming | Select "Upcoming" | Only `date >= today` | |
| SPA-A-07 | P1 | Date filter — Past | Select "Past" | Only `date < today` | |
| SPA-A-08 | P0 | Update status | Change status dropdown | `spa_appointments/{id}` `status` + `updatedAt` written | |
| SPA-A-09 | P2 | Duration fallback | Appointment with `duration` empty but `selectedPackage.duration` set | Displays package duration; else "N/A" | |
| SPA-A-10 | P2 | Therapist display | Appointment with/without `therapistPreference` | Shows preference or "No Preference" | |
| SPA-A-11 | P3 | Amount format | Inspect amount | `USD x.xx` (2 decimals) | |
| SPA-A-12 | P3 | Empty state | No matches | "No appointments found" | |

## 6. Experiences / Activities Content (`/experiences`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| EXP-01 | P1 | Grid loads | Open `/experiences` | Cards from `activities` collection (createdAt desc) with image, status badge, rating, price | |
| EXP-02 | P1 | Search | Type into search | Filters by name or description | |
| EXP-03 | P0 | Create — happy path | Click "Add New Experience", fill Name, Description, upload Image, Price, Duration, submit | New doc added to `activities`; redirect to `/experiences`; card appears | |
| EXP-04 | P0 | Create — required validation | Submit with empty Name/Description/Image/Price/Duration | Inline "required" errors; no submit | |
| EXP-05 | P1 | Image required | Fill all but skip image upload | "Image is required" error blocks save | |
| EXP-06 | P1 | Advanced options arrays | Expand Advanced, enter comma-separated Available Times / Included / To Bring | Saved as string arrays in Firestore | |
| EXP-07 | P1 | Category color auto-assign | Pick category "Water Sports" | `categoryColor` saved as the mapped hex (`#0EA5E9`) | |
| EXP-08 | P0 | Edit | Open a card → Edit, change a field, Update | Doc updated; `updatedAt` set; rating/reviews preserved | |
| EXP-09 | P1 | Toggle Active/Draft | Use card dropdown → Activate/Deactivate | `isActive` flips; badge updates Active↔Draft | |
| EXP-10 | P0 | Delete with confirm | Dropdown → Delete → confirm | `confirm()` shown; on OK doc removed; on Cancel kept | |
| EXP-11 | P1 | Cancel form | Start create, click Cancel | Navigates back without writing | |
| EXP-12 | P2 | Price numeric coercion | Enter price `120.50` | Stored as number 120.5 | |
| EXP-13 | P2 | Empty state | No matching experiences | "No experiences found" empty state | |
| EXP-14 | P3 | Edit non-existent id | Visit `/experiences/<bad-id>` | "Experience not found" message | |

## 7. Spa & Wellness Services (`/spa`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| SPA-S-01 | P1 | List loads | Open `/spa` | `spa_services` table sorted by price asc | |
| SPA-S-02 | P0 | Create | "Add New Service", fill Name, Description, Image, Category, Duration, Price, Currency, save | New doc in `spa_services`; redirect to list | |
| SPA-S-03 | P0 | Required validation | Submit without Name/Description/Image/Category | Inline errors block save | |
| SPA-S-04 | P0 | Edit | `/spa/{id}/edit`, change fields, save | Doc updated with `updatedAt` | |
| SPA-S-05 | P1 | Toggle Active | Click status pill | `isActive` flips Active↔Inactive | |
| SPA-S-06 | P0 | Delete (2-step) | Click Delete → Confirm | Inline Confirm/Cancel; on Confirm doc deleted | |
| SPA-S-07 | P2 | Category color styling | Service with `categoryColor` | Pill background/text use that color | |
| SPA-S-08 | P2 | Existing custom category preserved | Edit a service whose category is not in the preset list | Custom category remains selectable/selected | |
| SPA-S-09 | P3 | Empty state | No services | "No spa services yet" prompt with Add button | |

## 8. Rooms (`/rooms`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| ROOM-01 | P1 | List loads | Open `/rooms` | Table sorted by price asc; info banner about external booking system | |
| ROOM-02 | P1 | Summary stats | Inspect Total / Available / Unavailable / Avg Price | Values match data | |
| ROOM-03 | P0 | Create | "Add New Room", fill Name, Description, Price, Guests, Capacity, Size, Sq Ft, Bed Type, ≥1 image, save | New doc in `rooms` | |
| ROOM-04 | P0 | Required + Zod validation | Submit missing required fields (name, description, price, bedType, image) | Zod/RHF errors; "At least one image is required" if none | |
| ROOM-05 | P1 | Multi-image upload (max 5) | Upload images via `ImageUpload` | Up to 5 images; 6th blocked with alert | |
| ROOM-06 | P1 | Remove image | Click X on an uploaded image | Image removed from list; deleted from Storage if a Firebase URL | |
| ROOM-07 | P0 | Edit | Open room → Edit, change price, save | Doc updated; `updatedAt` set | |
| ROOM-08 | P1 | Toggle availability | Click Available/Unavailable pill | `available` flips; Available/Unavailable count updates | |
| ROOM-09 | P0 | Delete (2-step inline) | Click Delete → Confirm | Confirm/Cancel inline; on Confirm doc removed | |
| ROOM-10 | P2 | Amenities / Features parsing | Enter comma-separated amenities & features | Saved as arrays | |
| ROOM-11 | P3 | Price label currency | Inspect price | Shows `LKR` prefix | |
| ROOM-12 | P3 | No-image placeholder | Room without images | "No Image" placeholder shown | |

## 9. Menu (`/menu`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| MENU-01 | P1 | Grid loads | Open `/menu` | Cards from `menu_items` grouped/sorted by category then name | |
| MENU-02 | P0 | Add item (modal) | Click "Add Menu Item", fill Name (required), Category, Price, Type, Description, Image, Available, Save | New doc in `menu_items` | |
| MENU-03 | P0 | Name required | Submit modal with empty Name | Native required blocks save | |
| MENU-04 | P0 | Edit item | Click Edit on a card, change fields, Save | Doc updated; modal pre-filled with item values | |
| MENU-05 | P0 | Delete item | Click Delete → confirm | `confirm()`; on OK doc removed | |
| MENU-06 | P1 | Availability toggle | Toggle "Available for Order" checkbox, save | `isAvailable` saved; unavailable cards dimmed with "Unavailable" overlay | |
| MENU-07 | P1 | Price numeric | Enter price | Stored as number | |
| MENU-08 | P2 | Category "Other" | Choose Other category | Saved correctly | |
| MENU-09 | P2 | Image upload (single) | Upload an item image | `imageUrl` set; preview shown | |
| MENU-10 | P3 | Close modal | Open modal, click X or Cancel | Modal closes without saving | |
| MENU-11 | P3 | Currency display | Inspect price on card | Shows `currency` field (e.g. LKR) | |

## 10. Users (`/users`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| USR-01 | P1 | List loads | Open `/users` | Table from `users` sorted by `createdAt` desc | |
| USR-02 | P1 | Stat cards | Total Users / with Bookings / with Orders | Counts match | |
| USR-03 | P1 | Search | Search by name, email, or uid | Filters correctly | |
| USR-04 | P2 | Avatar fallback | User with/without `photoURL` | Image shown, else initial-letter avatar | |
| USR-05 | P2 | Permission-denied handling | Sign in as a user without `admins` membership (if reachable) | Graceful console warning, no crash | |
| USR-06 | P3 | Date formatting | Inspect Joined / Last Login | Localized dates or "-" when missing | |
| USR-07 | P3 | Empty state | No users | "No users found" | |
| USR-08 | P2 | Read-only | Confirm there are no edit/delete controls | Page is view-only | |

## 11. Notifications (`/notifications`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| NOT-01 | P1 | Page loads | Open `/notifications` | Send form + past notifications list | |
| NOT-02 | P0 | Send notification | Enter Title + Message, click Send | New doc in `notifications` (`isActive: true`, `createdBy: 'admin'`); appears in list | |
| NOT-03 | P0 | Required validation | Submit with empty title or message | Button disabled / blocked; no doc created | |
| NOT-04 | P1 | Title max length | Type > 100 chars in Title | Capped at 100 (`maxLength`) | |
| NOT-05 | P1 | Message max length + counter | Type in Message | Capped at 500; live "x/500 characters" counter updates | |
| NOT-06 | P1 | Sending state | Click Send | Button shows spinner + "Sending..."; disabled | |
| NOT-07 | P0 | Delete notification | Click trash icon → confirm | `confirm()`; on OK doc removed from list | |
| NOT-08 | P2 | Real-time list | Add a notification doc externally | List updates live | |
| NOT-09 | P3 | Empty state | No notifications | Bell empty state "No notifications sent yet" | |
| NOT-10 | P2 | Whitespace-only input | Title/message of only spaces | Trimmed; treated as empty, blocked | |

## 12. Image Upload (shared components)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| IMG-01 | P0 | Single upload (`ImageUploader`) | Choose an image in Experience/Spa/Menu form | Uploads to `storage/<folder>/`; progress %; preview + URL returned | |
| IMG-02 | P0 | Multi upload (`ImageUpload`) | Upload multiple room images | Each uploaded; thumbnails shown; count `n/5` | |
| IMG-03 | P1 | Max images enforced | Try to exceed 5 images | Alert "You can only upload up to 5 images" | |
| IMG-04 | P1 | Storage unauthorized error | With Storage rules denying writes | Friendly alert about Storage rules; no crash | |
| IMG-05 | P1 | CORS / network error | Simulate Storage CORS failure | Error alert with code/message; uploading state cleared | |
| IMG-06 | P2 | Non-image rejected | Try selecting a non-image file | `accept="image/*"` filters; (note: size/type not hard-enforced in code) | |
| IMG-07 | P2 | Large file (>5MB) | Upload a >5MB image | ⚠️ Helper text says "up to 5MB" but size is NOT enforced — verify expected behavior / file | |
| IMG-08 | P2 | Remove deletes from Storage | Remove a previously-uploaded room image | Removed from UI and from Storage when URL is a Firebase URL | |
| IMG-09 | P3 | Progress indicator | Upload a moderately large image | Percentage advances 0→100 | |

## 13. Booking Email Watcher (auto emails)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| EML-01 | P1 | New booking triggers email | With a dashboard tab open and `EMAIL_*` configured, create a `bookings` doc (createdAt now) with a valid email | `useBookingEmailWatcher` detects it, POSTs `/api/send-booking-email`, confirmation email sent | |
| EML-02 | P1 | Email content correct | Inspect received email | Subject "Booking Confirmation"; guest name, check-in/out, room, total rendered | |
| EML-03 | P2 | Only recent bookings | Create a booking with `createdAt` older than 5 min | Not picked up by the watcher | |
| EML-04 | P2 | Missing email graceful | Booking without `email`/user email | Falls back to user email; no crash if both absent (verify) | |
| EML-05 | P2 | Permission denied handled | Watcher without admin permission | Warns in console, no log spam, no crash | |
| EML-06 | P1 | Email send failure handled | Invalid SMTP creds | `/api/send-booking-email` returns 500; console error; UI unaffected | |
| EML-07 | P3 | No duplicate spam | Single new booking | Email sent once per added doc | |

## 14. Seeding (`/seed` and `/api/seed`)

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| SEED-01 | P1 | Seed page UI | Open `/seed` (authenticated) | Seeder UI with collection list and "Start Seeding" button | |
| SEED-02 | P1 | Run seed (client) | Click "Start Seeding" | `seedAll()` runs; rooms/activities/restaurants/spa/facilities populated; results JSON shown | |
| SEED-03 | P2 | Seed result reporting | After seeding | Status "✅ Seeding complete!" with per-collection results | |
| SEED-04 | P2 | Seed error handling | Break Firestore access, run seed | Status "❌ Error seeding data"; console error | |
| SEED-05 | P3 | Idempotency / duplication | Run seed twice | Document whether it duplicates or upserts (verify behavior) | |
| SEED-06 | P0 | `/api/seed` auth (see SEC-08) | POST `/api/seed` unauthenticated | Currently seeds (defect); target: rejected | |

## 15. API Routes (direct)

| ID | Pri | Title | Method / Path | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| API-01 | P0 | Login (valid env) | POST `/api/auth/login` `{username,password}` | 200 `{ success, token }` (custom token), no static cookie | |
| API-02 | P1 | Login (invalid) | POST `/api/auth/login` wrong creds | 401 "Invalid username or password" | |
| API-03 | P1 | Login (unconfigured) | POST with env vars unset | 500 "Admin credentials are not configured" | |
| API-04 | P0 | Session exchange | POST `/api/auth/session` `{idToken}` valid admin | 200, sets `__session` cookie | |
| API-05 | P1 | Session (bad/missing/non-admin) | POST variants | 400 / 401 / 403 respectively | |
| API-06 | P1 | Logout | POST `/api/auth/logout` | 200; clears `__session` (+ legacy cookie); revokes tokens | |
| API-07 | P0 | Send booking email (see SEC-09) | POST `/api/send-booking-email` | Currently unauthenticated (defect); validate `to` after fix | |
| API-08 | P1 | Method not allowed | GET the POST-only routes | 405 / appropriate error | |
| API-09 | P2 | Malformed JSON body | POST invalid JSON | 4xx/500 handled gracefully, no stack leak | |

## 16. Navigation & Layout

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| NAV-01 | P1 | Sidebar links | Click each sidebar item | Routes correctly: Dashboard, Activity Bookings, Spa Appointments, Notifications, Experiences, Spa & Wellness, Users | |
| NAV-02 | P1 | Active link highlight | Navigate between pages | Current route highlighted in sidebar | |
| NAV-03 | P1 | Live badges | Create a pending activity/spa booking | Sidebar badge count (pending activity + spa) updates live | |
| NAV-04 | P2 | Top bar search field | Type in top bar search | Input accepts text (note scope/behavior) | |
| NAV-05 | P2 | Direct deep link while logged in | Paste `/rooms/<id>` directly | Loads the edit page (after auth) | |
| NAV-06 | P3 | 404 / unknown route | Visit `/does-not-exist` | Next.js not-found handling; still gated by auth | |

## 17. Non-Functional / Cross-Cutting

| ID | Pri | Title | Steps | Expected result | Result |
| --- | --- | --- | --- | --- | --- |
| NFR-01 | P1 | Build succeeds | `npm run build` | Production build completes with no errors | |
| NFR-02 | P1 | Lint clean | `npm run lint` | No blocking lint errors | |
| NFR-03 | P1 | Type check | `npx tsc --noEmit` | No type errors | |
| NFR-04 | P2 | Responsive layout | Resize to mobile/tablet/desktop | Sidebar/grids/tables adapt; no broken overflow | |
| NFR-05 | P2 | Real-time consistency | Two browser tabs open | Edits in one reflect in the other live (onSnapshot) | |
| NFR-06 | P2 | Browser compatibility | Test on Chrome, Safari, Firefox | Renders and functions consistently | |
| NFR-07 | P2 | Error resilience | Disconnect network mid-session | Listeners error gracefully; alerts on failed writes; no white screen | |
| NFR-08 | P3 | Console hygiene | Use the app normally | No unhandled errors/uncaught promise rejections in console | |
| NFR-09 | P3 | Accessibility basics | Keyboard-navigate login + forms | Labels/focus rings present; forms submittable via keyboard | |
| NFR-10 | P3 | Currency consistency | Compare currency labels across modules | ⚠️ Mixed USD/LKR/$ across activities, spa, rooms, menu, experiences — confirm intended | |
| NFR-11 | P2 | Secrets not exposed | Inspect client bundle / network | No `FIREBASE_PRIVATE_KEY`, `ADMIN_PASSWORD`, or `EMAIL_PASSWORD` in client; only `NEXT_PUBLIC_*` present | |

## 18. Smoke / Regression Checklist (quick pass)

- [ ] Log in (email/password) → dashboard renders
- [ ] Dashboard stats + recent bookings populate
- [ ] Activity booking status update persists
- [ ] Spa appointment status update persists
- [ ] Create + edit + delete an Experience
- [ ] Create + edit + delete a Spa Service
- [ ] Create + edit + delete a Room (with image)
- [ ] Create + edit + delete a Menu item
- [ ] Send + delete a Notification
- [ ] Users list + search works
- [ ] Image upload (single + multi) works
- [ ] Logout clears session; protected routes redirect to `/login`
- [ ] Forged `__session` cookie is rejected

---

## Known issues to track (surfaced by these tests)

1. **`/api/seed` unauthenticated** (SEC-08 / SEED-06) — anyone can overwrite Firestore data.
2. **`/api/send-booking-email` unauthenticated + attacker-controlled `to`** (SEC-09 / API-07) — open mail relay + HTML/email injection.
3. **Dashboard "pending" counter** increments on `confirmed` status (DASH-04).
4. **Activity search** does not match `guestInfo` names (ACT-05).
5. **Image size not enforced** despite "up to 5MB" helper text (IMG-07).
6. **Inconsistent currency labels** across modules (NFR-10).
