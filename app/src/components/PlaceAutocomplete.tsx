"use client";

import { useEffect, useRef, useState } from "react";
import { useMapsLibrary } from "@vis.gl/react-google-maps";

export type PlaceResult = {
  name: string;
  lat: number;
  lng: number;
  placeId: string;
  photoUrl?: string;
  rating?: number;
  priceLevel?: number;
  address?: string;
};

// Only render this inside <GoogleMapsProvider> when hasGoogleMaps is true —
// useMapsLibrary requires a real APIProvider ancestor.
export default function PlaceAutocomplete({
  onPlaceSelect,
  placeholder = "Search for a place…",
}: {
  onPlaceSelect: (place: PlaceResult) => void;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const placesLib = useMapsLibrary("places");
  const [autocomplete, setAutocomplete] =
    useState<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    if (!placesLib || !inputRef.current) return;
    const ac = new placesLib.Autocomplete(inputRef.current, {
      fields: [
        "place_id",
        "name",
        "geometry",
        "photos",
        "rating",
        "price_level",
        "formatted_address",
      ],
    });
    setAutocomplete(ac);
    return () => {
      google.maps.event.clearInstanceListeners(ac);
    };
  }, [placesLib]);

  useEffect(() => {
    if (!autocomplete) return;
    const listener = autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry?.location) return;
      onPlaceSelect({
        name: place.name ?? "",
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
        placeId: place.place_id ?? "",
        photoUrl: place.photos?.[0]?.getUrl({ maxWidth: 400 }),
        rating: place.rating,
        priceLevel: place.price_level,
        address: place.formatted_address,
      });
    });
    return () => listener.remove();
  }, [autocomplete, onPlaceSelect]);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder={placeholder}
      className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
    />
  );
}
