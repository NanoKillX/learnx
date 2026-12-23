# LearnX

**Learn Anything. Build Everything. Free for Everyone.**

A Next.js learning platform starter with five initial tracks: HTML, CSS, JavaScript, Python and C. Includes a glassy dashboard, Firebase Authentication, Neon progress storage, starter lessons, daily missions, XP, levels and an HTML/CSS/JS playground.

## 1. Requirements

- Node.js 20+
- Existing Firebase project `nhub-x` (NHubX Hub)
- Existing Lynxo Neon PostgreSQL database

## 2. Install

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local`:
- Firebase web app values from Firebase Console → Project settings → Your apps.
- `DATABASE_URL` from the existing Lynxo Neon integration.
- `FIREBASE_SERVICE_ACCOUNT_JSON` from a Firebase service account key (server-side only).

Do not commit `.env.local` or share service account keys.

## 3. Firebase setup

In Firebase Console for project `nhub-x`:
1. Enable Authentication → Google.
2. Enable Authentication → Email/Password.
3. Add your local and deployed LearnX domains under Authentication → Settings → Authorized domains.
4. Copy the web app config into the `NEXT_PUBLIC_FIREBASE_*` variables.

Create a service account key for Firebase Admin token verification and put its minified JSON in `FIREBASE_SERVICE_ACCOUNT_JSON`. Keep this variable server-side only.

## 4. Neon database

Use the same Neon database as Lynxo. This project creates only `learnx_*` tables and does not modify Lynxo tables.

Run `database/schema.sql` once in the Neon SQL Editor. Set `DATABASE_URL` to the Lynxo database connection string (Vercel can provide it automatically when the Neon integration is connected).

## 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

## 6. Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import it into Vercel.
3. Add all variables from `.env.example` to the Vercel project.
4. Ensure the Vercel Neon integration supplies `DATABASE_URL`.
5. Run `database/schema.sql` once against the linked Neon database.
6. Add the production domain to Firebase Authorized domains.
7. Deploy.

## Current scope

- Working dashboard, course catalogue, course lesson view and lesson completion.
- Five starter courses with five lessons each (25 starter lessons).
- Three daily missions, XP, levels and saved progress for signed-in users.
- HTML/CSS/JavaScript iframe playground.
- Sinhala and Singlish language selectors are UI placeholders in this first build; lesson translations are not yet populated.
- Python and C have lesson examples, but secure server-side code execution is not included yet. Do not execute untrusted code on the web server.

## Important production follow-ups

- Add proper Sinhala and Singlish translations reviewed by fluent speakers.
- Add isolated Python/C compiler execution service with strict CPU, memory, time and network limits.
- Add rate limits and abuse protection to progress APIs.
- Add admin content management and complete course content.
- Add accessibility review, privacy policy and terms.
