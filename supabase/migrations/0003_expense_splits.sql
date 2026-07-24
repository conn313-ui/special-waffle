-- The original expense_splits policy only let a member write their OWN
-- share row. That breaks logging a shared expense: whoever pays needs to
-- create the split rows for everyone else too. Replace the single "for
-- all" policy with separate insert/update/delete policies: any trip
-- member can create split rows for an expense in their trip, but only the
-- row's own user can change or delete it afterwards.

drop policy if exists "members can write own split" on expense_splits;

create policy "members can create splits for their trip's expenses" on expense_splits
  for insert with check (
    is_trip_member((select trip_id from expenses where id = expense_id))
  );

create policy "members can update own split" on expense_splits
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "members can delete own split" on expense_splits
  for delete using (user_id = auth.uid());
