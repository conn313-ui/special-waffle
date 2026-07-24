"use client";

import { useTransition } from "react";
import { Backpack } from "lucide-react";
import { toggleChecklistItem } from "./actions";

export type ChecklistItem = {
  id: string;
  title: string;
  due_by: string | null;
  notes: string | null;
  done: boolean;
};

export default function ChecklistView({ items }: { items: ChecklistItem[] }) {
  const [, startTransition] = useTransition();

  const groups = new Map<string, ChecklistItem[]>();
  for (const item of items) {
    const key = item.due_by ?? "Other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(item);
  }

  const total = items.length;
  const doneCount = items.filter((i) => i.done).length;

  function toggle(item: ChecklistItem) {
    startTransition(() => {
      toggleChecklistItem(item.id, !item.done);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Backpack size={20} />
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">Before-you-go checklist</h1>
          <p className="text-sm text-zinc-500">
            {doneCount}/{total} done · shared with everyone on the trip.
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: total ? `${(doneCount / total) * 100}%` : "0%" }}
            />
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        {Array.from(groups.entries()).map(([group, groupItems]) => (
          <section key={group}>
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {group}
            </h2>
            <ul className="flex flex-col gap-1.5">
              {groupItems.map((item) => (
                <li key={item.id}>
                  <label className="flex cursor-pointer items-start gap-2 rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggle(item)}
                      className="mt-1 h-4 w-4 accent-blue-600"
                    />
                    <span>
                      <span
                        className={
                          item.done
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
