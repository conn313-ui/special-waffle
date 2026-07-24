# Decisions Log

- **Date:** setup
- **Decision:** Next.js + Supabase + Vercel, invite-only allowlist
- **Why:** free tiers, least setup for a non-developer, auth included
- **What we gave up:** native mobile app feel
- **Reversible?** yes, early on

- **Date:** 2026-07-23
- **Decision:** v1 spec + data model locked (7 screens: Trip Home, Itinerary,
  Ideas Board, Costs, Packing/Prep, Availability, Trip Info). Owner's original
  itinerary/restaurants/hotels/phrases become seed content, editable by all
  members. Weather + yen/USD use free no-key APIs (Open-Meteo, exchangerate.host);
  "local events" skipped as a live feature — no reliable free API, handled as
  a manual link/tag on Ideas Board instead.
- **Why:** matches what the owner asked for (shared notes + useful reference
  info) without adding paid dependencies.
- **What we gave up:** no live events feed, no live attraction pricing.
- **Reversible?** yes — can add a paid events API later with owner approval.

- **Date:** 2026-07-23
- **Decision:** Group size 5, dates still flexible so Availability screen
  stays in v1 (not hidden).
- **Why:** owner confirmed via Q&A.
- **What we gave up:** n/a
- **Reversible?** yes, easy to change later.

- **Date:** 2026-07-23
- **Decision:** Skeleton built on `feature/skeleton` branch — Next.js (App
  Router, TypeScript, Tailwind) with 7 screens and mobile-first bottom nav.
  All content seeded from the owner's raw notes as static data files, no
  database yet.
- **Why:** matches Phase 3 of the build order (runs locally, all pages
  render) before wiring auth or a real database.
- **What we gave up:** nothing persists between sessions yet — Ideas votes
  and Packing checkboxes are local browser state until Phase 4-5.
- **Reversible?** yes, this is throwaway UI scaffolding, easy to restructure.

- **Date:** 2026-07-23
- **Decision:** Phase 4 built — Supabase auth, allowlist gate, route
  protection. Next.js 16 renamed `middleware.ts` to `proxy.ts` (different
  export name too) — confirmed via the installed docs before writing it,
  since this is newer than trained knowledge.
- **Why:** Supabase doesn't have a simple free-tier way to block sign-in
  attempts before they happen (that needs Auth Hooks, which are more setup
  than a 5-person friend app warrants). Checking the allowlist right after
  sign-in and immediately signing the person back out if they're not on it
  gets the same real-world result — uninvited people never see any trip
  data — with much less complexity.
- **What we gave up:** a determined stranger could technically trigger a
  sign-in attempt for their own address before being bounced (they still
  get zero access to data, RLS blocks it at the database level regardless).
  Acceptable for a private friend-group app, not for anything higher-stakes.
- **Reversible?** yes — can move to a proper Auth Hook later if needed.
- **Owner action required:** owner must create the free Supabase project
  themselves and provide the project URL + anon key (I can't sign up for
  them). Steps are in `output/phase-4-setup.md`.

- **Date:** 2026-07-24
- **Decision:** Switched sign-in from a clickable magic link to a 6-digit
  code the user types into the app (`verifyOtp` with `type: "email"`
  instead of a link to a `/auth/confirm` route). Removed the
  `/auth/confirm` route entirely.
- **Why:** the link-based flow broke in practice for reasons that don't
  show up in local dev testing: Supabase silently swaps between "Magic
  Link" and "Confirm signup" templates depending on whether the email has
  signed in before (easy to only fix one and not notice), template edits
  in the dashboard didn't reliably save on the first try, and PKCE code
  exchange depends on cookie state that a real email link — opened from a
  mail app, not the tab that requested it — usually doesn't have. Also hit
  Supabase's default rate limits (2/hour with no SMTP, 30/hour default
  after adding one) purely from testing volume, and a missing `GRANT` on
  the `allowlist` table that silently surfaced as "not invited" (RLS
  denial and "no matching row" look identical unless you check the query
  error, which the first version of this code didn't do). A typed code
  sidesteps the link/redirect/template/browser-matching problems
  entirely — there's nothing to click, so nothing about which browser or
  app opens it matters.
- **What we gave up:** one extra manual step for the user (copy a code
  instead of one click) in exchange for a mechanism with far fewer ways to
  silently break.
- **Reversible?** yes, but no reason to reverse it — strictly more robust.
- **Debugging note for future issues:** if sign-in ever silently fails
  again, check the browser console first — `src/app/login/page.tsx` logs
  the actual Supabase/Postgres error there instead of just showing a
  generic message.
