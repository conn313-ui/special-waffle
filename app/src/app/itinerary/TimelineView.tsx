"use client";

import { motion } from "framer-motion";
import { Clock, Star } from "lucide-react";
import type { ItineraryDay } from "./ItineraryView";
import PlaceLink from "@/components/PlaceLink";

const CITY_DOT: Record<string, string> = {
  Tokyo: "bg-blue-500",
  Kyoto: "bg-amber-500",
  Nara: "bg-emerald-500",
  Osaka: "bg-sky-500",
  Hakone: "bg-violet-500",
};

function formatTime(t: string | null) {
  if (!t) return null;
  const [h, m] = t.split(":");
  const hour = parseInt(h, 10);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${m} ${period}`;
}

export default function TimelineView({ days }: { days: ItineraryDay[] }) {
  return (
    <div className="flex flex-col gap-8">
      {days.map((d) => {
        const timed = d.items
          .filter((i) => i.time)
          .slice()
          .sort((a, b) => (a.time! < b.time! ? -1 : 1));
        const untimed = d.items.filter((i) => !i.time);
        const ordered = [...timed, ...untimed];
        const dotColor = CITY_DOT[d.city ?? ""] ?? "bg-zinc-400";

        return (
          <div key={d.id}>
            <div className="mb-3 flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
              <h2 className="font-semibold">
                Day {d.day_number} <span className="text-zinc-400">· {d.city}</span>
              </h2>
            </div>

            {ordered.length === 0 ? (
              <p className="ml-5 text-sm text-zinc-400">Nothing planned yet</p>
            ) : (
              <ol className="relative ml-2 flex flex-col gap-5 border-l-2 border-zinc-200 pl-6 dark:border-zinc-800">
                {ordered.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[29px] top-1 h-3 w-3 rounded-full ${dotColor} ring-4 ring-white dark:ring-black`}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      {item.time && (
                        <span className="flex items-center gap-1 text-xs font-semibold text-zinc-500">
                          <Clock size={11} />
                          {formatTime(item.time)}
                        </span>
                      )}
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {item.title}
                      </span>
                      {item.rating && (
                        <span className="flex items-center gap-0.5 text-xs font-medium text-amber-600">
                          <Star size={11} fill="currentColor" />
                          {item.rating}
                        </span>
                      )}
                    </div>
                    {item.notes && (
                      <p className="mt-0.5 text-sm text-zinc-500">{item.notes}</p>
                    )}
                    <PlaceLink
                      name={item.title}
                      city={d.city}
                      placeId={item.google_place_id}
                      className="mt-1"
                    />
                    {item.photo_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.photo_url}
                        alt=""
                        className="mt-2 h-20 w-32 rounded-lg object-cover"
                      />
                    )}
                  </motion.li>
                ))}
              </ol>
            )}
          </div>
        );
      })}
    </div>
  );
}
