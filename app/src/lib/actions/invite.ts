"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function inviteFriend(
  email: string
): Promise<{ ok: boolean; message?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Not signed in" };

  const normalized = email.trim().toLowerCase();
  if (!normalized || !normalized.includes("@")) {
    return { ok: false, message: "Enter a valid email" };
  }

  const { error } = await supabase.from("allowlist").insert({
    email: normalized,
    added_by: user.id,
  });

  if (error) {
    if (error.code === "23505") {
      return { ok: false, message: "That email is already invited" };
    }
    console.error("[inviteFriend] failed:", error);
    return { ok: false, message: "Something went wrong — try again" };
  }

  revalidatePath("/");
  return { ok: true };
}
