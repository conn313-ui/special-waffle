"use client";

import { useRouter } from "next/navigation";
import { LogOut, Plane } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function TopBar({
  tripName,
  email,
}: {
  tripName: string;
  email: string;
}) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between border-b border-zinc-200 pb-3 md:hidden dark:border-zinc-800">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-sky-400 text-white">
          <Plane size={14} />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{tripName}</p>
          <p className="text-[11px] text-zinc-500">{email}</p>
        </div>
      </div>
      <button
        onClick={signOut}
        className="flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
      >
        <LogOut size={14} />
        Sign out
      </button>
    </div>
  );
}
