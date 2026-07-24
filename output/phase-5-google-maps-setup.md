# Google Maps + Places setup (for the map view / place search)

This same key also powers the address search on the new Bookings →
Accommodations form (run `supabase/migrations/0004_bookings.sql` first).

I can't create this account or attach billing for you — needs your own Google
account and card. ~15 minutes. Set the spending cap in step 4 so there's no
surprise bill.

## 1. Create a Google Cloud project

1. Go to console.cloud.google.com, sign in with any Google account.
2. Top left → **Select a project** → **New Project**. Name it "japan-trip"
   or similar. Create it.

## 2. Attach billing

1. Left menu → **Billing** → link a billing account (needs a card).
2. Google gives new accounts $200-300 of free credit for 90 days, and the
   Maps Platform itself has its own separate free monthly credit
   ($200/month, effectively covers a huge number of map loads for 5 people
   using this casually). You're very unlikely to be charged anything for
   this app's actual usage.

## 3. Enable the APIs

1. Left menu → **APIs & Services** → **Library**.
2. Search for and **Enable** each of these:
   - **Maps JavaScript API**
   - **Places API (New)**

## 4. Set a budget alert (do this — it's the safety net)

1. Left menu → **Billing** → **Budgets & alerts** → **Create budget**.
2. Set a small monthly amount, e.g. $5, with alerts at 50%/90%/100%. This
   emails you if anything unexpected happens — it won't cut off service
   automatically, but you'll know immediately instead of finding out at
   the end of the month.

## 5. Create and restrict the API key

1. Left menu → **APIs & Services** → **Credentials** → **Create
   Credentials** → **API key**. Copy it.
2. Click into the key → **Application restrictions** → **HTTP referrers** →
   add:
   ```
   http://localhost:3000/*
   ```
   (add your real domain here too once we deploy). This stops anyone else
   from using your key even if they see it in the browser.
3. **API restrictions** → restrict to just the 2 APIs you enabled above.
4. Save.

## 6. Give it to the app

In `trip-planner/app/.env.local`, add:
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=<your key>
```

This one is safe to expose to the browser the same way the Supabase anon
key is — it's restricted to your domain and to these 2 APIs, so it can't
be abused for anything else even if someone finds it in your page source.
