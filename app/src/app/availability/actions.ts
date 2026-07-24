"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function setAvailability(
  tripId: string,
  date: string,
  status: "works" | "maybe" | "no"
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase
    .from("availability")
    .upsert(
      { trip_id: tripId, user_id: user.id, date, status },
      { onConflict: "trip_id,user_id,date" }
    );

  if (error) throw error;
  revalidatePath("/availability");
}

export async function removeAvailability(tripId: string, date: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase
    .from("availability")
    .delete()
    .eq("trip_id", tripId)
    .eq("user_id", user.id)
    .eq("date", date);

  if (error) throw error;
  revalidatePath("/availability");
}
