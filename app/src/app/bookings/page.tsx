import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import BookingsView from "./BookingsView";

export default async function BookingsPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();

  const [{ data: flights }, { data: accommodations }] = await Promise.all([
    supabase
      .from("flights")
      .select(
        "id, airline, flight_number, departure_airport, arrival_airport, departure_at, arrival_at, confirmation_code, notes"
      )
      .eq("trip_id", trip.id)
      .order("departure_at", { ascending: true }),
    supabase
      .from("accommodations")
      .select(
        "id, name, address, city, check_in, check_out, confirmation_code, cost, link, photo_url, notes, google_place_id"
      )
      .eq("trip_id", trip.id)
      .order("check_in", { ascending: true }),
  ]);

  return (
    <BookingsView
      tripId={trip.id}
      flights={flights ?? []}
      accommodations={accommodations ?? []}
    />
  );
}
