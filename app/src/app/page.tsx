import Link from "next/link";
import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";

const QUICK_LINKS = [
  { href: "/itinerary", label: "Itinerary", icon: "🗓️", desc: "Day-by-day plan" },
  { href: "/ideas", label: "Ideas Board", icon: "💡", desc: "Restaurants + activities to vote on" },
  { href: "/costs", label: "Costs", icon: "💴", desc: "Who paid what" },
  { href: "/packing", label: "Packing & Prep", icon: "🎒", desc: "Before-you-go checklist" },
  { href: "/availability", label: "Availability", icon: "📅", desc: "Mark your dates" },
  { href: "/info", label: "Trip Info", icon: "ℹ️", desc: "Phrases, currency, hotels, apps" },
];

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

  const [{ data: days }, { data: members }] = await Promise.all([
    supabase
      .from("itinerary_days")
      .select("day_number, city")
      .eq("trip_id", trip.id)
      .order("day_number", { ascending: true }),
    supabase.from("trip_members").select("display_name").eq("trip_id", trip.id),
  ]);

  const cities = Array.from(new Set((days ?? []).map((d) => d.city).filter(Boolean)));

  return (
    <div className="flex flex-col gap-8">
      <header className="overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-sky-400 p-6 text-white shadow-sm">
        <p className="text-sm font-medium text-blue-100">🎌 Trip Home</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{trip.name}</h1>
        <p className="mt-2 text-blue-50">
          {(days ?? []).length} days · {cities.join(" → ")}
        </p>
        <p className="mt-1 text-sm text-blue-100">
          Dates: still being finalized — see Availability
        </p>
      </header>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Who&apos;s going
        </h2>
        <div className="flex flex-wrap gap-2">
          {(members ?? []).map((m, i) => (
            <span
              key={i}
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
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col gap-1 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:ring-blue-300 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <span className="text-2xl">{link.icon}</span>
              <span className="font-semibold">{link.label}</span>
              <span className="text-xs text-zinc-500">{link.desc}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
