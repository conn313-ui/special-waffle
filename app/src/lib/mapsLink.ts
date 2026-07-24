// A plain Google Maps search/place URL - no API key or billing needed,
// unlike the Maps JavaScript/Places API used elsewhere in the app. Works
// immediately regardless of whether NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is set.
export function googleMapsUrl(name: string, city?: string | null, placeId?: string | null) {
  if (placeId) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      name
    )}&query_place_id=${encodeURIComponent(placeId)}`;
  }
  const query = [name, city, "Japan"].filter(Boolean).join(" ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
