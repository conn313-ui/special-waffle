# Phase 4 — Auth + Allowlist: your setup steps

I can't create a Supabase account for you (needs your own email/GitHub sign-up),
so here's exactly what to do. Should take about 10 minutes, no credit card needed.

## 1. Create the Supabase project

1. Go to supabase.com and sign up / log in (free).
2. "New project" — name it whatever you want (e.g. "japan-trip"), pick a
   database password (save it somewhere, you likely won't need it day to
   day), pick the region closest to you.
3. Wait ~2 minutes for it to spin up.

## 2. Run the database schema

1. In the Supabase dashboard: **SQL Editor** → **New query**.
2. Open `supabase/migrations/0001_init.sql` in this project, copy the
   whole file, paste it into the SQL editor, and click **Run**.
3. You should see "Success. No rows returned." That created all 11 tables
   and the access rules (row level security) described in
   `output/data-model.md`.

## 3. Turn on email sign-in

1. Dashboard → **Authentication** → **Providers** → make sure **Email** is
   enabled (it is by default).
2. Dashboard → **Authentication** → **URL Configuration** → set **Site URL**
   to `http://localhost:3000` for now (you'll change this to the real
   domain when we deploy).

## 4. Get your API keys and connect the app

1. Dashboard → **Project Settings** → **API**.
2. Copy the **Project URL** and the **anon / public** key (NOT the
   `service_role` key — never share or use that one in this app).
3. In `trip-planner/app/`, copy `.env.example` to a new file called
   `.env.local`, and paste the two values in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your project URL>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your anon key>
   ```
   `.env.local` is gitignored — it never gets committed or shared.

## 5. Add yourself (and later, friends) to the allowlist

Nobody can get past login unless their email is in the `allowlist` table.

1. Dashboard → **Table Editor** → `allowlist` → **Insert row**.
2. Add your own email. Repeat for each friend once you have their emails —
   just tell me the list and I'll hand you the exact SQL to paste in, or
   you can keep using the Table Editor yourself.

## 6. Try it

```
cd trip-planner/app
npm run dev
```

Open `http://localhost:3000` — it should bounce you to `/login`. Enter your
allowlisted email, check that inbox for the sign-in link, click it. You
should land back on Trip Home, signed in, with a "Sign out" link at the top.

If you enter an email that's *not* on the allowlist, it'll sign you out
automatically and show an "invite-only" page instead of the app.

## What's still not wired up

The itinerary/ideas/checklist screens still show the static seed data from
Phase 3 — they're not reading from the database yet. That's Phase 5 (the
core loop). Costs and Availability are still placeholders too.
