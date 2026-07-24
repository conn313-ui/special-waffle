"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addIdea(input: {
  tripId: string;
  title: string;
  category: "food" | "activity" | "hotel" | "other";
  city: string;
  priceRange?: string;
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

  const { error } = await supabase.from("ideas").insert({
    trip_id: input.tripId,
    title: input.title,
    category: input.category,
    city: input.city || null,
    price_range: input.priceRange || null,
    notes: input.notes || null,
    lat: input.lat ?? null,
    lng: input.lng ?? null,
    google_place_id: input.googlePlaceId ?? null,
    photo_url: input.photoUrl ?? null,
    rating: input.rating ?? null,
    created_by: user.id,
  });

  if (error) throw error;
  revalidatePath("/ideas");
}

export async function toggleVote(ideaId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { data: existing } = await supabase
    .from("idea_votes")
    .select("idea_id")
    .eq("idea_id", ideaId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    await supabase
      .from("idea_votes")
      .delete()
      .eq("idea_id", ideaId)
      .eq("user_id", user.id);
  } else {
    await supabase.from("idea_votes").insert({ idea_id: ideaId, user_id: user.id });
  }

  revalidatePath("/ideas");
}
