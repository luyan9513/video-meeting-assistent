import { NextResponse } from "next/server";
import { sampleMeetings } from "@/data/sample";
import { fetchGoogleCalendarMeetings } from "@/lib/google-calendar";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = createSupabaseServerClient({ writableCookies: true });

  if (!supabase) {
    return NextResponse.json({ source: "sample", meetings: sampleMeetings });
  }

  const {
    data: { session }
  } = await supabase.auth.getSession();

  if (!session?.provider_token) {
    return NextResponse.json({ source: "sample", meetings: sampleMeetings });
  }

  try {
    const meetings = await fetchGoogleCalendarMeetings(session.provider_token);
    return NextResponse.json({ source: "google_calendar", meetings });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to read Google Calendar",
        source: "sample",
        meetings: sampleMeetings
      },
      { status: 502 }
    );
  }
}
