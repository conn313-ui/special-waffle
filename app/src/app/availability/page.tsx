import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import AvailabilityView from "./AvailabilityView";

export default async function AvailabilityPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: members }, { data: rows }] = await Promise.all([
    supabase.from("trip_members").select("user_id, display_name").eq("trip_id", trip.id),
    supabase.from("availability").select("user_id, date, status").eq("trip_id", trip.id),
  ]);

  return (
    <AvailabilityView
      tripId={trip.id}
      members={members ?? []}
      rows={rows ?? []}
      currentUserId={user?.id ?? ""}
    />
  );
}
