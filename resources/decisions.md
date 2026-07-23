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
