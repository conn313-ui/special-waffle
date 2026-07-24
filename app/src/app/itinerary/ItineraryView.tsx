"use client";

import { useState, useTransition } from "react";
import { CalendarRange, Star, X } from "lucide-react";
import { deleteItineraryItem } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import { CITY_IMAGES } from "@/lib/cityImages";
import TripMap from "@/components/TripMap";
import PlaceLink from "@/components/PlaceLink";
import AddStopForm, { type DayOption } from "./AddStopForm";
import TimelineView from "./TimelineView";

export type ItineraryItem = {
  id: string;
  title: string;
  time: string | null;
  notes: string | null;
  photo_url: string | null;
  rating: number | null;
  lat: number | null;
  lng: number | null;
  google_place_id: string | null;
};

export type ItineraryDay = {
  id: string;
  day_number: number;
  city: string | null;
  items: ItineraryItem[];
};

const CITY_COLORS: Record<string, string> = {
  Tokyo: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  Kyoto: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  Nara: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  Osaka: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  Hakone: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
};

export default function ItineraryView({ days }: { days: ItineraryDay[] }) {
  const [view, setView] = useState<"list" | "timeline" | "map">("timeline");
  const [, startTransition] = useTransition();

  const dayOptions: DayOption[] = days.map((d) => ({
    id: d.id,
    label: `Day ${d.day_number} · ${d.city ?? ""}`,
  }));

  const allPoints = days.flatMap((d) =>
    d.items.map((item) => ({
      id: item.id,
      lat: item.lat,
      lng: item.lng,
      title: item.title,
      subtitle: `Day ${d.day_number} · ${d.city ?? ""}`,
    }))
  );

  function handleDelete(itemId: string) {
    startTransition(() => {
      deleteItineraryItem(itemId);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <CalendarRange size={20} />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Day by day</h1>
            <p className="text-sm text-zinc-500">Any member can add or remove stops.</p>
          </div>
        </div>
        <div className="flex shrink-0 rounded-full bg-white p-1 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          {(["timeline", "list", ...(hasGoogleMaps ? (["map"] as const) : [])] as const).map(
            (v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  view === v ? "bg-blue-600 text-white" : "text-zinc-500"
                }`}
              >
                {v}
              </button>
            )
          )}
        </div>
      </header>

      {view === "map" ? (
        <TripMap points={allPoints} />
      ) : view === "timeline" ? (
        <TimelineView days={days} />
      ) : (
        <div className="flex flex-col gap-4">
          {days.map((d, i) => {
            const isNewCity = d.city && d.city !== days[i - 1]?.city;
            const banner = d.city ? CITY_IMAGES[d.city] : undefined;
            return (
              <div key={d.id} className="flex flex-col gap-3">
                {isNewCity && banner && (
                  <div className="relative h-28 overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={banner}
                      alt={d.city ?? ""}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-3">
                      <h2 className="text-lg font-bold text-white drop-shadow">{d.city}</h2>
                    </div>
                  </div>
                )}
                <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="font-semibold">Day {d.day_number}</h2>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        CITY_COLORS[d.city ?? ""] ?? "bg-zinc-100 text-zinc-700"
                      }`}
                    >
                      {d.city}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2">
                {d.items.map((item) => (
                  <li
                    key={item.id}
                    className="group flex items-start gap-2 rounded-lg py-1"
                  >
                    {item.photo_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.photo_url}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex-1 text-sm">
                      {item.time && (
                        <span className="mr-1.5 font-mono text-xs text-zinc-400">
                          {item.time}
                        </span>
                      )}
                      <span className="text-zinc-800 dark:text-zinc-200">
                        {item.title}
                      </span>
                      {item.rating && (
                        <span className="ml-1 inline-flex items-center gap-0.5 text-xs font-medium text-amber-600">
                          <Star size={11} fill="currentColor" />
                          {item.rating}
                        </span>
                      )}
                      {item.notes && (
                        <span className="ml-1 text-zinc-500">— {item.notes}</span>
                      )}
                      <PlaceLink
                        name={item.title}
                        city={d.city}
                        placeId={item.google_place_id}
                        className="ml-2"
                      />
                    </div>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="shrink-0 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                      aria-label="Remove stop"
                    >
                      <X size={14} />
                    </button>
                  </li>
                ))}
                  {d.items.length === 0 && (
                    <li className="text-sm text-zinc-400">Nothing planned yet</li>
                  )}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      )}

      <AddStopForm days={dayOptions} />
    </div>
  );
}
