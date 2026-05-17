"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function getOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

function redirectWithLoginError(message: string): never {
  redirect(`/login?error=${encodeURIComponent(message)}`);
}

export async function signInWithGoogle() {
  const supabase = createSupabaseServerClient({ writableCookies: true });
  if (!supabase) {
    redirect("/login?error=supabase-not-configured");
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${getOrigin()}/auth/callback`,
      scopes:
        process.env.GOOGLE_CALENDAR_SCOPE ||
        "openid email profile https://www.googleapis.com/auth/calendar.readonly",
      queryParams: {
        access_type: "offline",
        prompt: "consent"
      }
    }
  });

  if (error || !data.url) {
    redirectWithLoginError(error?.message ?? "Google OAuth did not return a login URL");
  }

  redirect(data.url);
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const supabase = createSupabaseServerClient({ writableCookies: true });

  if (!email || !supabase) {
    redirect("/login?error=email-login-unavailable");
  }

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${getOrigin()}/auth/callback`
    }
  });

  if (error) {
    redirectWithLoginError(error.message);
  }

  redirect("/login?sent=1");
}
