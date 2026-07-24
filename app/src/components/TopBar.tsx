"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function TopBar({ email }: { email: string }) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-sm">
          🗾
        </span>
        <span className="text-xs text-zinc-500">{email}</span>
      </div>
      <button
        onClick={signOut}
        className="text-xs font-medium text-zinc-500 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
      >
        Sign out
      </button>
    </div>
  );
}
