import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import ChecklistView from "./ChecklistView";

export default async function PackingPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();
  const { data: items } = await supabase
    .from("checklist_items")
    .select("id, title, due_by, notes, done")
    .eq("trip_id", trip.id)
    .order("created_at", { ascending: true });

  return <ChecklistView items={items ?? []} />;
}
