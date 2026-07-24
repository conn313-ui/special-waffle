import { Info } from "lucide-react";
import { currencyReference, hotelShortlist, phrases, recommendedApps } from "@/lib/data/info";

export default function InfoPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Info size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cheat sheet</h1>
          <p className="text-sm text-zinc-500">
            Live weather and yen/USD rates land here once wired up — snapshot for now.
          </p>
        </div>
      </header>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Key phrases
        </h2>
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <table className="w-full text-left text-sm">
            <tbody>
              {phrases.map((p) => (
                <tr key={p.en} className="border-t border-zinc-100 first:border-t-0 dark:border-zinc-800">
                  <td className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{p.en}</td>
                  <td className="px-3 py-2 font-medium">{p.jp}</td>
                  <td className="px-3 py-2 text-zinc-500">{p.romaji}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Yen → USD (snapshot, not live)
        </h2>
        <div className="flex flex-wrap gap-2">
          {currencyReference.map((c) => (
            <span
              key={c.yen}
              className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              ¥{c.yen.toLocaleString()} ≈ ${c.usd.toFixed(2)}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Hotel shortlist
        </h2>
        <ul className="flex flex-col gap-1.5">
          {hotelShortlist.map((h, i) => (
            <li
              key={i}
              className="rounded-lg bg-white p-2.5 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <span className="font-medium">{h.city}:</span> {h.name}
              {h.notes && <span className="text-zinc-500"> — {h.notes}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Apps to download
        </h2>
        <div className="flex flex-wrap gap-2">
          {recommendedApps.map((a) => (
            <span
              key={a}
              className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {a}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
