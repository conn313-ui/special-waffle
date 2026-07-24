"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/itinerary", label: "Itinerary", icon: "🗓️" },
  { href: "/ideas", label: "Ideas", icon: "💡" },
  { href: "/costs", label: "Costs", icon: "💴" },
  { href: "/packing", label: "Packing", icon: "🎒" },
  { href: "/availability", label: "Dates", icon: "📅" },
  { href: "/info", label: "Info", icon: "ℹ️" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-black/90">
      <ul className="mx-auto flex max-w-3xl overflow-x-auto px-1 py-1.5">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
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
                <span className="text-lg leading-none">{tab.icon}</span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
