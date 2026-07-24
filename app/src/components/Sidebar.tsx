"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Plane } from "lucide-react";
import { TABS } from "@/lib/nav";
import { createClient } from "@/lib/supabase/client";

export default function Sidebar({
  tripName,
  email,
}: {
  tripName: string;
  email: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-zinc-200 bg-white/90 backdrop-blur-md md:flex dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-sm">
          <Plane size={18} />
        </span>
        <span className="truncate font-semibold text-zinc-900 dark:text-zinc-100">
          {tripName}
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        <ul className="flex flex-col gap-0.5">
          {TABS.map((tab) => {
            const active =
              tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
            const Icon = tab.icon;
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  <Icon size={18} strokeWidth={active ? 2.25 : 1.75} />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-zinc-100 px-4 py-4 dark:border-zinc-900">
        <p className="truncate text-xs text-zinc-400">{email}</p>
        <button
          onClick={signOut}
          className="mt-2 flex items-center gap-2 text-xs font-medium text-zinc-500 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
