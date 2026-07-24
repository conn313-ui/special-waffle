"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function postUpdate(tripId: string, message: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase.from("trip_updates").insert({
    trip_id: tripId,
    message,
    created_by: user.id,
  });

  if (error) throw error;
  revalidatePath("/");
}

export async function deleteUpdate(updateId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("trip_updates").delete().eq("id", updateId);
  if (error) throw error;
  revalidatePath("/");
}
