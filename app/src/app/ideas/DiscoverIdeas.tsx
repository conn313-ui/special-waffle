"use client";

import { useState } from "react";
import { useMapsLibrary } from "@vis.gl/react-google-maps";
import { Compass, Plus, Search, Star } from "lucide-react";
import { addIdea } from "./actions";

type CategoryKey = "food" | "activity" | "hotel";

const SEARCH_PRESETS: { key: CategoryKey; label: string; query: (city: string) => string }[] = [
  { key: "food", label: "Restaurants", query: (city) => `best restaurants in ${city}, Japan` },
  { key: "activity", label: "Attractions", query: (city) => `top tourist attractions in ${city}, Japan` },
  { key: "hotel", label: "Hotels", query: (city) => `highly rated hotels in ${city}, Japan` },
];

const CITIES = ["Tokyo", "Kyoto", "Osaka", "Nara", "Hakone"];

type DiscoverResult = {
  id: string;
  name: string;
  rating?: number;
  priceLevel?: string | null;
  address?: string;
  photoUrl?: string;
  lat?: number;
  lng?: number;
};

export default function DiscoverIdeas({ tripId }: { tripId: string }) {
  const placesLib = useMapsLibrary("places");
  const [open, setOpen] = useState(false);
  const [city, setCity] = useState(CITIES[0]);
  const [category, setCategory] = useState<CategoryKey>("food");
  const [results, setResults] = useState<DiscoverResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  async function runSearch() {
    if (!placesLib) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const preset = SEARCH_PRESETS.find((p) => p.key === category)!;
      const { places } = await placesLib.Place.searchByText({
        textQuery: preset.query(city),
        fields: ["displayName", "location", "photos", "rating", "priceLevel", "formattedAddress", "id"],
        maxResultCount: 8,
      });

      setResults(
        places.map((p) => ({
          id: p.id,
          name: p.displayName ?? "Unknown place",
          rating: p.rating ?? undefined,
          priceLevel: p.priceLevel ?? undefined,
          address: p.formattedAddress ?? undefined,
          photoUrl: p.photos?.[0]?.getURI({ maxWidth: 400 }),
          lat: p.location?.lat(),
          lng: p.location?.lng(),
        }))
      );
    } catch (err) {
      console.error("[DiscoverIdeas] search failed:", err);
      setError("Search didn't work — try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(result: DiscoverResult) {
    try {
      await addIdea({
        tripId,
        title: result.name,
        category,
        city,
        lat: result.lat,
        lng: result.lng,
        googlePlaceId: result.id,
        photoUrl: result.photoUrl,
        rating: result.rating,
      });
      setAddedIds((prev) => new Set(prev).add(result.id));
    } catch (err) {
      console.error("[DiscoverIdeas] failed to add idea:", err);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-1.5 rounded-2xl border border-blue-200 bg-blue-50/50 py-3 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-400"
      >
        <Compass size={16} />
        Discover ideas near your cities
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
      <div className="flex items-center gap-2">
        <Compass size={16} className="text-blue-600 dark:text-blue-400" />
        <h3 className="font-semibold">Discover ideas</h3>
      </div>

      <div className="flex gap-2">
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as CategoryKey)}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          {SEARCH_PRESETS.map((p) => (
            <option key={p.key} value={p.key}>
              {p.label}
            </option>
          ))}
        </select>
        <button
          onClick={runSearch}
          disabled={!placesLib || loading}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          <Search size={14} />
          {loading ? "…" : "Go"}
        </button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      {results.length > 0 && (
        <div className="flex flex-col gap-2">
          {results.map((r) => (
            <div
              key={r.id}
              className="flex items-center gap-3 rounded-xl bg-zinc-50 p-2.5 dark:bg-zinc-800/50"
            >
              {r.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={r.photoUrl} alt="" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
              ) : (
                <div className="h-12 w-12 shrink-0 rounded-lg bg-blue-100 dark:bg-blue-950" />
              )}
              <div className="flex-1 text-sm">
                <p className="font-medium">{r.name}</p>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  {r.rating && (
                    <span className="flex items-center gap-0.5 text-amber-600">
                      <Star size={11} fill="currentColor" />
                      {r.rating}
                    </span>
                  )}
                  {r.priceLevel && <span>{r.priceLevel.replace("PRICE_LEVEL_", "")}</span>}
                </div>
              </div>
              <button
                onClick={() => handleAdd(r)}
                disabled={addedIds.has(r.id)}
                className="flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white disabled:bg-emerald-500"
              >
                {addedIds.has(r.id) ? "Added" : <Plus size={12} />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
