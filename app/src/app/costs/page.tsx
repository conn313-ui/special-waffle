export default function CostsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Costs</p>
        <h1 className="text-2xl font-bold tracking-tight">Who paid for what</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Not wired up yet — this screen goes live once accounts and the database are set up
          (Phase 4-5).
        </p>
      </header>

      <div className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        <p className="text-4xl">💴</p>
        <p className="mt-2 font-semibold">No expenses logged yet</p>
        <p className="mt-1 text-sm text-zinc-500">
          Once this is live: log an expense, split it evenly or custom, and see a running
          &quot;who owes who&quot; summary here.
        </p>
      </div>

      <button
        disabled
        className="rounded-xl border border-dashed border-zinc-300 py-3 text-sm text-zinc-400 dark:border-zinc-700"
      >
        + Add an expense (coming soon)
      </button>
    </div>
  );
}
