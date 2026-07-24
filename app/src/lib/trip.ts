import { createClient } from "@/lib/supabase/server";

export async function getCurrentTrip() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: membership } = await supabase
    .from("trip_members")
    .select("trip_id, trips(id, name, destination, start_date, end_date)")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (!membership) return null;

  return membership.trips as unknown as {
    id: string;
    name: string;
    destination: string | null;
    start_date: string | null;
    end_date: string | null;
  };
}
