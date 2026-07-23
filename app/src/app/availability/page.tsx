const MEMBERS = ["You", "Friend 2", "Friend 3", "Friend 4", "Friend 5"];

export default function AvailabilityPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">Availability</p>
        <h1 className="text-2xl font-bold tracking-tight">Find dates that work</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Dates aren&apos;t locked yet. Once accounts are set up, everyone marks their
          workable dates and this page shows the overlap automatically.
        </p>
      </header>

      <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-zinc-500">
              <th className="py-1 font-medium">Member</th>
              <th className="py-1 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map((m) => (
              <tr key={m} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="py-2">{m}</td>
                <td className="py-2 text-zinc-400">Hasn&apos;t marked dates yet</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        disabled
        className="rounded-xl border border-dashed border-zinc-300 py-3 text-sm text-zinc-400 dark:border-zinc-700"
      >
        Mark my dates (coming soon)
      </button>
    </div>
  );
}
