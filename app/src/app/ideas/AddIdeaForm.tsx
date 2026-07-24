"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { addIdea } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import { CATEGORY_OPTIONS } from "@/lib/categories";
import PlaceAutocomplete, { type PlaceResult } from "@/components/PlaceAutocomplete";

export default function AddIdeaForm({
  tripId,
  onAdded,
}: {
  tripId: string;
  onAdded?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [category, setCategory] = useState<(typeof CATEGORY_OPTIONS)[number]["value"]>("food");
  const [city, setCity] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function handlePlaceSelect(p: PlaceResult) {
    setPlace(p);
    setTitle(p.name);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setBusy(true);
    setError("");

    try {
      await addIdea({
        tripId,
        title: title.trim(),
        category,
        city: city.trim(),
        priceRange: priceRange.trim() || undefined,
        notes: notes.trim() || undefined,
        lat: place?.lat,
        lng: place?.lng,
        googlePlaceId: place?.placeId,
        photoUrl: place?.photoUrl,
        rating: place?.rating,
      });

      setOpen(false);
      setTitle("");
      setPlace(null);
      setCity("");
      setPriceRange("");
      setNotes("");
      onAdded?.();
    } catch (err) {
      console.error("[AddIdeaForm] failed to add idea:", err);
      setError("Couldn't add that idea — try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-zinc-300 py-3 text-sm font-medium text-blue-600 transition-colors hover:border-blue-300 hover:bg-blue-50/50 dark:border-zinc-700 dark:text-blue-400"
      >
        <Plus size={16} />
        Add an idea
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
    >
      {hasGoogleMaps ? (
        <PlaceAutocomplete
          onPlaceSelect={handlePlaceSelect}
          placeholder="Search for a restaurant, activity, hotel…"
        />
      ) : (
        <input
          type="text"
          required
          placeholder="Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      )}

      {hasGoogleMaps && title && (
        <p className="text-xs text-zinc-500">Selected: {title}</p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as typeof category)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="City (Tokyo, Kyoto…)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      <input
        type="text"
        placeholder="Price range (optional, e.g. ¥1,000-1,500)"
        value={priceRange}
        onChange={(e) => setPriceRange(e.target.value)}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      />
      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={2}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy || !title.trim()}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add idea"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg px-3 py-2 text-sm text-zinc-500"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
