# Thrift Circle
### Campus Buy · Sell Marketplace for VIT Vellore

> A peer-to-peer marketplace exclusively for VIT Vellore students to buy and sell items within campus — verified sign-in, no in-app payments, and a same-day cleanup of anything that's closed.

**Live:** [thrift-circle-vit.vercel.app](https://thrift-circle-vit.vercel.app)

---

## What it does

Thrift Circle solves a real campus problem: students have textbooks, cycles, and everyday items they want to pass on, and other students who want them — but no reliable, trusted platform to connect them.

Thrift Circle restricts access to verified VIT students only (via Google SSO against the `vitstudent.ac.in` domain), lets each seller choose exactly one way to be contacted, and keeps the platform's job simple: connect buyer and seller, then get out of the way.

---

## Features

### For Buyers
- Browse all active listings without logging in
- Filter by category (Books, Electronics, Video Games, Clothes, Household, Kitchen, Tools, Sports, Cycles, Furniture, Food, Other)
- Filter by listing type (For Sale / Free) and price range
- Free-text search across listing titles and descriptions
- Paginated results — URL preserves filters (shareable, back-button friendly)
- Seller contact — one method of the seller's choosing (email, phone, WhatsApp, or Instagram) — visible only after signing in
- Wishlist any listing with a single click — tracked across sessions
- Report a listing that looks like a scam, prohibited item, or otherwise wrong

### For Sellers
- Post a listing with up to 4 photos, a category, condition, price, and a contact method
- Up to 5 active listings at a time — no bulk/storefront selling
- Manage listings from a personal dashboard
- Move listings through a status state machine: Active ⇄ Reserved → Sold, or Active ⇄ Archived
- **Sold or Archived listings — and their photos — are permanently deleted by the end of that same day.** No listing history is retained.

### Wishlist
- Save any listing (including your own) with a heart button on the card and detail page
- Two tabs: Other Listings, My Listings
- Private — not visible to logged-out users

### Trust & Moderation
- Google SSO only — no passwords, no OTP
- VIT domain enforced server-side via Google's `hd` (hosted domain) claim — cannot be spoofed
- Registration number read from the student's Google account name when present (e.g. "Jane Doe 22BCE1234")
- Two roles: `user` and `admin`. Admin status is a flag on a real, Google-verified account — never a shared password — and any admin can grant or revoke it on another account by email
- Anyone signed in can report a listing; admins get a review queue to resolve reports or remove the listing outright

---

## Architecture

```
┌──────────────────────┐        REST API        ┌──────────────────────┐
│  React + Vite + TS   │ ◄────────────────────► │  Node + Express      │
│  Tailwind CSS        │                         │  Mongoose            │
│  React Query         │                         │  node-cron           │
│  @react-oauth/google  │                         │                      │
│                      │                         └──────────┬───────────┘
│  Vercel              │                                    │
└──────────────────────┘                         ┌──────────▼───────────┐
                                                  │  MongoDB (Atlas)     │
                                                  └──────────────────────┘
                                                             │
                                                  ┌──────────▼───────────┐
                                                  │  Cloudinary          │
                                                  │  (image storage)     │
                                                  └──────────────────────┘
```

---

## Key Architectural Decisions

### 1. Google SSO over custom auth
The Google ID token's `hd` (hosted domain) claim gives cryptographic proof that the account belongs to `vitstudent.ac.in` — stronger than any OTP-based verification, with zero password/OTP infrastructure to run.

### 2. Seller-chosen contact method instead of in-app chat
Rather than always exposing a seller's email and phone together, each listing carries one `contactMethod` the seller picked (email, phone, WhatsApp, or Instagram). It's still gated behind sign-in and never bulk-exposed in the public browse feed — only on a listing's own detail page.

### 3. Same-day purge instead of listing history
Once a listing is marked Sold or Archived, a nightly cron job (`node-cron`, midnight IST) deletes the document and its Cloudinary images together. Thrift Circle is built for occasional, one-off selling — not a storefront — so no sales history, ratings, or "expired" archive is kept.

### 4. A hard cap on active listings
Each seller can have at most 5 active listings at once, enforced server-side on creation and on reactivating an archived listing.

### 5. Role-based admin, not a shared credential
Admin is a `role` field on a real user document tied to a real Google account — auditable and individually revocable — seeded once via an `INITIAL_ADMIN_EMAIL` env var, then managed by existing admins through the admin dashboard.

### 6. Image pipeline
Uploads go through `multer` (memory storage) → `sharp` (rotate, resize to ≤800px, re-encode as JPEG q85) → Cloudinary, mirroring the normalization guarantees regardless of what the user uploads.

### 7. Mongo text index for search
`title`/`description` carry a compound text index, queried via `$text`/`$meta: "textScore"` — the MongoDB equivalent of a ranked full-text search.

---

## Data Model

```
User
  googleId, email, name, regNo, phoneNumber, avatarUrl, role ('user' | 'admin'), createdAt

Category
  name, slug, icon

Listing
  seller → User, category → Category,
  title, description, price, listingType, condition,
  status ('active' | 'reserved' | 'sold' | 'archived'),
  images[], contactMethod { type, value }, purgeAt, createdAt

Wishlist
  user → User, listing → Listing, createdAt (unique per user+listing)

Report
  listing → Listing, reportedBy → User, reason, note, status ('open' | 'resolved'), createdAt
```

---

## Local Setup

### Prerequisites
- Node.js 18+
- A MongoDB instance (local via `docker compose up -d`, or MongoDB Atlas)
- A Google Cloud project with OAuth 2.0 credentials
- A Cloudinary account

### Server
```bash
cd server
npm install
cp .env.example .env        # fill in your values
npm run seed                # seeds the 12 default categories
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env        # fill in your values
npm run dev
```

### Environment Variables

**server/.env**
```
MONGODB_URI=mongodb://localhost:27017/thriftcircle
JWT_SECRET=
GOOGLE_CLIENT_ID=
ALLOWED_ORIGINS=http://localhost:5173
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
INITIAL_ADMIN_EMAIL=
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, TypeScript |
| Styling | Tailwind CSS |
| State / Data | React Query, Context API |
| Auth (client) | @react-oauth/google |
| HTTP client | Axios |
| Backend | Node.js, Express |
| Auth (server) | jsonwebtoken, google-auth-library |
| ODM | Mongoose |
| Validation | Zod |
| Image processing | sharp |
| Background jobs | node-cron |
| Rate limiting | express-rate-limit |
| Sanitisation | sanitize-html |
| Database | MongoDB (Atlas) |
| Image storage | Cloudinary |
| Frontend host | Vercel |
| Backend host | Render |

---

## Security

- Google `hd` claim verified server-side on every login — domain restriction cannot be bypassed client-side
- JWT secret must be set via env var — the server refuses to start without one
- All text inputs sanitised with `sanitize-html` before DB writes
- Uploaded images are re-encoded through `sharp`, never stored as the raw user-supplied file
- Contact details are absent (never null) from unauthenticated and public-feed API responses
- Rate limiting on auth, listing creation/updates, wishlist, and report endpoints
- CORS restricted to configured origins
- Zod enforces every request shape before business logic runs
