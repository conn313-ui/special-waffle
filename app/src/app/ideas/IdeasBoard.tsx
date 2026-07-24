"use client";

import { useMemo, useState, useTransition } from "react";
import { ChevronUp, ImageOff, Lightbulb, Star } from "lucide-react";
import { toggleVote } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import { CATEGORY_META } from "@/lib/categories";
import TripMap from "@/components/TripMap";
import PlaceLink from "@/components/PlaceLink";
import AddIdeaForm from "./AddIdeaForm";
import DiscoverIdeas from "./DiscoverIdeas";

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
  google_place_id: string | null;
  votes: number;
  votedByMe: boolean;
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
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Lightbulb size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Ideas Board</h1>
          <p className="text-sm text-zinc-500">
            Drop a link or search for a place, upvote your favorites.
          </p>
        </div>
      </header>

      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-sm transition-colors ${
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
          {visible.map((idea) => {
            const meta = CATEGORY_META[idea.category ?? "other"] ?? CATEGORY_META.other;
            const CategoryIcon = meta.icon;
            return (
              <div
                key={idea.id}
                className="flex gap-3 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
              >
                {idea.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={idea.photo_url}
                    alt=""
                    className="h-auto w-24 shrink-0 self-stretch object-cover"
                  />
                ) : (
                  <div className="flex w-24 shrink-0 items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50 text-blue-400 dark:from-blue-950 dark:to-zinc-900">
                    <CategoryIcon size={28} strokeWidth={1.5} />
                  </div>
                )}

                <div className="flex flex-1 items-center gap-3 py-3 pr-3">
                  <button
                    onClick={() => handleVote(idea.id)}
                    disabled={isPending}
                    className={`flex flex-col items-center rounded-lg px-3 py-2 transition-colors ${
                      idea.votedByMe
                        ? "bg-blue-600 text-white"
                        : "bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300"
                    }`}
                  >
                    <ChevronUp size={16} strokeWidth={2.5} />
                    <span className="text-xs font-semibold">{idea.votes}</span>
                  </button>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{idea.title}</h3>
                      <span className="flex items-center gap-1 text-xs text-zinc-500">
                        <CategoryIcon size={12} />
                        {meta.label}
                      </span>
                      {idea.rating && (
                        <span className="flex items-center gap-0.5 text-xs font-medium text-amber-600">
                          <Star size={12} fill="currentColor" />
                          {idea.rating}
                        </span>
                      )}
                    </div>
                    {idea.city && <p className="text-sm text-zinc-500">{idea.city}</p>}
                    {idea.notes && (
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {idea.notes}
                      </p>
                    )}
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      {idea.price_range && (
                        <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          {idea.price_range}
                        </p>
                      )}
                      <PlaceLink
                        name={idea.title}
                        city={idea.city}
                        placeId={idea.google_place_id}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-zinc-500">
              <ImageOff size={24} className="text-zinc-300" />
              No ideas yet for this city — add the first one.
            </div>
          )}
        </div>
      )}

      {hasGoogleMaps && <DiscoverIdeas tripId={tripId} />}
      <AddIdeaForm tripId={tripId} />
    </div>
  );
}
