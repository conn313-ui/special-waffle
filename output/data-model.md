# Trip Planner — Data Model v1

Plain English first, SQL after. Built for Supabase (Postgres + built-in auth).

## In plain English

- **allowlist** — the list of emails allowed to sign in at all. You manage this.
- **trips** — one row per trip (we only need one row for now: the Japan trip).
- **trip_members** — links a signed-in person to a trip.
- **itinerary_days** — one row per day of the trip (day number, date, city).
- **itinerary_items** — one row per stop within a day (time, title, notes, link).
- **ideas** — things someone wants to do/eat that aren't locked into a day yet.
  Can be "promoted" into an itinerary_item.
- **idea_votes** — who upvoted which idea (one vote per person per idea).
- **expenses** — one row per thing someone paid for.
- **expense_splits** — how an expense is divided among members (who owes what).
- **checklist_items** — packing/prep to-dos, optionally with a "do by" date and
  an assignee.
- **availability** — date ranges each member marks as workable.

Reference content (phrases, currency cheat sheet, hotel shortlist, app list)
lives as plain text/markdown inside the app, not the database — it barely
changes and doesn't need to be "collaborative data."

## SQL (Postgres / Supabase)

```sql
-- Who's allowed in at all
create table allowlist (
  email text primary key,
  added_by uuid references auth.users(id),
  created_at timestamptz default now()
);

create table trips (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  destination text default 'Japan',
  start_date date,
  end_date date,
  created_at timestamptz default now()
);

create table trip_members (
  trip_id uuid references trips(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  display_name text,
  joined_at timestamptz default now(),
  primary key (trip_id, user_id)
);

create table itinerary_days (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  day_number int not null,
  date date,
  city text,
  unique (trip_id, day_number)
);

create table itinerary_items (
  id uuid primary key default gen_random_uuid(),
  day_id uuid references itinerary_days(id) on delete cascade,
  sort_order int not null default 0,
  time text,               -- free text like "9:00 AM" or blank
  title text not null,
  notes text,
  link text,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

create table ideas (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  title text not null,
  category text check (category in ('food','activity','hotel','other')),
  city text,
  price_range text,        -- free text like "¥1,000-1,500 ($6-10)"
  link text,
  notes text,
  promoted_item_id uuid references itinerary_items(id),
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

create table idea_votes (
  idea_id uuid references ideas(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  primary key (idea_id, user_id)
);

create table expenses (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  paid_by uuid references auth.users(id),
  description text not null,
  amount numeric(10,2) not null,
  currency text default 'USD',
  created_at timestamptz default now()
);

create table expense_splits (
  expense_id uuid references expenses(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  share_amount numeric(10,2) not null,
  primary key (expense_id, user_id)
);

create table checklist_items (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  title text not null,
  category text,            -- 'before-you-go' | 'packing' | 'booking'
  due_by text,               -- '6mo' | '3-4mo' | '1-2mo' | '1-2wk' | null
  assigned_to uuid references auth.users(id),
  done boolean default false,
  created_at timestamptz default now()
);

create table availability (
  trip_id uuid references trips(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  date date not null,
  status text check (status in ('works','maybe','no')) default 'works',
  primary key (trip_id, user_id, date)
);
```

## Access control (Row Level Security)

- Every table scoped to `trip_id` (directly or via join) — a user can only
  read/write rows for trips they're a member of.
  - `auth.users` are only created for allowlisted emails, checked at sign-in.
- `expense_splits` and `availability`: a user can only write their own rows;
  can read all rows in trips they belong to.
- `allowlist`: only the owner (you) can write; nobody else can read the full
  list (avoids leaking who's invited).

## Seed data plan

On first setup, seed one trip ("Japan Trip", 5 members placeholder), 14
`itinerary_days` rows matching your plan, and populate `itinerary_items` +
`ideas` from `resources/raw-trip-notes.md`. No real friend data goes in
until you invite them for real — seed members use `test-user-1` style names
per CLAUDE.md.
