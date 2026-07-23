import Link from "next/link";
import { itinerary } from "@/lib/data/itinerary";

const TRIP_NAME = "Japan Trip";
const MEMBERS = ["You", "Friend 2", "Friend 3", "Friend 4", "Friend 5"];

const QUICK_LINKS = [
  { href: "/itinerary", label: "Itinerary", icon: "🗓️", desc: "Day-by-day plan" },
  { href: "/ideas", label: "Ideas Board", icon: "💡", desc: "Restaurants + activities to vote on" },
  { href: "/costs", label: "Costs", icon: "💴", desc: "Who paid what" },
  { href: "/packing", label: "Packing & Prep", icon: "🎒", desc: "Before-you-go checklist" },
  { href: "/availability", label: "Availability", icon: "📅", desc: "Mark your dates" },
  { href: "/info", label: "Trip Info", icon: "ℹ️", desc: "Phrases, currency, hotels, apps" },
];

export default function Home() {
  const days = itinerary.length;
  const cities = Array.from(new Set(itinerary.map((d) => d.city)));

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Trip Home</p>
        <h1 className="text-3xl font-bold tracking-tight">{TRIP_NAME}</h1>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">
          {days} days · {cities.join(" → ")}
        </p>
        <p className="mt-1 text-sm text-zinc-500">Dates: still being finalized — see Availability</p>
      </header>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Who&apos;s going
        </h2>
        <div className="flex flex-wrap gap-2">
          {MEMBERS.map((m) => (
            <span
              key={m}
              className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {m}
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
              className="flex flex-col gap-1 rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:ring-rose-300 dark:bg-zinc-900 dark:ring-zinc-800"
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
