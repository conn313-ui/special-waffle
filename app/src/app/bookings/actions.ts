"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addFlight(input: {
  tripId: string;
  airline?: string;
  flightNumber?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  departureAt?: string;
  arrivalAt?: string;
  confirmationCode?: string;
  notes?: string;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase.from("flights").insert({
    trip_id: input.tripId,
    airline: input.airline || null,
    flight_number: input.flightNumber || null,
    departure_airport: input.departureAirport || null,
    arrival_airport: input.arrivalAirport || null,
    departure_at: input.departureAt || null,
    arrival_at: input.arrivalAt || null,
    confirmation_code: input.confirmationCode || null,
    notes: input.notes || null,
    created_by: user.id,
  });

  if (error) throw error;
  revalidatePath("/bookings");
}

export async function deleteFlight(flightId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("flights").delete().eq("id", flightId);
  if (error) throw error;
  revalidatePath("/bookings");
}

export async function addAccommodation(input: {
  tripId: string;
  name: string;
  address?: string;
  city?: string;
  checkIn?: string;
  checkOut?: string;
  confirmationCode?: string;
  cost?: number;
  link?: string;
  notes?: string;
  lat?: number;
  lng?: number;
  googlePlaceId?: string;
  photoUrl?: string;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { error } = await supabase.from("accommodations").insert({
    trip_id: input.tripId,
    name: input.name,
    address: input.address || null,
    city: input.city || null,
    check_in: input.checkIn || null,
    check_out: input.checkOut || null,
    confirmation_code: input.confirmationCode || null,
    cost: input.cost ?? null,
    link: input.link || null,
    notes: input.notes || null,
    lat: input.lat ?? null,
    lng: input.lng ?? null,
    google_place_id: input.googlePlaceId ?? null,
    photo_url: input.photoUrl ?? null,
    created_by: user.id,
  });

  if (error) throw error;
  revalidatePath("/bookings");
}

export async function deleteAccommodation(accommodationId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("accommodations")
    .delete()
    .eq("id", accommodationId);
  if (error) throw error;
  revalidatePath("/bookings");
}
