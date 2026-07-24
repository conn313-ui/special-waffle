"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Moon, Plus, Sparkles } from "lucide-react";
import { ANIME_SPOTS, NIGHTLIFE_SPOTS, type ExploreSpot } from "@/lib/exploreData";
import { addIdea } from "@/app/ideas/actions";
import PlaceLink from "@/components/PlaceLink";

export default function ExploreView({ tripId }: { tripId: string }) {
  const [tab, setTab] = useState<"anime" | "nightlife">("anime");
  const [added, setAdded] = useState<Set<string>>(new Set());

  const spots = tab === "anime" ? ANIME_SPOTS : NIGHTLIFE_SPOTS;

  async function handleAdd(spot: ExploreSpot) {
    try {
      await addIdea({
        tripId,
        title: spot.title,
        category: "activity",
        city: spot.city,
        notes: spot.description,
      });
      setAdded((prev) => new Set(prev).add(spot.title));
    } catch (err) {
      console.error("[ExploreView] failed to add idea:", err);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Sparkles size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Explore</h1>
          <p className="text-sm text-zinc-500">Anime culture and nightlife, curated by area.</p>
        </div>
      </header>

      <div className="flex rounded-full bg-white p-1 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        {(
          [
            { key: "anime", label: "Anime & Otaku", icon: Sparkles },
            { key: "nightlife", label: "Nightlife", icon: Moon },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-blue-600 text-white"
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            }`}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {spots.map((spot, i) => (
          <motion.div
            key={spot.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="flex items-start justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
          >
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold">{spot.title}</h3>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
                  {spot.city}
                </span>
                {spot.tag && (
                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    {spot.tag}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{spot.description}</p>
              <PlaceLink name={spot.title} city={spot.city} className="mt-2" />
            </div>
            <button
              onClick={() => handleAdd(spot)}
              disabled={added.has(spot.title)}
              className="flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors disabled:bg-emerald-500"
            >
              {added.has(spot.title) ? <Check size={13} /> : <Plus size={13} />}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
