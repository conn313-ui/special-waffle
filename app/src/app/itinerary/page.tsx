import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import ItineraryView, { type ItineraryDay } from "./ItineraryView";

export default async function ItineraryPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();

  const { data: days } = await supabase
    .from("itinerary_days")
    .select("id, day_number, city")
    .eq("trip_id", trip.id)
    .order("day_number", { ascending: true });

  const dayIds = (days ?? []).map((d) => d.id);
  const { data: items } = dayIds.length
    ? await supabase
        .from("itinerary_items")
        .select("id, day_id, title, time, notes, photo_url, rating, lat, lng, google_place_id")
        .in("day_id", dayIds)
        .order("sort_order", { ascending: true })
    : { data: [] };

  const withItems: ItineraryDay[] = (days ?? []).map((d) => ({
    ...d,
    items: (items ?? []).filter((i) => i.day_id === d.id),
  }));

  return <ItineraryView days={withItems} />;
}
