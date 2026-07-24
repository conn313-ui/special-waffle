-- Adds Google Places fields so itinerary stops and ideas can show a photo,
-- rating, and map pin instead of just a text description.

alter table itinerary_items
  add column lat double precision,
  add column lng double precision,
  add column google_place_id text,
  add column photo_url text,
  add column rating numeric(2,1),
  add column category text;

alter table ideas
  add column lat double precision,
  add column lng double precision,
  add column google_place_id text,
  add column photo_url text,
  add column rating numeric(2,1);

alter table checklist_items
  add column notes text;
