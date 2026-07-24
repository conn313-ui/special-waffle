-- A shared "important news" board for the group - flight delays,
-- reservation confirmations, anything urgent everyone should see.

create table trip_updates (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  message text not null,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table trip_updates enable row level security;

create policy "members can view updates" on trip_updates
  for select using (is_trip_member(trip_id));
create policy "members can post updates" on trip_updates
  for insert with check (is_trip_member(trip_id));
create policy "authors can delete own updates" on trip_updates
  for delete using (created_by = auth.uid());

grant usage on schema public to authenticated;
grant select, insert, delete on trip_updates to authenticated;
