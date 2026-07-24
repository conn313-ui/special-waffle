"use client";

import { APIProvider, Map, Marker, InfoWindow } from "@vis.gl/react-google-maps";
import { useState } from "react";
import { MapPinOff } from "lucide-react";

export type MapPoint = {
  id: string;
  lat: number | null;
  lng: number | null;
  title: string;
  subtitle?: string;
};

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const TOKYO = { lat: 35.6762, lng: 139.6503 };

export default function TripMap({ points }: { points: MapPoint[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
        <MapPinOff size={24} className="text-zinc-300" />
        Map view needs a Google Maps API key to be set up — see{" "}
        <code className="text-xs">output/phase-5-google-maps-setup.md</code>.
      </div>
    );
  }

  const withCoords = points.filter(
    (p): p is MapPoint & { lat: number; lng: number } =>
      p.lat != null && p.lng != null
  );
  const center = withCoords.length ? withCoords[0] : TOKYO;
  const active = withCoords.find((p) => p.id === activeId);

  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
      <div className="h-96 w-full overflow-hidden rounded-2xl ring-1 ring-zinc-200 dark:ring-zinc-800">
        <Map
          defaultCenter={center}
          defaultZoom={withCoords.length ? 11 : 5}
          gestureHandling="greedy"
          disableDefaultUI={false}
          mapId="trip-planner-map"
        >
          {withCoords.map((p) => (
            <Marker
              key={p.id}
              position={{ lat: p.lat, lng: p.lng }}
              title={p.title}
              onClick={() => setActiveId(p.id)}
            />
          ))}
          {active && (
            <InfoWindow
              position={{ lat: active.lat, lng: active.lng }}
              onCloseClick={() => setActiveId(null)}
            >
              <div className="text-sm">
                <p className="font-semibold">{active.title}</p>
                {active.subtitle && <p className="text-zinc-500">{active.subtitle}</p>}
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
