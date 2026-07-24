-- Flights and accommodations — manually-logged booking info (no paid
-- flight-tracking API involved, just a shared place to record what
-- everyone booked).

create table flights (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  airline text,
  flight_number text,
  departure_airport text,
  arrival_airport text,
  departure_at timestamptz,
  arrival_at timestamptz,
  confirmation_code text,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

create table accommodations (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid references trips(id) on delete cascade,
  name text not null,
  address text,
  city text,
  check_in date,
  check_out date,
  confirmation_code text,
  cost numeric(10,2),
  link text,
  lat double precision,
  lng double precision,
  google_place_id text,
  photo_url text,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table flights enable row level security;
alter table accommodations enable row level security;

create policy "members can view flights" on flights
  for select using (is_trip_member(trip_id));
create policy "members can edit flights" on flights
  for all using (is_trip_member(trip_id)) with check (is_trip_member(trip_id));

create policy "members can view accommodations" on accommodations
  for select using (is_trip_member(trip_id));
create policy "members can edit accommodations" on accommodations
  for all using (is_trip_member(trip_id)) with check (is_trip_member(trip_id));

grant usage on schema public to authenticated;
grant select, insert, update, delete on flights, accommodations to authenticated;
