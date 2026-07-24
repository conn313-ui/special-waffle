import Link from "next/link";
import { Plane } from "lucide-react";
import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import { TABS } from "@/lib/nav";
import { CITY_IMAGES } from "@/lib/cityImages";
import TripUpdates from "@/components/TripUpdates";

const QUICK_LINK_DESC: Record<string, string> = {
  "/itinerary": "Day-by-day plan",
  "/ideas": "Restaurants + activities to vote on",
  "/bookings": "Flights and places to stay",
  "/costs": "Who paid what",
  "/packing": "Before-you-go checklist",
  "/availability": "Mark your dates",
  "/info": "Phrases, currency, hotels, apps",
};

const QUICK_LINKS = TABS.filter((t) => t.href !== "/");

export default async function Home() {
  const trip = await getCurrentTrip();

  if (!trip) {
    return (
      <p className="text-sm text-zinc-500">
        No trip found for your account yet — ask the organizer to add you.
      </p>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: days }, { data: members }, { data: updates }] = await Promise.all([
    supabase
      .from("itinerary_days")
      .select("day_number, city")
      .eq("trip_id", trip.id)
      .order("day_number", { ascending: true }),
    supabase.from("trip_members").select("user_id, display_name").eq("trip_id", trip.id),
    supabase
      .from("trip_updates")
      .select("id, message, created_by, created_at")
      .eq("trip_id", trip.id)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const cities = Array.from(new Set((days ?? []).map((d) => d.city).filter(Boolean)));

  return (
    <div className="flex flex-col gap-8">
      <header className="relative overflow-hidden rounded-2xl p-6 text-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CITY_IMAGES.Tokyo}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-700/75 to-sky-600/60" />
        <div className="relative">
          <p className="flex items-center gap-1.5 text-sm font-medium text-blue-100">
            <Plane size={14} />
            Trip Home
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">{trip.name}</h1>
          <p className="mt-2 text-blue-50">
            {(days ?? []).length} days · {cities.join(" → ")}
          </p>
          <p className="mt-1 text-sm text-blue-100">
            Dates: still being finalized — see Availability
          </p>
        </div>
      </header>

      <TripUpdates
        tripId={trip.id}
        updates={updates ?? []}
        members={members ?? []}
        currentUserId={user?.id ?? ""}
      />

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Who&apos;s going
        </h2>
        <div className="flex flex-wrap gap-2">
          {(members ?? []).map((m) => (
            <span
              key={m.user_id}
              className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {m.display_name ?? "Member"}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Get around
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {QUICK_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:shadow-md hover:ring-blue-300 dark:bg-zinc-900 dark:ring-zinc-800"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon size={18} />
                </span>
                <span className="font-semibold">{link.label}</span>
                <span className="text-xs text-zinc-500">{QUICK_LINK_DESC[link.href]}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
