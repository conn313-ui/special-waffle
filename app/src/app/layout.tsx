import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import TopBar from "@/components/TopBar";
import GoogleMapsProvider from "@/components/GoogleMapsProvider";
import { createClient } from "@/lib/supabase/server";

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

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
        <GoogleMapsProvider>
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-20 pt-6">
            {user?.email && (
              <div className="mb-4">
                <TopBar email={user.email} />
              </div>
            )}
            {children}
          </main>
          {user && <NavBar />}
        </GoogleMapsProvider>
      </body>
    </html>
  );
}
