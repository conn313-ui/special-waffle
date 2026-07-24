-- Seeds the real trip with the owner's original itinerary/ideas/checklist
-- content (previously hardcoded in the app as placeholder data). Run once,
-- in the Supabase SQL editor, AFTER migrations 0001 and 0002, and after the
-- owner's email is in the allowlist table and they've signed in at least
-- once (so their auth.users row exists).
--
-- Safe to re-run only if you first delete the "Japan Trip" row (cascades
-- to everything else via foreign keys) - it does not upsert.

do $$
declare
  v_trip_id uuid;
  v_owner_id uuid;
  v_day_id uuid;
begin
  select id into v_owner_id from auth.users where email = 'conn313@gmail.com';

  if v_owner_id is null then
    raise exception 'No auth.users row for that email yet — sign in once first, then re-run this seed.';
  end if;

  insert into trips (name, destination)
    values ('Japan Trip', 'Japan')
    returning id into v_trip_id;

  insert into trip_members (trip_id, user_id, display_name)
    values (v_trip_id, v_owner_id, 'You');

  -- Day 1
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 1, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Land in Tokyo', null),
    (v_day_id, 1, 'Check into Airbnb', null),
    (v_day_id, 2, 'Explore the neighborhood', null),
    (v_day_id, 3, 'Dinner + conbini run', null);

  -- Day 2
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 2, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Shibuya Crossing', null),
    (v_day_id, 1, 'Hachiko Statue', null),
    (v_day_id, 2, 'Meiji Shrine', null),
    (v_day_id, 3, 'Harajuku', null),
    (v_day_id, 4, 'Shibuya Sky at sunset', 'Sunset slots sell out first — book ahead');

  -- Day 3
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 3, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Akihabara', null),
    (v_day_id, 1, 'Pokemon Center', null),
    (v_day_id, 2, 'Arcades', null),
    (v_day_id, 3, 'teamLab Planets', 'Sells out — book 3-4 months ahead'),
    (v_day_id, 4, 'Late-night karaoke', null);

  -- Day 4
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 4, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Tokyo DisneySea (full day)', null);

  -- Day 5
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 5, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Tsukiji Outer Market', 'Sushi, wagyu skewers, tuna bowls, matcha desserts'),
    (v_day_id, 1, 'Ginza', null),
    (v_day_id, 2, 'Tokyo Tower', null),
    (v_day_id, 3, 'Golden Gai nightlife', null);

  -- Day 6
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 6, 'Kyoto') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Shinkansen to Kyoto', '~2h15m from Tokyo'),
    (v_day_id, 1, 'Check into hotel', null),
    (v_day_id, 2, 'Fushimi Inari Shrine', null),
    (v_day_id, 3, 'Gion', null);

  -- Day 7
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 7, 'Kyoto') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Bamboo Forest', null),
    (v_day_id, 1, 'Monkey Park', null),
    (v_day_id, 2, 'Kinkaku-ji', null),
    (v_day_id, 3, 'Tea ceremony', 'Book 3-4 months ahead');

  -- Day 8
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 8, 'Kyoto') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Nishiki Market', 'Wagyu skewers, seafood, mochi, matcha ice cream'),
    (v_day_id, 1, 'Philosopher''s Path', null),
    (v_day_id, 2, 'Pontocho Alley', null);

  -- Day 9
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 9, 'Nara') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Deer Park', null),
    (v_day_id, 1, 'Todai-ji Temple', null),
    (v_day_id, 2, 'Mochi shops', null),
    (v_day_id, 3, 'Return to Kyoto', null);

  -- Day 10
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 10, 'Osaka') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Osaka Castle', null),
    (v_day_id, 1, 'Kuromon Market', null),
    (v_day_id, 2, 'Dotonbori', null);

  -- Day 11
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 11, 'Osaka') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Universal Studios Japan', 'Book Express Passes 3-4 months ahead'),
    (v_day_id, 1, 'Super Nintendo World', null);

  -- Day 12
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 12, 'Hakone') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Travel to Hakone', null),
    (v_day_id, 1, 'Lake Ashi cruise', null),
    (v_day_id, 2, 'Ropeway', null),
    (v_day_id, 3, 'Ryokan stay', null),
    (v_day_id, 4, 'Private onsen', null),
    (v_day_id, 5, 'Kaiseki dinner', null);

  -- Day 13
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 13, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Shibuya', null),
    (v_day_id, 1, 'Don Quijote', null),
    (v_day_id, 2, 'Uniqlo', null),
    (v_day_id, 3, 'Pokemon Center', null),
    (v_day_id, 4, 'Last-minute souvenirs', null);

  -- Day 14
  insert into itinerary_days (trip_id, day_number, city) values (v_trip_id, 14, 'Tokyo') returning id into v_day_id;
  insert into itinerary_items (day_id, sort_order, title, notes) values
    (v_day_id, 0, 'Breakfast', null),
    (v_day_id, 1, 'Check out', null),
    (v_day_id, 2, 'Train to Narita (NRT) or Haneda (HND)', null),
    (v_day_id, 3, 'Fly home', null);

  -- Ideas board
  insert into ideas (trip_id, title, category, city, price_range, notes) values
    (v_trip_id, 'Ichiran Ramen', 'food', 'Tokyo', '¥1,000-1,500 ($6-10)', 'Famous solo ramen booths'),
    (v_trip_id, 'Uobei Shibuya', 'food', 'Tokyo', '¥2,000-3,000 ($12-18)', 'High-quality conveyor belt sushi, great value'),
    (v_trip_id, 'Gyukatsu Motomura', 'food', 'Tokyo', null, 'Breaded rare beef cutlet, personal grill'),
    (v_trip_id, 'Tsukiji Outer Market', 'food', 'Tokyo', null, 'Fresh sushi, wagyu skewers, tuna bowls, matcha desserts'),
    (v_trip_id, 'Kichi Kichi Omurice', 'food', 'Kyoto', null, 'Famous fluffy omelet — reservations sell out fast'),
    (v_trip_id, 'Men-ya Inoichi', 'food', 'Kyoto', 'under ¥1,500', 'Michelin-recognized ramen'),
    (v_trip_id, 'Nishiki Market', 'food', 'Kyoto', null, 'Wagyu skewers, seafood, mochi, matcha ice cream, sweets'),
    (v_trip_id, 'Mizuno', 'food', 'Osaka', null, 'Famous okonomiyaki — Michelin Guide recommended'),
    (v_trip_id, 'Kushikatsu Daruma', 'food', 'Osaka', null, 'Deep-fried skewers, Osaka specialty'),
    (v_trip_id, 'Takoyaki Wanaka', 'food', 'Osaka', null, 'Best takoyaki in Dotonbori'),
    (v_trip_id, 'Rikuro Ojisan', 'food', 'Osaka', null, 'Famous fluffy Japanese cheesecake');

  -- Packing / prep checklist
  insert into checklist_items (trip_id, title, due_by, notes) values
    (v_trip_id, 'Book flights', '6+ months before', 'Zipair is cheaper even with checked bags extra'),
    (v_trip_id, 'Book Tokyo Airbnb', '6+ months before', '5-person places book up fast'),
    (v_trip_id, 'Book Kyoto hotel', '6+ months before', null),
    (v_trip_id, 'Book Osaka hotel', '6+ months before', null),
    (v_trip_id, 'Book Hakone ryokan', '6+ months before', null),

    (v_trip_id, 'Ghibli Museum', '3-4 months before', 'Sells out almost immediately'),
    (v_trip_id, 'teamLab Planets Tokyo', '3-4 months before', null),
    (v_trip_id, 'teamLab Borderless', '3-4 months before', null),
    (v_trip_id, 'Universal Studios Express Passes', '3-4 months before', null),
    (v_trip_id, 'Mt. Fuji tour', '3-4 months before', null),
    (v_trip_id, 'High-end sushi reservation', '3-4 months before', null),
    (v_trip_id, 'Kobe beef restaurant', '3-4 months before', null),
    (v_trip_id, 'Tea ceremony', '3-4 months before', null),

    (v_trip_id, 'Shinkansen seats', '1-2 months before', 'Only urgent if traveling during a holiday'),
    (v_trip_id, 'Kimono rental', '1-2 months before', null),
    (v_trip_id, 'Popular restaurant reservations', '1-2 months before', null),
    (v_trip_id, 'Day tours (Nara, Hiroshima, Miyajima)', '1-2 months before', null),

    (v_trip_id, 'Tokyo Skytree (optional)', '1-2 weeks before', null),
    (v_trip_id, 'Shibuya Sky', '1-2 weeks before', 'Sunset slots sell out first'),
    (v_trip_id, 'Tokyo Tower', '1-2 weeks before', null),
    (v_trip_id, 'Osaka Aquarium', '1-2 weeks before', null),
    (v_trip_id, 'Last-minute restaurants', '1-2 weeks before', null),

    (v_trip_id, 'Fill out immigration form (Visit Japan Web)', 'Before you go', null),
    (v_trip_id, 'Get international data / e-SIM', 'Before you go', null),
    (v_trip_id, 'Download apps', 'Before you go', 'Suica, Google Translate, Kuli Kuli, Stamp Quest, Smart EX, mymizu, Tabelog, Klook, Japan Travel, Airalo'),

    (v_trip_id, 'Vacuum sealed bags for big carry-on backpack', 'Packing', null),
    (v_trip_id, 'Buy a cross body bag', 'Packing', null);

  raise notice 'Seeded trip % for user %', v_trip_id, v_owner_id;
end $$;
