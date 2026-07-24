"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { addItineraryItem } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import PlaceAutocomplete, { type PlaceResult } from "@/components/PlaceAutocomplete";

export type DayOption = { id: string; label: string };

export default function AddStopForm({ days }: { days: DayOption[] }) {
  const [open, setOpen] = useState(false);
  const [dayId, setDayId] = useState(days[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function handlePlaceSelect(p: PlaceResult) {
    setPlace(p);
    setTitle(p.name);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !dayId) return;
    setBusy(true);
    setError("");

    try {
      await addItineraryItem({
        dayId,
        title: title.trim(),
        time: time || undefined,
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
      setTime("");
      setNotes("");
    } catch (err) {
      console.error("[AddStopForm] failed to add stop:", err);
      setError("Couldn't add that stop — try again.");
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
        Add a stop
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
    >
      <select
        value={dayId}
        onChange={(e) => setDayId(e.target.value)}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        {days.map((d) => (
          <option key={d.id} value={d.id}>
            {d.label}
          </option>
        ))}
      </select>

      {hasGoogleMaps ? (
        <PlaceAutocomplete onPlaceSelect={handlePlaceSelect} placeholder="Search for a place…" />
      ) : (
        <input
          type="text"
          required
          placeholder="What's the stop?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      )}
      {hasGoogleMaps && title && (
        <p className="text-xs text-zinc-500">Selected: {title}</p>
      )}

      <div className="grid grid-cols-2 gap-2">
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="text"
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy || !title.trim()}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add stop"}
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
