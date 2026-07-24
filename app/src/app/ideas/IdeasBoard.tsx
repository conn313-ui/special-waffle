"use client";

import { useMemo, useState, useTransition } from "react";
import { toggleVote } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import TripMap from "@/components/TripMap";
import AddIdeaForm from "./AddIdeaForm";

export type Idea = {
  id: string;
  title: string;
  category: string | null;
  city: string | null;
  price_range: string | null;
  notes: string | null;
  photo_url: string | null;
  rating: number | null;
  lat: number | null;
  lng: number | null;
  votes: number;
  votedByMe: boolean;
};

const CATEGORY_LABEL: Record<string, string> = {
  food: "🍜 Food",
  activity: "🎡 Activity",
  hotel: "🏨 Hotel",
  other: "📌 Other",
};

export default function IdeasBoard({
  tripId,
  ideas,
}: {
  tripId: string;
  ideas: Idea[];
}) {
  const [cityFilter, setCityFilter] = useState("All");
  const [view, setView] = useState<"list" | "map">("list");
  const [isPending, startTransition] = useTransition();

  const cities = useMemo(
    () => [
      "All",
      ...Array.from(new Set(ideas.map((i) => i.city).filter(Boolean))) as string[],
    ],
    [ideas]
  );

  const visible = ideas
    .filter((i) => cityFilter === "All" || i.city === cityFilter)
    .sort((a, b) => b.votes - a.votes);

  function handleVote(ideaId: string) {
    startTransition(() => {
      toggleVote(ideaId);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Ideas Board</p>
        <h1 className="text-2xl font-bold tracking-tight">Vote on ideas</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Drop a link or search for a place, upvote your favorites, promote winners
          to the itinerary.
        </p>
      </header>

      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-sm ${
                cityFilter === c
                  ? "bg-blue-600 text-white"
                  : "bg-white text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {hasGoogleMaps && (
          <div className="flex shrink-0 rounded-full bg-white p-1 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            {(["list", "map"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                  view === v ? "bg-blue-600 text-white" : "text-zinc-500"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      {view === "map" ? (
        <TripMap
          points={visible.map((i) => ({
            id: i.id,
            lat: i.lat,
            lng: i.lng,
            title: i.title,
            subtitle: i.city ?? undefined,
          }))}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((idea) => (
            <div
              key={idea.id}
              className="flex gap-3 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {idea.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={idea.photo_url}
                  alt=""
                  className="h-auto w-24 shrink-0 self-stretch object-cover"
                />
              ) : (
                <div className="flex w-24 shrink-0 items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50 text-3xl dark:from-blue-950 dark:to-zinc-900">
                  {CATEGORY_LABEL[idea.category ?? "other"]?.split(" ")[0] ?? "📌"}
                </div>
              )}

              <div className="flex flex-1 items-center gap-3 py-3 pr-3">
                <button
                  onClick={() => handleVote(idea.id)}
                  disabled={isPending}
                  className={`flex flex-col items-center rounded-lg px-3 py-2 ${
                    idea.votedByMe
                      ? "bg-blue-600 text-white"
                      : "bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300"
                  }`}
                >
                  <span className="text-sm font-bold">▲</span>
                  <span className="text-xs font-semibold">{idea.votes}</span>
                </button>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{idea.title}</h3>
                    <span className="text-xs text-zinc-500">
                      {CATEGORY_LABEL[idea.category ?? "other"]}
                    </span>
                    {idea.rating && (
                      <span className="text-xs font-medium text-amber-600">
                        ★ {idea.rating}
                      </span>
                    )}
                  </div>
                  {idea.city && <p className="text-sm text-zinc-500">{idea.city}</p>}
                  {idea.notes && (
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {idea.notes}
                    </p>
                  )}
                  {idea.price_range && (
                    <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {idea.price_range}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
          {visible.length === 0 && (
            <p className="py-8 text-center text-sm text-zinc-500">
              No ideas yet for this city — add the first one.
            </p>
          )}
        </div>
      )}

      <AddIdeaForm tripId={tripId} />
    </div>
  );
}
