import { NextResponse } from "next/server";
import type { EmailOtpType, Session } from "@supabase/supabase-js";
import { fetchGoogleCalendarMeetings } from "@/lib/google-calendar";
import { upsertMeetingSnapshots } from "@/lib/meetings/import";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function redirectWithError(origin: string, message: string) {
  return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(message)}`);
}

async function importGoogleCalendarMeetings(
  supabase: NonNullable<ReturnType<typeof createSupabaseServerClient>>,
  session: Session | null
) {
  if (!session?.provider_token || !session.user) {
    return;
  }

  try {
    const meetings = await fetchGoogleCalendarMeetings(session.provider_token);
    await upsertMeetingSnapshots(supabase, session.user.id, meetings);
  } catch (error) {
    console.warn(error instanceof Error ? error.message : "Unable to import Google Calendar meetings");
  }
}

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type") as EmailOtpType | null;
  const callbackError = requestUrl.searchParams.get("error_description") ?? requestUrl.searchParams.get("error");
  const origin = requestUrl.origin;
  const supabase = createSupabaseServerClient({ writableCookies: true });

  if (callbackError) {
    return redirectWithError(origin, callbackError);
  }

  if (!supabase) {
    return redirectWithError(origin, "Supabase is not configured");
  }

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type
    });

    if (error) {
      console.warn(`Email auth callback failed: ${error.message}`);
      return redirectWithError(origin, error.message);
    }

    return NextResponse.redirect(`${origin}/`);
  }

  if (code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.warn(`Auth code callback failed: ${error.message}`);
      return redirectWithError(origin, error.message);
    }

    await importGoogleCalendarMeetings(supabase, data.session);

    return NextResponse.redirect(`${origin}/`);
  }

  return redirectWithError(origin, "Missing auth callback code or token");
}
