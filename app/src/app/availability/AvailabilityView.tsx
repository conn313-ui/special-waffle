"use client";

import { useMemo, useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, HelpCircle, X, XCircle, type LucideIcon } from "lucide-react";
import { setAvailability, removeAvailability } from "./actions";

export type Member = {
  user_id: string;
  display_name: string | null;
};

export type AvailabilityRow = {
  user_id: string;
  date: string;
  status: "works" | "maybe" | "no";
};

const STATUS_META: Record<AvailabilityRow["status"], { icon: LucideIcon; color: string; label: string }> = {
  works: { icon: CheckCircle2, color: "text-emerald-500", label: "Works" },
  maybe: { icon: HelpCircle, color: "text-amber-500", label: "Maybe" },
  no: { icon: XCircle, color: "text-red-400", label: "No" },
};

export default function AvailabilityView({
  tripId,
  members,
  rows,
  currentUserId,
}: {
  tripId: string;
  members: Member[];
  rows: AvailabilityRow[];
  currentUserId: string;
}) {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<AvailabilityRow["status"]>("works");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const dates = useMemo(
    () => Array.from(new Set(rows.map((r) => r.date))).sort(),
    [rows]
  );

  const myRows = rows.filter((r) => r.user_id === currentUserId);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!date) return;
    setBusy(true);
    setError("");

    try {
      await setAvailability(tripId, date, status);
      setDate("");
    } catch (err) {
      console.error("[AvailabilityView] failed to save availability:", err);
      setError("Couldn't save that — try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <CalendarCheck size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Find dates that work</h1>
          <p className="text-sm text-zinc-500">
            Mark dates you&apos;re free — everyone can see the overlap below.
          </p>
        </div>
      </header>

      {dates.length > 0 && (
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800">
                <th className="px-3 py-2 font-medium text-zinc-500">Date</th>
                {members.map((m) => (
                  <th key={m.user_id} className="px-3 py-2 font-medium text-zinc-500">
                    {m.display_name ?? "Member"}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dates.map((d) => {
                const dayRows = rows.filter((r) => r.date === d);
                const allWork =
                  members.length > 0 &&
                  members.every(
                    (m) => dayRows.find((r) => r.user_id === m.user_id)?.status === "works"
                  );
                return (
                  <tr
                    key={d}
                    className={`border-b border-zinc-50 last:border-0 dark:border-zinc-800 ${
                      allWork ? "bg-emerald-50 dark:bg-emerald-950/40" : ""
                    }`}
                  >
                    <td className="px-3 py-2 font-medium">{d}</td>
                    {members.map((m) => {
                      const r = dayRows.find((x) => x.user_id === m.user_id);
                      const meta = r ? STATUS_META[r.status] : null;
                      const StatusIcon = meta?.icon;
                      return (
                        <td key={m.user_id} className="px-3 py-2">
                          {StatusIcon ? (
                            <StatusIcon size={16} className={meta?.color} />
                          ) : (
                            <span className="text-zinc-300">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Mark your dates
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800 sm:flex-row sm:items-center"
        >
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as AvailabilityRow["status"])}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="works">Works</option>
            <option value="maybe">Maybe</option>
            <option value="no">No</option>
          </select>
          <button
            type="submit"
            disabled={busy || !date}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save"}
          </button>
        </form>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

        {myRows.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {myRows
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((r) => {
                const meta = STATUS_META[r.status];
                const StatusIcon = meta.icon;
                return (
                  <span
                    key={r.date}
                    className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
                  >
                    <StatusIcon size={13} className={meta.color} />
                    {r.date}
                    <button
                      onClick={() => removeAvailability(tripId, r.date)}
                      className="ml-1 text-zinc-400 hover:text-red-500"
                      aria-label="Remove"
                    >
                      <X size={12} />
                    </button>
                  </span>
                );
              })}
          </div>
        )}
      </section>
    </div>
  );
}
