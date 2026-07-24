import { Lock } from "lucide-react";

export default function NotInvitedPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-20 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
        <Lock size={22} />
      </span>
      <h1 className="text-xl font-bold">This trip is invite-only</h1>
      <p className="max-w-sm text-sm text-zinc-500">
        That email isn&apos;t on the guest list yet. Ask whoever&apos;s
        organizing the trip to add it, then try signing in again.
      </p>
    </div>
  );
}
