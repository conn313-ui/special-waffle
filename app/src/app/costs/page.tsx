import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import CostsView from "./CostsView";

export default async function CostsPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: expenses }, { data: members }] = await Promise.all([
    supabase
      .from("expenses")
      .select("id, description, amount, paid_by")
      .eq("trip_id", trip.id)
      .order("created_at", { ascending: false }),
    supabase.from("trip_members").select("user_id, display_name").eq("trip_id", trip.id),
  ]);

  const expenseIds = (expenses ?? []).map((e) => e.id);
  const { data: splits } = expenseIds.length
    ? await supabase
        .from("expense_splits")
        .select("expense_id, user_id, share_amount")
        .in("expense_id", expenseIds)
    : { data: [] };

  return (
    <CostsView
      tripId={trip.id}
      expenses={expenses ?? []}
      splits={splits ?? []}
      members={members ?? []}
      currentUserId={user?.id ?? ""}
    />
  );
}
