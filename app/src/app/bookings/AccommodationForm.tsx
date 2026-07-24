"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { addAccommodation } from "./actions";
import { hasGoogleMaps } from "@/components/GoogleMapsProvider";
import PlaceAutocomplete, { type PlaceResult } from "@/components/PlaceAutocomplete";

export default function AccommodationForm({ tripId }: { tripId: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [place, setPlace] = useState<PlaceResult | null>(null);
  const [city, setCity] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [cost, setCost] = useState("");
  const [link, setLink] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function handlePlaceSelect(p: PlaceResult) {
    setPlace(p);
    setName(p.name);
  }

  function reset() {
    setName("");
    setPlace(null);
    setCity("");
    setCheckIn("");
    setCheckOut("");
    setConfirmationCode("");
    setCost("");
    setLink("");
    setNotes("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError("");

    try {
      await addAccommodation({
        tripId,
        name: name.trim(),
        address: place?.address,
        city: city.trim(),
        checkIn: checkIn || undefined,
        checkOut: checkOut || undefined,
        confirmationCode: confirmationCode.trim(),
        cost: cost ? parseFloat(cost) : undefined,
        link: link.trim(),
        notes: notes.trim() || undefined,
        lat: place?.lat,
        lng: place?.lng,
        googlePlaceId: place?.placeId,
        photoUrl: place?.photoUrl,
      });
      setOpen(false);
      reset();
    } catch (err) {
      console.error("[AccommodationForm] failed to add accommodation:", err);
      setError("Couldn't add that place — try again.");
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
        Add a place to stay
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
          placeholder="Search for the Airbnb / hotel address…"
        />
      ) : (
        <input
          type="text"
          required
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      )}
      {hasGoogleMaps && name && <p className="text-xs text-zinc-500">Selected: {name}</p>}

      <input
        type="text"
        placeholder="City (Tokyo, Kyoto…)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      />

      <div className="grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1 text-xs text-zinc-500">
          Check in
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-zinc-500">
          Check out
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          placeholder="Confirmation code"
          value={confirmationCode}
          onChange={(e) => setConfirmationCode(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="Cost (USD)"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      <input
        type="url"
        placeholder="Booking link (optional)"
        value={link}
        onChange={(e) => setLink(e.target.value)}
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
          disabled={busy || !name.trim()}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add place to stay"}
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
