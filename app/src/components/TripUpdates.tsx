"use client";

import { useState, useTransition, type FormEvent } from "react";
import { Megaphone, Send, X } from "lucide-react";
import { postUpdate, deleteUpdate } from "@/lib/actions/tripUpdates";

export type TripUpdate = {
  id: string;
  message: string;
  created_by: string | null;
  created_at: string;
};

export type Member = {
  user_id: string;
  display_name: string | null;
};

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

export default function TripUpdates({
  tripId,
  updates,
  members,
  currentUserId,
}: {
  tripId: string;
  updates: TripUpdate[];
  members: Member[];
  currentUserId: string;
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  function nameFor(userId: string | null) {
    return members.find((m) => m.user_id === userId)?.display_name ?? "Someone";
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setBusy(true);
    setError("");

    try {
      await postUpdate(tripId, message.trim());
      setMessage("");
    } catch (err) {
      console.error("[TripUpdates] failed to post update:", err);
      setError("Couldn't post that — try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        <Megaphone size={14} />
        Trip updates
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-3 flex gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
      >
        <input
          type="text"
          placeholder="Post something important — a delay, a confirmation, a heads up…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 rounded-lg border-none bg-transparent px-2 py-1.5 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={busy || !message.trim()}
          className="flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-3 text-white disabled:opacity-40"
          aria-label="Post update"
        >
          <Send size={15} />
        </button>
      </form>
      {error && <p className="mb-2 text-sm text-red-600">{error}</p>}

      <div className="flex flex-col gap-2">
        {updates.map((u) => (
          <div
            key={u.id}
            className="group flex items-start justify-between gap-2 rounded-xl bg-white p-3 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <div>
              <p className="text-zinc-800 dark:text-zinc-200">{u.message}</p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {nameFor(u.created_by)} · {timeAgo(u.created_at)}
              </p>
            </div>
            {u.created_by === currentUserId && (
              <button
                onClick={() => startTransition(() => deleteUpdate(u.id))}
                className="shrink-0 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                aria-label="Delete update"
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}
        {updates.length === 0 && (
          <p className="rounded-xl bg-white p-3 text-sm text-zinc-400 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            Nothing posted yet.
          </p>
        )}
      </div>
    </section>
  );
}
