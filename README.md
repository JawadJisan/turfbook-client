# TurfBook — Client

Sports turf booking platform built in the Assignment 9 incubator session. Roles: **player**, **turf owner**, **admin**.

📄 **[Session handout (PDF)](docs/Assignment-9-Incubator-Handout.pdf)**: what you learn, the project requirements, AI tools and a pre-submit checklist.

Server repository: https://github.com/JawadJisan/turfbook-server

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS, Better Auth (JWT plugin), MongoDB, sonner.

## Features

- Email/password and Google sign in, role-based dashboards
- Browse turfs with server-side search, filter, sort and pagination
- Booking request, owner confirm/reject, Stripe payment
- Admin: users (role, block), turf approval, bookings, transactions

## Setup

You need Node.js 22 or newer, a MongoDB Atlas cluster and a Stripe account (test mode).
Clone both repositories into one folder:

```bash
git clone https://github.com/JawadJisan/turfbook-client.git client
git clone https://github.com/JawadJisan/turfbook-server.git server
```

1. **Client** (first terminal)
   ```bash
   cd client
   npm install
   cp .env.example .env     # fill in the values
   npm run dev              # http://localhost:3000
   ```
2. **Server** (second terminal)
   ```bash
   cd server
   npm install
   cp .env.example .env     # fill in the values
   npm run dev              # http://localhost:5000
   ```
3. **Test data** (third terminal, in `server`, while the client is running)
   ```bash
   npm run seed
   ```
   This creates `admin@turfbook.test`, `owner@turfbook.test` and `player@turfbook.test` with the password `Test1234`
   (set `SEED_PASSWORD` to use your own, and always do that on a deployed site), plus sample turfs.

Notes:

- `MONGODB_URI` and `DB_NAME` must be the same in both `.env` files.
- In Atlas, add your IP address under **Network Access**.
- Image upload needs a free key from https://api.imgbb.com.
- Google login is optional. Redirect URI: `http://localhost:3000/api/auth/callback/google`.
- Stripe test card: `4242 4242 4242 4242`, any future date, any CVC.
- Never commit `.env`.

## Where to read

| Topic | File |
|---|---|
| Authentication | `lib/auth.ts`, `lib/auth-client.ts` |
| Session, token and role checks | `lib/core/server.ts`, `proxy.ts` |
| Reading data | `lib/api/` |
| Changing data | `lib/actions/` |

## Branches

- `main`: the finished project, with explanation comments (in Bangla) above the code
- `starter`: where the session began, so you can practise from it (`git switch starter`)

> Do not submit TurfBook as your assignment. Take the ideas and build your own theme, design and code.
