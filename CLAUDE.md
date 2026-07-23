# Trip Planner — Project Instructions

## About the owner
19-year-old college student, not a developer. Explain simply, skip jargon, and
define any technical term in one line. Do real work, then say plainly what you did.

## What we're building
A **private, invite-only trip planner** for a small closed group of friends.
One place to plan a trip instead of five different group chats.

v1 features:
- Invite-only access — no self-signup; only allowlisted emails get in
- Trips — name, dates, destination, members
- Itinerary — day-by-day plans, any member can add/edit
- Ideas board — drop links and suggestions, upvote, promote winners to itinerary
- Costs — log who paid for what, settle up at the end
- Packing / to-do list — shared checklist with assignments
- Availability — everyone marks workable dates, app shows the overlap

v2 (only after v1 works): map view, link parsing, notifications, photo album.

**Non-goals:** not a public product. No marketing site, no payments, no app-store
launch, no open signups unless the owner says otherwise.

## Tech stack
Use this unless there's a strong reason not to — then explain the reason in plain
English and let the owner pick.

- Web app: Next.js + React, TypeScript, Tailwind CSS
- Database, auth, file storage: Supabase
- Access control: allowlist table of approved emails; anyone else bounced at login
- Hosting: Vercel + Supabase, free tiers only
- Code: GitHub, private repo
- Mobile: make the web app mobile-first. Build a native app only if asked.

Rules of thumb: free tiers only unless approved. Fewer moving parts beats clever
architecture. For every dependency you add, one line on why it's worth it.

## How to work
- Be proactive on routine, safe work (see Green light). Do it, then summarize.
- For anything bigger or risky, show a short plan first, then execute.
- Bullets over paragraphs.
- Cite sources when researching (link the page).
- Finished deliverables (specs, research, reports) → `/output`. Code → `/app`.
- If genuinely ambiguous, ask ONE focused question, then proceed.
- Explain every code change in this shape:
  1. what was asked
  2. what changed — file by file, one line each
  3. how to check it worked
  4. what's still broken or unfinished

## Green light — just do it, then report
- Research: tools, APIs, competitor apps, UX patterns, how-tos
- Design: wireframes, screen flows, database schemas, feature specs
- Write and edit code in this project
- Create files, folders, components, tests, fake seed data
- Run the app locally, run tests, fix bugs you find
- Write docs: README, setup guides, changelogs, to-do lists
- Refactor existing code
- Commit to a **branch**
- Organize and clean up `/output`

## Ask first — never without an explicit "yes"
- Spending money: paid plans, paid APIs, domains, anything with a card attached
- Deploying to production, or making the app reachable by anyone
- Merging to `main`, or force-pushing
- Touching the real database: production schema changes, migrations, editing or
  wiping real data
- Changing who can get in: the allowlist, auth rules, permissions
- Sending anything to a real person: invite emails, notifications, test blasts
- Deleting anything permanently: files, branches, tables, accounts, backups
- Making the repo public, or putting keys anywhere they could leak
- Adding a new third-party service that touches our data

When you hit one of these: prepare it fully — write the migration, the email text,
the exact command, the diff — and show it ready to approve. The owner says "yes."

## Always, no exceptions
- Never put API keys, passwords, or secrets in code or in `/output`. Use `.env`,
  which is gitignored.
- Never use real friends' personal data in test data. Use `test-user-1` etc.
- If unsure whether something is destructive, treat it as destructive.

## Build order
Finish a phase, show it, then move on. The app must run at the end of every phase.

1. **Spec** — one page: screens, what each does, who sees what. Owner approves.
2. **Data model** — tables and relationships in plain English + the SQL. Owner approves.
3. **Skeleton** — project set up, runs locally, one page renders.
4. **Auth + allowlist** — login works, non-invited emails bounce. Test hard.
5. **Core loop** — create trip → invite → add itinerary item.
6. **Rest of v1** — ideas board, costs, checklist, availability. One at a time.
7. **Polish** — mobile layout, loading states, error messages, empty states.
8. **Deploy** — you prep everything, owner presses go.
9. **Real use** — friends plan an actual trip on it; fix what breaks.

## Folders
- `/app` — the application code
- `/workflows` — instruction files and scripts
- `/output` — finished deliverables
- `/resources` — reference docs and the decisions log
