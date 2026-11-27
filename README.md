# TurfBook — Client

Sports turf booking platform (teaching project). Roles: **player**, **turf owner**, **admin**.

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS, Better Auth (JWT plugin), MongoDB, sonner.

## Run

```bash
npm install
cp .env.example .env         # fill in the values
npm run dev                  # http://localhost:3000
```

The API server (`turfbook-server`) must also be running.

## Features

- Email/password and Google sign in, role-based dashboards
- Browse turfs with server-side search, filter, sort and pagination
- Booking request, owner confirm/reject, Stripe payment
- Admin: users (role, block), turf approval, bookings, transactions

## Branches

`starter` (dummy data) → `step-1-auth` → `step-2-turfs` → `step-3-jwt-booking` → `step-4-payment` → `step-5-admin` / `complete`
