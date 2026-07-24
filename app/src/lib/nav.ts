import {
  Home,
  CalendarRange,
  Lightbulb,
  Briefcase,
  Wallet,
  Backpack,
  CalendarCheck,
  Info,
  ShieldAlert,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type NavTab = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const TABS: NavTab[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/itinerary", label: "Itinerary", icon: CalendarRange },
  { href: "/ideas", label: "Ideas", icon: Lightbulb },
  { href: "/explore", label: "Explore", icon: Sparkles },
  { href: "/bookings", label: "Bookings", icon: Briefcase },
  { href: "/costs", label: "Costs", icon: Wallet },
  { href: "/packing", label: "Packing", icon: Backpack },
  { href: "/availability", label: "Dates", icon: CalendarCheck },
  { href: "/info", label: "Info", icon: Info },
  { href: "/emergency", label: "Emergency", icon: ShieldAlert },
];
