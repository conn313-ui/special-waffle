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
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-black/95">
      <ul className="mx-auto flex max-w-3xl overflow-x-auto">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
          return (
            <li key={tab.href} className="flex-1 min-w-[64px]">
              <Link
                href={tab.href}
                className={`flex flex-col items-center gap-0.5 py-2 text-xs ${
                  active
                    ? "text-blue-600 dark:text-blue-400 font-semibold"
                    : "text-zinc-500 dark:text-zinc-400"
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
