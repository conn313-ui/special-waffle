"use client";

import { useMemo, useState, useTransition, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Receipt, Wallet, X } from "lucide-react";
import { addExpense, deleteExpense } from "./actions";

export type Expense = {
  id: string;
  description: string;
  amount: number;
  paid_by: string;
};

export type Split = {
  expense_id: string;
  user_id: string;
  share_amount: number;
};

export type Member = {
  user_id: string;
  display_name: string | null;
};

function nameFor(members: Member[], userId: string) {
  return members.find((m) => m.user_id === userId)?.display_name ?? "Someone";
}

function settleUp(balances: Record<string, number>) {
  const creditors = Object.entries(balances)
    .filter(([, v]) => v > 0.01)
    .map(([id, v]) => ({ id, amount: v }))
    .sort((a, b) => b.amount - a.amount);
  const debtors = Object.entries(balances)
    .filter(([, v]) => v < -0.01)
    .map(([id, v]) => ({ id, amount: -v }))
    .sort((a, b) => b.amount - a.amount);

  const transfers: { from: string; to: string; amount: number }[] = [];
  let ci = 0;
  let di = 0;
  while (ci < creditors.length && di < debtors.length) {
    const amount = Math.min(creditors[ci].amount, debtors[di].amount);
    transfers.push({ from: debtors[di].id, to: creditors[ci].id, amount });
    creditors[ci].amount -= amount;
    debtors[di].amount -= amount;
    if (creditors[ci].amount < 0.01) ci++;
    if (debtors[di].amount < 0.01) di++;
  }
  return transfers;
}

export default function CostsView({
  tripId,
  expenses,
  splits,
  members,
  currentUserId,
}: {
  tripId: string;
  expenses: Expense[];
  splits: Split[];
  members: Member[];
  currentUserId: string;
}) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  const balances = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const m of members) totals[m.user_id] = 0;
    for (const e of expenses) totals[e.paid_by] = (totals[e.paid_by] ?? 0) + e.amount;
    for (const s of splits) totals[s.user_id] = (totals[s.user_id] ?? 0) - s.share_amount;
    return totals;
  }, [expenses, splits, members]);

  const transfers = useMemo(() => settleUp(balances), [balances]);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!description.trim() || !amt || amt <= 0) return;
    setBusy(true);
    setError("");

    try {
      await addExpense({ tripId, description: description.trim(), amount: amt });
      setDescription("");
      setAmount("");
    } catch (err) {
      console.error("[CostsView] failed to add expense:", err);
      setError("Couldn't add that expense — try again.");
    } finally {
      setBusy(false);
    }
  }

  function handleDelete(expenseId: string) {
    startTransition(() => {
      deleteExpense(expenseId);
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <Wallet size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Who paid for what</h1>
          <p className="text-sm text-zinc-500">
            ${total.toFixed(2)} across {expenses.length} expense
            {expenses.length === 1 ? "" : "s"} · split evenly among everyone.
          </p>
        </div>
      </header>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Settle up
        </h2>
        {transfers.length === 0 ? (
          <p className="flex items-center gap-2 rounded-2xl bg-white p-4 text-sm text-zinc-500 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <CheckCircle2 size={16} className="text-emerald-500" />
            Everyone&apos;s even.
          </p>
        ) : (
          <ul className="flex flex-col gap-1.5">
            {transfers.map((t, i) => (
              <li
                key={i}
                className="flex items-center gap-2 rounded-lg bg-white p-2.5 text-sm shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
              >
                <span className="font-medium">{nameFor(members, t.from)}</span>
                <ArrowRight size={14} className="text-zinc-400" />
                <span className="font-medium">{nameFor(members, t.to)}</span>
                <span className="ml-auto font-semibold text-blue-600 dark:text-blue-400">
                  ${t.amount.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          Expenses
        </h2>
        <div className="flex flex-col gap-2">
          {expenses.map((e) => (
            <div
              key={e.id}
              className="group flex items-center justify-between rounded-lg bg-white p-3 text-sm shadow-sm ring-1 ring-zinc-200 transition-shadow hover:shadow-md dark:bg-zinc-900 dark:ring-zinc-800"
            >
              <div>
                <span className="font-medium">{e.description}</span>
                <span className="ml-2 text-zinc-500">
                  paid by {nameFor(members, e.paid_by)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">${e.amount.toFixed(2)}</span>
                {e.paid_by === currentUserId && (
                  <button
                    onClick={() => handleDelete(e.id)}
                    className="text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-500"
                    aria-label="Delete expense"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
          {expenses.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-10 text-center text-sm text-zinc-500">
              <Receipt size={24} className="text-zinc-300" />
              No expenses logged yet.
            </div>
          )}
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
      >
        <input
          type="text"
          placeholder="What was it for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        <input
          type="number"
          step="0.01"
          min="0"
          placeholder="Amount (USD)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={busy || !description.trim() || !amount}
          className="rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Adding…" : "Add expense (you paid)"}
        </button>
      </form>
    </div>
  );
}
