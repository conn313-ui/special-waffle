import { CloudSun, Film, Info } from "lucide-react";
import { currencyReference, hotelShortlist, phrases, recommendedApps } from "@/lib/data/info";
import { getJpyToUsdRate } from "@/lib/currency";
import { getWeather, weatherIcon } from "@/lib/weather";
import { CITY_COORDS } from "@/lib/cities";

const YEN_AMOUNTS = [100, 500, 1000, 5000, 10000];

export default async function InfoPage() {
  const [rate, weatherByCity] = await Promise.all([
    getJpyToUsdRate(),
    Promise.all(
      Object.entries(CITY_COORDS).map(async ([city, coords]) => ({
        city,
        forecast: await getWeather(coords.lat, coords.lng, 5),
      }))
    ),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Info size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cheat sheet</h1>
          <p className="text-sm text-zinc-500">
            Live weather and exchange rate, plus the essentials.
          </p>
        </div>
      </header>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <Film size={14} />
          Get inspired
        </h2>
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube-nocookie.com/embed/0wEwhMGyXTY"
              title="We welcome you to visit Japan — Prime Minister's Office of Japan"
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <CloudSun size={14} />5-day forecast
        </h2>
        <div className="flex flex-col gap-3">
          {weatherByCity.map(({ city, forecast }) => (
            <div
              key={city}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <h3 className="mb-2 font-semibold">{city}</h3>
              {forecast ? (
                <div className="flex gap-4 overflow-x-auto">
                  {forecast.map((day) => {
                    const { icon: Icon, label } = weatherIcon(day.code);
                    const weekday = new Date(day.date + "T00:00:00").toLocaleDateString(
                      undefined,
                      { weekday: "short" }
                    );
                    return (
                      <div
                        key={day.date}
                        className="flex shrink-0 flex-col items-center gap-1 text-center"
                      >
                        <span className="text-xs text-zinc-500">{weekday}</span>
                        <span title={label}>
                          <Icon size={22} className="text-blue-500" />
                        </span>
                        <span className="text-sm font-medium">{day.high}°</span>
                        <span className="text-xs text-zinc-400">{day.low}°</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-zinc-400">Forecast unavailable right now.</p>
              )}
            </div>
          ))}
        </div>
      </section>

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
          Yen → USD {rate ? "(live rate)" : "(snapshot — live rate unavailable right now)"}
        </h2>
        <div className="flex flex-wrap gap-2">
          {YEN_AMOUNTS.map((yen) => {
            const usd = rate
              ? yen * rate
              : currencyReference.find((c) => c.yen === yen)?.usd;
            return (
              <span
                key={yen}
                className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
              >
                ¥{yen.toLocaleString()} ≈ ${usd?.toFixed(2)}
              </span>
            );
          })}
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
