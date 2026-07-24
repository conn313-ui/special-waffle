-- Trip Planner — initial schema + row level security
-- Run this once in the Supabase SQL editor (Project > SQL Editor > New query).
-- Matches /output/data-model.md.

-- ------------------------------------------------------------
-- Tables
-- ------------------------------------------------------------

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
  time text,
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
  price_range text,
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
  category text,
  due_by text,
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

-- ------------------------------------------------------------
-- Helper: is the signed-in user a member of this trip?
-- security definer so it can read trip_members even though trip_members
-- itself has RLS enabled (avoids policy recursion).
-- ------------------------------------------------------------

create or replace function public.is_trip_member(p_trip_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from trip_members
    where trip_id = p_trip_id and user_id = auth.uid()
  );
$$;

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------

alter table allowlist enable row level security;
alter table trips enable row level security;
alter table trip_members enable row level security;
alter table itinerary_days enable row level security;
alter table itinerary_items enable row level security;
alter table ideas enable row level security;
alter table idea_votes enable row level security;
alter table expenses enable row level security;
alter table expense_splits enable row level security;
alter table checklist_items enable row level security;
alter table availability enable row level security;

-- allowlist: a signed-in user can check their OWN email only (used at
-- login to decide whether to bounce them). No insert/update/delete policy
-- for regular users — only editable via the Supabase dashboard or a
-- service-role script, i.e. by the owner.
create policy "self check allowlist" on allowlist
  for select using (email = (auth.jwt() ->> 'email'));

-- trips: members can view and update the trips they belong to.
create policy "members can view their trips" on trips
  for select using (is_trip_member(id));
create policy "members can update their trips" on trips
  for update using (is_trip_member(id));

-- trip_members: members can see who else is on their trip.
-- No client-side insert policy in v1 — membership rows are added by the
-- owner (SQL) until the invite flow is built in Phase 5.
create policy "members can view trip roster" on trip_members
  for select using (is_trip_member(trip_id));

-- itinerary_days / itinerary_items: any member can view and edit.
create policy "members can view days" on itinerary_days
  for select using (is_trip_member(trip_id));
create policy "members can edit days" on itinerary_days
  for all using (is_trip_member(trip_id)) with check (is_trip_member(trip_id));

create policy "members can view items" on itinerary_items
  for select using (
    is_trip_member((select trip_id from itinerary_days where id = day_id))
  );
create policy "members can edit items" on itinerary_items
  for all using (
    is_trip_member((select trip_id from itinerary_days where id = day_id))
  ) with check (
    is_trip_member((select trip_id from itinerary_days where id = day_id))
  );

-- ideas: any member can view, add, and edit.
create policy "members can view ideas" on ideas
  for select using (is_trip_member(trip_id));
create policy "members can edit ideas" on ideas
  for all using (is_trip_member(trip_id)) with check (is_trip_member(trip_id));

-- idea_votes: any member can see votes; a member can only cast/remove
-- their own vote.
create policy "members can view votes" on idea_votes
  for select using (
    is_trip_member((select trip_id from ideas where id = idea_id))
  );
create policy "members can cast own vote" on idea_votes
  for insert with check (
    user_id = auth.uid()
    and is_trip_member((select trip_id from ideas where id = idea_id))
  );
create policy "members can remove own vote" on idea_votes
  for delete using (user_id = auth.uid());

-- expenses: any member can view and add; editing/deleting is limited to
-- whoever logged it (confirm-before-edit is handled in the UI too).
create policy "members can view expenses" on expenses
  for select using (is_trip_member(trip_id));
create policy "members can add expenses" on expenses
  for insert with check (is_trip_member(trip_id));
create policy "payer can edit their expense" on expenses
  for update using (paid_by = auth.uid());
create policy "payer can delete their expense" on expenses
  for delete using (paid_by = auth.uid());

-- expense_splits: any member can view; a member can only write their own
-- share row (the payer's server-side insert covers everyone else's share
-- via a Phase 5 server action, not direct client writes).
create policy "members can view splits" on expense_splits
  for select using (
    is_trip_member((select trip_id from expenses where id = expense_id))
  );
create policy "members can write own split" on expense_splits
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- checklist_items: any member can view and edit.
create policy "members can view checklist" on checklist_items
  for select using (is_trip_member(trip_id));
create policy "members can edit checklist" on checklist_items
  for all using (is_trip_member(trip_id)) with check (is_trip_member(trip_id));

-- availability: any member can view everyone's; a member can only write
-- their own rows.
create policy "members can view availability" on availability
  for select using (is_trip_member(trip_id));
create policy "members can write own availability" on availability
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ------------------------------------------------------------
-- Table-level grants
--
-- RLS policies above decide WHICH ROWS a role can touch, but Postgres
-- checks table-level privileges first — without these grants, every
-- query from a signed-in user gets "permission denied for table X"
-- regardless of what the RLS policies say. New Supabase projects usually
-- set this up via default privileges automatically, but don't assume it —
-- grant explicitly so this migration works the same on any project.
-- ------------------------------------------------------------

grant usage on schema public to authenticated;
grant select, insert, update, delete on
  allowlist, trips, trip_members, itinerary_days, itinerary_items,
  ideas, idea_votes, expenses, expense_splits, checklist_items, availability
to authenticated;
