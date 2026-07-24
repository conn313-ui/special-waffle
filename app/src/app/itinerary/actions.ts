"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addItineraryItem(input: {
  dayId: string;
  title: string;
  time?: string;
  notes?: string;
  lat?: number;
  lng?: number;
  googlePlaceId?: string;
  photoUrl?: string;
  rating?: number;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { count } = await supabase
    .from("itinerary_items")
    .select("id", { count: "exact", head: true })
    .eq("day_id", input.dayId);

  const { error } = await supabase.from("itinerary_items").insert({
    day_id: input.dayId,
    sort_order: count ?? 0,
    title: input.title,
    time: input.time || null,
    notes: input.notes || null,
    lat: input.lat ?? null,
    lng: input.lng ?? null,
    google_place_id: input.googlePlaceId ?? null,
    photo_url: input.photoUrl ?? null,
    rating: input.rating ?? null,
    created_by: user.id,
  });

  if (error) throw error;
  revalidatePath("/itinerary");
}

export async function deleteItineraryItem(itemId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("itinerary_items").delete().eq("id", itemId);
  if (error) throw error;
  revalidatePath("/itinerary");
}
