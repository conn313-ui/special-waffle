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

## 4b. Switch the email templates to a 6-digit code (required)

We tried a clickable sign-in link first — it kept breaking in ways that were
hard to reproduce (which browser/app opens the link, cached old emails,
etc). Switched to something much sturdier: the app emails a 6-digit code,
you type it into the page. No links, no redirects, nothing that depends on
which browser or device opens the email.

Edit **two** templates the same way — Supabase sends "Confirm signup" the
*first* time a given email ever signs in, and "Magic Link" every time after,
so both need the code visible or whichever one fires will look broken.

1. Dashboard → **Authentication** → **Email Templates** → **Magic Link**.
   Replace the whole "Message body" box with:
   ```html
   <h2>Your sign-in code</h2>
   <p>Enter this code in the app to sign in:</p>
   <h1>{{ .Token }}</h1>
   <p>This code expires shortly.</p>
   ```
   Click **Save**.
2. Dashboard → **Authentication** → **Email Templates** → **Confirm signup**.
   Same replacement:
   ```html
   <h2>Your sign-in code</h2>
   <p>Enter this code in the app to finish signing up:</p>
   <h1>{{ .Token }}</h1>
   <p>This code expires shortly.</p>
   ```
   Click **Save**.

After saving each one, paste the box contents back to me before testing —
cheap way to catch a save that didn't stick, which is what kept happening
with the link version.

## 4c. Connect a real email sender (required)

Supabase's built-in mailer caps out at just a couple emails per hour — fine
for a first test, not enough for 5 friends actually using this. We're using
Gmail SMTP: free, sends to any address, no domain needed (Resend, the other
common option, only emails yourself until you verify a domain you own).

1. Pick the Gmail account you want sign-in links to come from (an existing
   one, or a new one made just for this trip — up to you).
2. Turn on **2-Step Verification** if it isn't already: myaccount.google.com
   → **Security** → **2-Step Verification**.
3. Create an App Password: same **Security** page → **2-Step Verification**
   → scroll to **App passwords** → create one, name it "Supabase", copy the
   16-character password it gives you. (This is different from your normal
   Gmail password — don't use your real password here.)
4. Supabase dashboard → **Project Settings** → **Authentication** →
   **SMTP Settings** (sometimes just under **Authentication** → **Settings**)
   → turn on **Enable Custom SMTP** and fill in:
   ```
   Sender email:  <your gmail address>
   Sender name:   Japan Trip
   Host:          smtp.gmail.com
   Port:          587
   Username:      <your gmail address>
   Password:      <the 16-character app password>
   ```
5. Save.

Gmail allows roughly 500 sends/day on a personal account — plenty for 5
people signing in occasionally.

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
allowlisted email, click "Send sign-in code", check your inbox for the
6-digit code, type it into the app, click "Sign in". You should land back
on Trip Home, signed in, with a "Sign out" link at the top.

If you enter an email that's *not* on the allowlist, it'll sign you out
automatically and show an "invite-only" page instead of the app.

## What's still not wired up

The itinerary/ideas/checklist screens still show the static seed data from
Phase 3 — they're not reading from the database yet. That's Phase 5 (the
core loop). Costs and Availability are still placeholders too.
