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
    <div className="flex items-center justify-between border-b border-zinc-200 pb-3 text-xs text-zinc-500 dark:border-zinc-800">
      <span>Signed in as {email}</span>
      <button onClick={signOut} className="font-medium text-blue-600 dark:text-blue-400">
        Sign out
      </button>
    </div>
  );
}
