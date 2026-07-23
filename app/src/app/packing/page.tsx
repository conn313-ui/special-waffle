"use client";

import { useState } from "react";
import { checklist } from "@/lib/data/checklist";

export default function PackingPage() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const total = checklist.reduce((sum, g) => sum + g.items.length, 0);
  const doneCount = Object.values(done).filter(Boolean).length;

  function toggle(id: string) {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Packing & Prep</p>
        <h1 className="text-2xl font-bold tracking-tight">Before-you-go checklist</h1>
        <p className="mt-1 text-sm text-zinc-500">
          {doneCount}/{total} done · seeded from your notes. Checks don&apos;t save yet —
          that comes once accounts are set up.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        {checklist.map((group) => (
          <section key={group.dueBy}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {group.dueBy}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {group.items.map((item) => (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-2 rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                    <input
                      type="checkbox"
                      checked={!!done[item.id]}
                      onChange={() => toggle(item.id)}
                      className="mt-1 h-4 w-4 accent-rose-600"
                    />
                    <span>
                      <span
                        className={
                          done[item.id]
                            ? "text-zinc-400 line-through"
                            : "text-zinc-800 dark:text-zinc-200"
                        }
                      >
                        {item.title}
                      </span>
                      {item.notes && (
                        <span className="block text-xs text-zinc-500">{item.notes}</span>
                      )}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
