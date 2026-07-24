-- Fixes a real gap: a newly-allowlisted friend who signs in for the first
-- time had no way to actually join the trip. trip_members had a SELECT
-- policy but no INSERT policy, and trips could only be read by existing
-- members - a chicken-and-egg problem for anyone joining for the first
-- time. Also adds an in-app way to invite people (add to the allowlist)
-- instead of requiring the Supabase table editor.

-- Any allowlisted user can see the (non-sensitive) trip row, not just
-- existing members - needed so a first-time joiner can find the trip_id
-- to join. Actual trip data (itinerary, costs, etc.) stays gated behind
-- is_trip_member on every other table.
create policy "allowlisted users can see the trip" on trips
  for select using (
    exists (select 1 from allowlist where email = (auth.jwt() ->> 'email'))
  );

-- A signed-in user can insert their OWN trip_members row, but only if
-- their email is on the allowlist.
create policy "allowlisted users can join a trip" on trip_members
  for insert with check (
    user_id = auth.uid()
    and exists (select 1 from allowlist where email = (auth.jwt() ->> 'email'))
  );

-- Any existing trip member can add a new email to the allowlist (invite a
-- friend) - gated on already being a member, not open to anyone with an
-- account.
create policy "trip members can invite others" on allowlist
  for insert with check (
    exists (select 1 from trip_members where user_id = auth.uid())
  );

grant insert on trip_members to authenticated;
grant insert on allowlist to authenticated;
