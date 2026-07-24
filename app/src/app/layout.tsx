import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import TopBar from "@/components/TopBar";
import Sidebar from "@/components/Sidebar";
import GoogleMapsProvider from "@/components/GoogleMapsProvider";
import { createClient } from "@/lib/supabase/server";
import { getCurrentTrip } from "@/lib/trip";
import { CITY_IMAGES } from "@/lib/cityImages";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Japan Trip Planner",
  description: "Trip planner for the Japan group trip",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const trip = user ? await getCurrentTrip() : null;
  const tripName = trip?.name ?? "Trip Planner";

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="app-bg min-h-full flex flex-col"
        style={{ ["--bg-image" as string]: `url(${CITY_IMAGES.Hakone})` }}
      >
        <GoogleMapsProvider>
          {user?.email && <Sidebar tripName={tripName} email={user.email} />}
          <main className="w-full flex-1 px-4 pb-20 pt-6 md:ml-64 md:px-8">
            <div className="mx-auto w-full max-w-3xl">
              {user?.email && (
                <div className="mb-4">
                  <TopBar tripName={tripName} email={user.email} />
                </div>
              )}
              {children}
            </div>
          </main>
          {user && <NavBar />}
        </GoogleMapsProvider>
      </body>
    </html>
  );
}
