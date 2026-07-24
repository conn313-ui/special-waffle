"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail, Plane } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [status, setStatus] = useState<"idle" | "busy" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function sendCode(e: FormEvent) {
    e.preventDefault();
    setStatus("busy");
    setErrorMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({ email });

    if (error) {
      setStatus("error");
      setErrorMessage(error.message);
      return;
    }

    setStatus("idle");
    setStep("code");
  }

  async function verifyCode(e: FormEvent) {
    e.preventDefault();
    setStatus("busy");
    setErrorMessage("");

    const supabase = createClient();
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });

    if (error || !data.user) {
      setStatus("error");
      setErrorMessage(error?.message ?? "That code didn't work.");
      return;
    }

    const { data: allowed, error: allowlistError } = await supabase
      .from("allowlist")
      .select("email")
      .eq("email", data.user.email)
      .maybeSingle();

    if (allowlistError) {
      console.error("[login] allowlist check failed:", allowlistError);
      setStatus("error");
      setErrorMessage("Something went wrong checking your invite — try again.");
      return;
    }

    if (!allowed) {
      await supabase.auth.signOut();
      router.push("/not-invited");
      return;
    }

    // First time signing in — join the trip. Existing members already
    // have a trip_members row, so this only ever runs once per person.
    const { data: existingMembership } = await supabase
      .from("trip_members")
      .select("trip_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (!existingMembership) {
      const { data: trip } = await supabase.from("trips").select("id").limit(1).maybeSingle();

      if (trip) {
        const displayName = data.user.email?.split("@")[0] ?? "New member";
        const { error: joinError } = await supabase.from("trip_members").insert({
          trip_id: trip.id,
          user_id: data.user.id,
          display_name: displayName,
        });
        if (joinError) {
          console.error("[login] failed to join trip:", joinError);
        }
      }
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-20">
      <div className="text-center">
        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-sm">
          <Plane size={22} />
        </span>
        <h1 className="text-2xl font-bold tracking-tight">Japan Trip</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Invite-only. Enter the email that was invited.
        </p>
      </div>

      {step === "email" ? (
        <form onSubmit={sendCode} className="flex w-full max-w-sm flex-col gap-3">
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
            disabled={status === "busy"}
            className="rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {status === "busy" ? "Sending code…" : "Send sign-in code"}
          </button>
          {status === "error" && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}
        </form>
      ) : (
        <form onSubmit={verifyCode} className="flex w-full max-w-sm flex-col gap-3">
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <Mail size={22} className="text-blue-500" />
            <p className="text-sm text-zinc-500">
              We emailed a 6-digit code to {email}. Enter it below.
            </p>
          </div>
          <input
            type="text"
            required
            inputMode="numeric"
            autoFocus
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-center text-lg tracking-widest dark:border-zinc-700 dark:bg-zinc-900"
          />
          <button
            type="submit"
            disabled={status === "busy"}
            className="rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {status === "busy" ? "Checking…" : "Sign in"}
          </button>
          {status === "error" && (
            <p className="text-sm text-red-600">{errorMessage}</p>
          )}
          <button
            type="button"
            onClick={() => {
              setStep("email");
              setStatus("idle");
              setErrorMessage("");
            }}
            className="text-xs text-zinc-500 underline"
          >
            Use a different email
          </button>
        </form>
      )}
    </div>
  );
}
