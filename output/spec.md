# Trip Planner — Spec v1

One place for the group to plan the Japan trip instead of five group chats.
Your existing itinerary/restaurants/hotels/phrases get loaded in as starting
content — everyone can edit from there.

## Screens

### 1. Trip Home
What it is: landing page after login. Shows trip name ("Japan 2026"), dates,
member avatars, and a nav to the other screens.
Who sees it: any invited member.

### 2. Itinerary
What it is: day-by-day plan (Day 1–14), pre-loaded from your notes — city,
date, list of stops per day (time optional, title, notes, location link).
Any member can add, edit, reorder, or delete stops. Days are grouped by city
(Tokyo, Kyoto, Nara, Osaka, Hakone, Tokyo).
Who sees it: any member, all can edit.

### 3. Ideas Board
What it is: a running list of things someone wants to do/eat that aren't
locked into the itinerary yet — pre-loaded with your restaurant list, tagged
by city and category (food/activity/hotel), with price range where you gave
one. Anyone can add a new idea (paste a link or just type it), anyone can
upvote, and a "Promote to itinerary" button moves it onto a specific day.
Who sees it: any member, all can edit/vote.

### 4. Costs
What it is: log an expense (who paid, amount, what for, split evenly or
custom), running "who owes who" summary, settle-up view at the end.
Who sees it: any member, all can add expenses. Editing someone else's entry
prompts a confirm.

### 5. Packing & Prep Checklist
What it is: shared checklist, pre-loaded from your "before you go" list
(book flights, download apps, e-SIM, immigration form, vacuum bags, cross
body bag) plus the booking timeline (6mo/3-4mo/1-2mo/1-2wk items) as
due-by groups. Items can be assigned to a person and checked off by anyone.
Who sees it: any member, all can edit.

### 6. Availability
What it is: each member marks which date ranges work for them; the app
shows the overlap. Useful now if dates aren't locked, otherwise skip/hide
once dates are final.
Who sees it: any member, everyone can only edit their own availability.

### 7. Trip Info (reference / cheat sheet)
What it is: static-ish reference tab — key phrases table, yen-to-USD
conversion (see "live data" below), hotel shortlist per city, the recommended
app list, e-SIM/visa notes. Editable but rarely changes.
Who sees it: any member, all can edit.

## "Useful info" (prices, weather, what's going on) — how it's handled

You asked for prices, weather, and local events. Splitting that up because
they're very different in cost/complexity:

- **Currency conversion (yen → USD):** live, free, no account needed
  (exchangerate.host or similar). Shown on Trip Info and next to any price
  you log in Costs.
- **Weather:** live, free, no account needed (Open-Meteo). A small forecast
  widget per city, most useful ~10 days out from that city's dates.
- **Prices for things to do:** not a live API (no reliable free one for
  Japan attraction pricing) — kept as fields you and friends fill in on
  Ideas/Itinerary items, same as your restaurant price ranges.
- **Events / "what's going on":** no good free, reliable API for local
  Japan events. Rather than faking this with a low-quality integration,
  v1 gives Ideas Board a "local tip" tag so anyone who finds something
  (a blog post, a festival dates page) can drop the link in. Can revisit
  as a v2 research task if you want to pay for a real events API later —
  that would need your go-ahead since it's a paid service.

## Access

Invite-only. You (owner) add friends' emails to an allowlist. They sign in
with that email (magic link, no password to manage) and land straight on
the trip. Nobody else can get in.

## What's NOT in v1

Map view, auto-parsing pasted links into idea cards, push notifications,
shared photo album. These are listed in CLAUDE.md as v2 — only after v1
actually works and you've used it.

## Open questions (need your answer before I lock the data model)

1. How many people total in the group (for the allowlist + cost splitting)?
2. Are the 14 dates fixed already, or still being nailed down? (Decides
   whether Availability screen is live in v1 or hidden for now.)
3. Trip name to show in the app — "Japan 2026" fine, or something else?
