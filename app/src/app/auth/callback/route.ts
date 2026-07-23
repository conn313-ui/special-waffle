import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const email = user?.email;
      const { data: allowed } = email
        ? await supabase
            .from("allowlist")
            .select("email")
            .eq("email", email)
            .maybeSingle()
        : { data: null };

      if (!allowed) {
        await supabase.auth.signOut();
        return NextResponse.redirect(`${origin}/not-invited`);
      }

      return NextResponse.redirect(`${origin}/`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
