"use client";

import { useState, useTransition } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  ExternalLink,
  PlaneTakeoff,
  X,
} from "lucide-react";
import { deleteFlight, deleteAccommodation } from "./actions";
import FlightForm from "./FlightForm";
import AccommodationForm from "./AccommodationForm";
import PlaceLink from "@/components/PlaceLink";

export type Flight = {
  id: string;
  airline: string | null;
  flight_number: string | null;
  departure_airport: string | null;
  arrival_airport: string | null;
  departure_at: string | null;
  arrival_at: string | null;
  confirmation_code: string | null;
  notes: string | null;
};

export type Accommodation = {
  id: string;
  name: string;
  address: string | null;
  city: string | null;
  check_in: string | null;
  check_out: string | null;
  confirmation_code: string | null;
  cost: number | null;
  link: string | null;
  photo_url: string | null;
  notes: string | null;
  google_place_id: string | null;
};

function formatDateTime(iso: string | null) {
  if (!iso) return null;
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDate(iso: string | null) {
  if (!iso) return null;
  return new Date(iso + "T00:00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export default function BookingsView({
  tripId,
  flights,
  accommodations,
}: {
  tripId: string;
  flights: Flight[];
  accommodations: Accommodation[];
}) {
  const [tab, setTab] = useState<"flights" | "stays">("flights");
  const [, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Briefcase size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Bookings</h1>
          <p className="text-sm text-zinc-500">Flights and places to stay, in one spot.</p>
        </div>
      </header>

      <div className="flex rounded-full bg-white p-1 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        {(
          [
            { key: "flights", label: "Flights" },
            { key: "stays", label: "Stays" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-blue-600 text-white"
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "flights" ? (
        <div className="flex flex-col gap-3">
          {flights.map((f) => (
            <div
              key={f.id}
              className="group flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <PlaneTakeoff size={16} />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">
                    {f.airline || "Flight"} {f.flight_number}
                  </h3>
                  {f.confirmation_code && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
                      {f.confirmation_code}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                  {f.departure_airport} → {f.arrival_airport}
                </p>
                <p className="text-xs text-zinc-500">
                  {formatDateTime(f.departure_at)}
                  {f.arrival_at && ` – ${formatDateTime(f.arrival_at)}`}
                </p>
                {f.notes && <p className="mt-1 text-sm text-zinc-500">{f.notes}</p>}
              </div>
              <button
                onClick={() => startTransition(() => deleteFlight(f.id))}
                className="shrink-0 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                aria-label="Remove flight"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {flights.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-zinc-500">
              <PlaneTakeoff size={24} className="text-zinc-300" />
              No flights logged yet.
            </div>
          )}
          <FlightForm tripId={tripId} />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {accommodations.map((a) => (
            <div
              key={a.id}
              className="group flex gap-3 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {a.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.photo_url}
                  alt=""
                  className="h-auto w-24 shrink-0 self-stretch object-cover"
                />
              ) : (
                <div className="flex w-24 shrink-0 items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50 text-blue-400 dark:from-blue-950 dark:to-zinc-900">
                  <Building2 size={28} strokeWidth={1.5} />
                </div>
              )}
              <div className="flex-1 py-3 pr-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold">{a.name}</h3>
                    {a.city && <p className="text-sm text-zinc-500">{a.city}</p>}
                  </div>
                  <button
                    onClick={() => startTransition(() => deleteAccommodation(a.id))}
                    className="shrink-0 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                    aria-label="Remove"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                  {(a.check_in || a.check_out) && (
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(a.check_in)} – {formatDate(a.check_out)}
                    </span>
                  )}
                  {a.cost != null && (
                    <span className="flex items-center gap-1">
                      <DollarSign size={12} />
                      {a.cost.toFixed(2)}
                    </span>
                  )}
                  {a.confirmation_code && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 dark:bg-zinc-800">
                      {a.confirmation_code}
                    </span>
                  )}
                </div>
                {a.notes && <p className="mt-1 text-sm text-zinc-500">{a.notes}</p>}
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  {a.link && (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-fit items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400"
                    >
                      View booking <ExternalLink size={11} />
                    </a>
                  )}
                  <PlaceLink name={a.name} city={a.city} placeId={a.google_place_id} />
                </div>
              </div>
            </div>
          ))}
          {accommodations.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-zinc-500">
              <Building2 size={24} className="text-zinc-300" />
              No places to stay logged yet.
            </div>
          )}
          <AccommodationForm tripId={tripId} />
        </div>
      )}
    </div>
  );
}
