"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleChecklistItem(itemId: string, done: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("checklist_items")
    .update({ done })
    .eq("id", itemId);

  if (error) throw error;
  revalidatePath("/packing");
}
