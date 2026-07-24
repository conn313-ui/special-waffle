"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addExpense(input: {
  tripId: string;
  description: string;
  amount: number;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");

  const { data: members } = await supabase
    .from("trip_members")
    .select("user_id")
    .eq("trip_id", input.tripId);

  if (!members || members.length === 0) throw new Error("No trip members found");

  const { data: expense, error } = await supabase
    .from("expenses")
    .insert({
      trip_id: input.tripId,
      paid_by: user.id,
      description: input.description,
      amount: input.amount,
      currency: "USD",
    })
    .select("id")
    .single();

  if (error) throw error;

  const share = Math.round((input.amount / members.length) * 100) / 100;
  const splits = members.map((m) => ({
    expense_id: expense.id,
    user_id: m.user_id,
    share_amount: share,
  }));

  const { error: splitError } = await supabase.from("expense_splits").insert(splits);
  if (splitError) throw splitError;

  revalidatePath("/costs");
}

export async function deleteExpense(expenseId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("expenses").delete().eq("id", expenseId);
  if (error) throw error;
  revalidatePath("/costs");
}
