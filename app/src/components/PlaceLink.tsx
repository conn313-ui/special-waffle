import { ExternalLink } from "lucide-react";
import { googleMapsUrl } from "@/lib/mapsLink";

export default function PlaceLink({
  name,
  city,
  placeId,
  className = "",
}: {
  name: string;
  city?: string | null;
  placeId?: string | null;
  className?: string;
}) {
  return (
    <a
      href={googleMapsUrl(name, city, placeId)}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 ${className}`}
    >
      <ExternalLink size={11} />
      View on Maps
    </a>
  );
}
