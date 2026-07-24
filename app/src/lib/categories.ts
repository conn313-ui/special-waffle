import { Utensils, Ticket, Building2, MapPin, type LucideIcon } from "lucide-react";

export const CATEGORY_META: Record<string, { label: string; icon: LucideIcon }> = {
  food: { label: "Food", icon: Utensils },
  activity: { label: "Activity", icon: Ticket },
  hotel: { label: "Hotel", icon: Building2 },
  other: { label: "Other", icon: MapPin },
};

export const CATEGORY_OPTIONS = [
  { value: "food", label: "Food" },
  { value: "activity", label: "Activity" },
  { value: "hotel", label: "Hotel" },
  { value: "other", label: "Other" },
] as const;
