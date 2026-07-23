"use client";

import { useMemo, useState } from "react";
import { ideas as seedIdeas, type Idea } from "@/lib/data/ideas";

const CATEGORY_LABEL: Record<Idea["category"], string> = {
  food: "🍜 Food",
  activity: "🎡 Activity",
  hotel: "🏨 Hotel",
};

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<Idea[]>(seedIdeas);
  const [cityFilter, setCityFilter] = useState<string>("All");

  const cities = useMemo(
    () => ["All", ...Array.from(new Set(seedIdeas.map((i) => i.city)))],
    []
  );

  const visible = ideas
    .filter((i) => cityFilter === "All" || i.city === cityFilter)
    .sort((a, b) => b.votes - a.votes);

  function upvote(id: string) {
    setIdeas((prev) =>
      prev.map((i) => (i.id === id ? { ...i, votes: i.votes + 1 } : i))
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Ideas Board</p>
        <h1 className="text-2xl font-bold tracking-tight">Vote on ideas</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Seeded from your restaurant list. Votes reset once real accounts are wired up —
          this is a preview.
        </p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {cities.map((c) => (
          <button
            key={c}
            onClick={() => setCityFilter(c)}
            className={`whitespace-nowrap rounded-full px-3 py-1 text-sm ${
              cityFilter === c
                ? "bg-rose-600 text-white"
                : "bg-white text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {visible.map((idea) => (
          <div
            key={idea.id}
            className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <button
              onClick={() => upvote(idea.id)}
              className="flex flex-col items-center rounded-lg bg-rose-50 px-3 py-2 text-rose-600 hover:bg-rose-100 dark:bg-rose-950 dark:text-rose-300"
            >
              <span className="text-sm font-bold">▲</span>
              <span className="text-xs font-semibold">{idea.votes}</span>
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{idea.title}</h3>
                <span className="text-xs text-zinc-500">{CATEGORY_LABEL[idea.category]}</span>
              </div>
              <p className="text-sm text-zinc-500">{idea.city}</p>
              {idea.notes && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{idea.notes}</p>}
              {idea.priceRange && (
                <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {idea.priceRange}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        disabled
        className="rounded-xl border border-dashed border-zinc-300 py-3 text-sm text-zinc-400 dark:border-zinc-700"
        title="Adding new ideas will work once accounts + database are wired up"
      >
        + Add an idea (coming once login is set up)
      </button>
    </div>
  );
}
