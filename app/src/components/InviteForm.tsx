"use client";

import { useState, type FormEvent } from "react";
import { UserPlus } from "lucide-react";
import { inviteFriend } from "@/lib/actions/invite";

export default function InviteForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    setMessage(null);

    try {
      const result = await inviteFriend(email.trim());
      if (result.ok) {
        setMessage({
          type: "success",
          text: `${email.trim()} can now sign in — send them the app link so they can enter that email and get their code.`,
        });
        setEmail("");
      } else {
        setMessage({ type: "error", text: result.message ?? "Couldn't invite that email." });
      }
    } catch (err) {
      console.error("[InviteForm] failed:", err);
      setMessage({ type: "error", text: "Something went wrong — try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        <UserPlus size={14} />
        Invite a friend
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
      >
        <input
          type="email"
          required
          placeholder="friend@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button
          type="submit"
          disabled={busy || !email.trim()}
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Inviting…" : "Invite"}
        </button>
      </form>
      {message && (
        <p
          className={`mt-2 text-sm ${
            message.type === "success"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      )}
    </section>
  );
}
