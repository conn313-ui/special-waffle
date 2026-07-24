"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TABS } from "@/lib/nav";

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-zinc-200 bg-white/90 backdrop-blur-md md:hidden dark:border-zinc-800 dark:bg-black/90">
      <ul className="mx-auto flex max-w-3xl overflow-x-auto px-1 py-1.5">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <li key={tab.href} className="flex-1 min-w-[60px]">
              <Link
                href={tab.href}
                className={`mx-0.5 flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] transition-colors ${
                  active
                    ? "bg-blue-50 font-semibold text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                    : "text-zinc-500 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-900"
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2.25 : 1.75} />
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
