import Link from "next/link";
import {
  Backpack,
  Briefcase,
  CalendarRange,
  CloudSun,
  Lightbulb,
  Plane,
  Wallet,
} from "lucide-react";
import { getCurrentTrip } from "@/lib/trip";
import { createClient } from "@/lib/supabase/server";
import { TABS } from "@/lib/nav";
import { CITY_IMAGES } from "@/lib/cityImages";
import { CITY_COORDS } from "@/lib/cities";
import { getJpyToUsdRate } from "@/lib/currency";
import { getWeather, weatherIcon } from "@/lib/weather";
import TripUpdates from "@/components/TripUpdates";
import InviteForm from "@/components/InviteForm";
import { StaggerReveal, StaggerItem } from "@/components/StaggerReveal";

const QUICK_LINK_DESC: Record<string, string> = {
  "/itinerary": "Day-by-day plan",
  "/ideas": "Restaurants + activities to vote on",
  "/explore": "Anime, otaku spots & nightlife",
  "/bookings": "Flights and places to stay",
  "/costs": "Who paid what",
  "/packing": "Before-you-go checklist",
  "/availability": "Mark your dates",
  "/info": "Phrases, currency, hotels, apps",
  "/emergency": "Numbers, embassy, safety phrases",
};

const QUICK_LINKS = TABS.filter((t) => t.href !== "/");

export default async function Home() {
  const trip = await getCurrentTrip();

  if (!trip) {
    return (
      <p className="text-sm text-zinc-500">
        No trip found for your account yet — ask the organizer to add you.
      </p>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const now = new Date().toISOString();
  const today = now.slice(0, 10);

  const [
    { data: days },
    { data: members },
    { data: updates },
    { data: firstDayItems },
    { data: checklistItems },
    { data: expenses },
    { data: expenseSplits },
    { data: ideas },
    { data: ideaVotes },
    { data: nextFlight },
    { data: nextStay },
  ] = await Promise.all([
    supabase
      .from("itinerary_days")
      .select("id, day_number, city")
      .eq("trip_id", trip.id)
      .order("day_number", { ascending: true }),
    supabase.from("trip_members").select("user_id, display_name").eq("trip_id", trip.id),
    supabase
      .from("trip_updates")
      .select("id, message, created_by, created_at")
      .eq("trip_id", trip.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("itinerary_days")
      .select("day_number, city, itinerary_items(title, sort_order)")
      .eq("trip_id", trip.id)
      .order("day_number", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase.from("checklist_items").select("id, done").eq("trip_id", trip.id),
    supabase.from("expenses").select("id, amount, paid_by").eq("trip_id", trip.id),
    supabase
      .from("expense_splits")
      .select("user_id, share_amount, expense_id, expenses!inner(trip_id)")
      .eq("expenses.trip_id", trip.id),
    supabase.from("ideas").select("id, title, category, city").eq("trip_id", trip.id),
    supabase
      .from("idea_votes")
      .select("idea_id, ideas!inner(trip_id)")
      .eq("ideas.trip_id", trip.id),
    supabase
      .from("flights")
      .select("airline, flight_number, departure_airport, arrival_airport, departure_at")
      .eq("trip_id", trip.id)
      .gte("departure_at", now)
      .order("departure_at", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("accommodations")
      .select("name, city, check_in, check_out")
      .eq("trip_id", trip.id)
      .gte("check_in", today)
      .order("check_in", { ascending: true })
      .limit(1)
      .maybeSingle(),
  ]);

  const cities = Array.from(new Set((days ?? []).map((d) => d.city).filter(Boolean)));
  const firstCity = cities[0];
  const coords = firstCity ? CITY_COORDS[firstCity] : undefined;

  const [rate, todayWeather] = await Promise.all([
    getJpyToUsdRate(),
    coords ? getWeather(coords.lat, coords.lng, 1) : Promise.resolve(null),
  ]);

  const doneCount = (checklistItems ?? []).filter((i) => i.done).length;
  const totalChecklist = (checklistItems ?? []).length;

  const paidByMe = (expenses ?? [])
    .filter((e) => e.paid_by === user?.id)
    .reduce((sum, e) => sum + e.amount, 0);
  const owedByMe = (expenseSplits ?? [])
    .filter((s) => s.user_id === user?.id)
    .reduce((sum, s) => sum + s.share_amount, 0);
  const myBalance = paidByMe - owedByMe;

  const voteCounts = new Map<string, number>();
  for (const v of ideaVotes ?? []) {
    voteCounts.set(v.idea_id, (voteCounts.get(v.idea_id) ?? 0) + 1);
  }
  const topIdea = (ideas ?? [])
    .map((i) => ({ ...i, votes: voteCounts.get(i.id) ?? 0 }))
    .sort((a, b) => b.votes - a.votes)[0];

  const comingUpItems = (firstDayItems?.itinerary_items ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <header className="relative overflow-hidden rounded-2xl p-6 text-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={CITY_IMAGES.Tokyo}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-700/75 to-sky-600/60" />
        <div className="relative">
          <p className="flex items-center gap-1.5 text-sm font-medium text-blue-100">
            <Plane size={14} />
            Trip Home
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">{trip.name}</h1>
          <p className="mt-2 text-blue-50">
            {(days ?? []).length} days · {cities.join(" → ")}
          </p>
          <p className="mt-1 text-sm text-blue-100">
            Dates: still being finalized — see Availability
          </p>
        </div>
      </header>

      <TripUpdates
        tripId={trip.id}
        updates={updates ?? []}
        members={members ?? []}
        currentUserId={user?.id ?? ""}
      />

      {/* Everything-at-a-glance dashboard */}
      <StaggerReveal className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Coming up */}
        <StaggerItem>
        <Link
          href="/itinerary"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <CalendarRange size={13} />
            Day 1{firstDayItems?.city ? ` · ${firstDayItems.city}` : ""}
          </span>
          {comingUpItems.length > 0 ? (
            <ul className="flex flex-col gap-0.5 text-sm text-zinc-700 dark:text-zinc-300">
              {comingUpItems.map((item, i) => (
                <li key={i} className="truncate">
                  {item.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-400">Nothing planned yet</p>
          )}
        </Link>
        </StaggerItem>

        {/* Weather + currency */}
        <StaggerItem>
        <Link
          href="/info"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <CloudSun size={13} />
            {firstCity ?? "Weather"} today
          </span>
          <div className="flex items-center justify-between">
            {todayWeather?.[0] ? (
              (() => {
                const { icon: Icon } = weatherIcon(todayWeather[0].code);
                return (
                  <span className="flex items-center gap-2 text-lg font-semibold">
                    <Icon size={22} className="text-blue-500" />
                    {todayWeather[0].high}° / {todayWeather[0].low}°
                  </span>
                );
              })()
            ) : (
              <span className="text-sm text-zinc-400">Unavailable</span>
            )}
            <span className="text-sm text-zinc-500">
              ¥1,000 ≈ ${rate ? (1000 * rate).toFixed(2) : "—"}
            </span>
          </div>
        </Link>
        </StaggerItem>

        {/* Packing progress */}
        <StaggerItem>
        <Link
          href="/packing"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <Backpack size={13} />
            Packing & prep
          </span>
          <p className="text-lg font-semibold">
            {doneCount}/{totalChecklist} done
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: totalChecklist ? `${(doneCount / totalChecklist) * 100}%` : "0%",
              }}
            />
          </div>
        </Link>
        </StaggerItem>

        {/* Costs at a glance */}
        <StaggerItem>
        <Link
          href="/costs"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <Wallet size={13} />
            Your balance
          </span>
          <p
            className={`text-lg font-semibold ${
              myBalance > 0.01
                ? "text-emerald-600 dark:text-emerald-400"
                : myBalance < -0.01
                  ? "text-red-500"
                  : "text-zinc-500"
            }`}
          >
            {myBalance > 0.01
              ? `+$${myBalance.toFixed(2)}`
              : myBalance < -0.01
                ? `-$${Math.abs(myBalance).toFixed(2)}`
                : "All even"}
          </p>
          <p className="text-xs text-zinc-500">
            {(expenses ?? []).length} expense{(expenses ?? []).length === 1 ? "" : "s"} logged
          </p>
        </Link>
        </StaggerItem>

        {/* Top idea */}
        <StaggerItem>
        <Link
          href="/ideas"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <Lightbulb size={13} />
            Top idea
          </span>
          {topIdea ? (
            <>
              <p className="font-semibold">{topIdea.title}</p>
              <p className="text-xs text-zinc-500">
                {topIdea.votes} vote{topIdea.votes === 1 ? "" : "s"}
                {topIdea.city ? ` · ${topIdea.city}` : ""}
              </p>
            </>
          ) : (
            <p className="text-sm text-zinc-400">No ideas yet</p>
          )}
        </Link>
        </StaggerItem>

        {/* Next booking */}
        <StaggerItem>
        <Link
          href="/bookings"
          className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
        >
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            <Briefcase size={13} />
            Next booking
          </span>
          {nextFlight ? (
            <>
              <p className="font-semibold">
                {nextFlight.airline} {nextFlight.flight_number}
              </p>
              <p className="text-xs text-zinc-500">
                {nextFlight.departure_airport} → {nextFlight.arrival_airport}
              </p>
            </>
          ) : nextStay ? (
            <>
              <p className="font-semibold">{nextStay.name}</p>
              <p className="text-xs text-zinc-500">
                Check in {nextStay.check_in}
                {nextStay.city ? ` · ${nextStay.city}` : ""}
              </p>
            </>
          ) : (
            <p className="text-sm text-zinc-400">Nothing logged yet</p>
          )}
        </Link>
        </StaggerItem>
      </StaggerReveal>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Who&apos;s going
        </h2>
        <div className="flex flex-wrap gap-2">
          {(members ?? []).map((m) => (
            <span
              key={m.user_id}
              className="rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            >
              {m.display_name ?? "Member"}
            </span>
          ))}
        </div>
      </section>

      <InviteForm />

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Get around
        </h2>
        <StaggerReveal className="grid grid-cols-2 gap-3">
          {QUICK_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <StaggerItem key={link.href}>
                <Link
                  href={link.href}
                  className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-blue-300 dark:bg-zinc-900 dark:ring-zinc-800"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon size={18} />
                  </span>
                  <span className="font-semibold">{link.label}</span>
                  <span className="text-xs text-zinc-500">{QUICK_LINK_DESC[link.href]}</span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </section>
    </div>
  );
}
