"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { addFlight } from "./actions";

export default function FlightForm({ tripId }: { tripId: string }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [airline, setAirline] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [departureAirport, setDepartureAirport] = useState("");
  const [arrivalAirport, setArrivalAirport] = useState("");
  const [departureAt, setDepartureAt] = useState("");
  const [arrivalAt, setArrivalAt] = useState("");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function reset() {
    setAirline("");
    setFlightNumber("");
    setDepartureAirport("");
    setArrivalAirport("");
    setDepartureAt("");
    setArrivalAt("");
    setConfirmationCode("");
    setNotes("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await addFlight({
        tripId,
        airline: airline.trim(),
        flightNumber: flightNumber.trim(),
        departureAirport: departureAirport.trim().toUpperCase(),
        arrivalAirport: arrivalAirport.trim().toUpperCase(),
        departureAt: departureAt || undefined,
        arrivalAt: arrivalAt || undefined,
        confirmationCode: confirmationCode.trim(),
        notes: notes.trim() || undefined,
      });
      setOpen(false);
      reset();
    } catch (err) {
      console.error("[FlightForm] failed to add flight:", err);
      setError("Couldn't add that flight — try again.");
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
        Add a flight
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
    >
      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          placeholder="Airline (e.g. Zipair)"
          value={airline}
          onChange={(e) => setAirline(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="text"
          placeholder="Flight number"
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          placeholder="From (e.g. LAX)"
          value={departureAirport}
          onChange={(e) => setDepartureAirport(e.target.value)}
          maxLength={4}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm uppercase dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="text"
          placeholder="To (e.g. NRT)"
          value={arrivalAirport}
          onChange={(e) => setArrivalAirport(e.target.value)}
          maxLength={4}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm uppercase dark:border-zinc-700 dark:bg-zinc-900"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="flex flex-col gap-1 text-xs text-zinc-500">
          Departs
          <input
            type="datetime-local"
            value={departureAt}
            onChange={(e) => setDepartureAt(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-zinc-500">
          Arrives
          <input
            type="datetime-local"
            value={arrivalAt}
            onChange={(e) => setArrivalAt(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </label>
      </div>

      <input
        type="text"
        placeholder="Confirmation code (optional)"
        value={confirmationCode}
        onChange={(e) => setConfirmationCode(e.target.value)}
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
          disabled={busy}
          className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add flight"}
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
