# Phase 8 — Deploying for real: your steps

Per the project rules, I prep everything here but don't push this live myself —
deploying makes the app reachable by other people, so you press go. None of this
has been done yet (no GitHub repo exists for this project, nothing has been pushed
anywhere).

## 1. Push the code to GitHub

1. Go to github.com, create a **new private repository** (e.g. "japan-trip-planner").
2. From `trip-planner/`, connect and push:
   ```
   git remote add origin <the URL GitHub gives you>
   git push -u origin main
   git push -u origin feature/skeleton
   ```
   (Ask me to run these once you've created the repo and have the URL — I won't
   create the GitHub repo itself, that needs your account.)
3. On GitHub, merge `feature/skeleton` into `main` when you're ready — everything
   up to now has intentionally stayed off `main` per the project rules. Say the
   word and I'll open that merge for you to review before it lands.

## 2. Create a Vercel project

1. Go to vercel.com, sign up/log in (free plan is enough), "Add New Project."
2. Import the GitHub repo from step 1.
3. **Root Directory**: set this to `trip-planner/app` (the actual Next.js app
   lives in a subfolder, not the repo root).
4. Framework preset should auto-detect as Next.js.

## 3. Set environment variables in Vercel

Same three you already have locally in `trip-planner/app/.env.local` — copy them
into Vercel's Project Settings → Environment Variables:
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY   (once you've set this one up)
```

## 4. Update Supabase for the real domain

Once Vercel gives you a URL (e.g. `japan-trip.vercel.app`):

1. Supabase dashboard → **Authentication** → **URL Configuration**:
   - Change **Site URL** from `http://localhost:3000` to your real Vercel URL.
   - Add the real URL under **Redirect URLs** too.
2. This matters for the sign-in code flow to keep working once it's not on
   localhost anymore.

## 5. Update the Google Maps key's allowed domains

If you've set up Google Maps: Google Cloud Console → your API key → **HTTP
referrers** → add your real Vercel URL (e.g. `https://japan-trip.vercel.app/*`)
alongside the existing `http://localhost:3000/*` entry. Without this, the map
won't load on the live site even though it works locally.

## 6. Deploy

Click deploy in Vercel. First deploy takes a couple minutes. After that, every
push to `main` auto-deploys.

## What to test right after it's live

- Sign in with your own email on the real URL (not localhost)
- Add an idea, check a packing item, post a Trip Update — confirm they save
- If Maps is set up: confirm the map and place search work on the real domain
- Invite one friend for real (Trip Home → Invite a friend) and have them try
  signing in, to confirm the whole loop works end-to-end for someone who isn't you
