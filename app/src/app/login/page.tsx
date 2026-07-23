"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setStatus(error ? "error" : "sent");
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-20">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">Japan Trip</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Invite-only. Enter the email that was invited.
        </p>
      </div>

      {status === "sent" ? (
        <div className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
          <p className="text-2xl">📬</p>
          <p className="mt-2 font-semibold">Check your email</p>
          <p className="mt-1 text-sm text-zinc-500">
            We sent a sign-in link to {email}. No password needed.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-sm flex-col gap-3"
        >
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-lg bg-rose-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {status === "sending" ? "Sending link…" : "Send sign-in link"}
          </button>
          {status === "error" && (
            <p className="text-sm text-red-600">
              Something went wrong sending the link — try again.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
