import { itinerary } from "@/lib/data/itinerary";

const CITY_COLORS: Record<string, string> = {
  Tokyo: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  Kyoto: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Nara: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Osaka: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  Hakone: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
};

export default function ItineraryPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Itinerary</p>
        <h1 className="text-2xl font-bold tracking-tight">Day by day</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Starting plan — anyone in the group can edit once accounts are set up.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {itinerary.map((d) => (
          <article
            key={d.day}
            className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-semibold">
                Day {d.day} · {d.summary}
              </h2>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  CITY_COLORS[d.city] ?? "bg-zinc-100 text-zinc-700"
                }`}
              >
                {d.city}
              </span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {d.items.map((item, i) => (
                <li key={i} className="text-sm">
                  <span className="text-zinc-800 dark:text-zinc-200">{item.title}</span>
                  {item.notes && (
                    <span className="ml-1 text-zinc-500">— {item.notes}</span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
