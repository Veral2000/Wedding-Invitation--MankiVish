# MankiVish — The Wedding

A premium, responsive wedding invitation website for **Mansi & Veral**.

**Wedding date:** Sunday, 28 February 2027

## Stack
- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Supabase (RSVP backend — configure credentials before enabling submissions)

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Configuration
Copy `.env.example` to `.env.local` and add your Supabase project URL and **server-side service role key**. Never expose the service role key with a `NEXT_PUBLIC_` prefix.

Run the SQL in `supabase/schema.sql` in the Supabase SQL editor to create the RSVP table.

## Current scope
The first implementation includes the invitation landing page, live countdown, floating floral animation, story and celebration placeholders, venue section, and RSVP form/API foundation. Final event names, timings, venues, dress codes, music, and gallery photos are intentionally left configurable until confirmed.

## Deployment
Deploy to Vercel and add the environment variables from `.env.example` to the project settings.
