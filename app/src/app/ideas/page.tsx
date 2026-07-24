import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import IdeasBoard, { type Idea } from "./IdeasBoard";

export default async function IdeasPage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: ideas } = await supabase
    .from("ideas")
    .select(
      "id, title, category, city, price_range, notes, photo_url, rating, lat, lng, google_place_id"
    )
    .eq("trip_id", trip.id)
    .order("created_at", { ascending: false });

  const ideaIds = (ideas ?? []).map((i) => i.id);
  const { data: votes } = ideaIds.length
    ? await supabase.from("idea_votes").select("idea_id, user_id").in("idea_id", ideaIds)
    : { data: [] as { idea_id: string; user_id: string }[] };

  const withVotes: Idea[] = (ideas ?? []).map((idea) => {
    const ideaVotes = (votes ?? []).filter((v) => v.idea_id === idea.id);
    return {
      ...idea,
      votes: ideaVotes.length,
      votedByMe: ideaVotes.some((v) => v.user_id === user?.id),
    };
  });

  return <IdeasBoard tripId={trip.id} ideas={withVotes} />;
}
