import { getCurrentTrip } from "@/lib/trip";
import ExploreView from "./ExploreView";

export default async function ExplorePage() {
  const trip = await getCurrentTrip();
  if (!trip) {
    return <p className="text-sm text-zinc-500">No trip found for your account yet.</p>;
  }

  return <ExploreView tripId={trip.id} />;
}
