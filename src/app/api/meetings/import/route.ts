import { NextResponse } from "next/server";
import { upsertMeetingSnapshots } from "@/lib/meetings/import";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { MeetingSnapshot } from "@/types/meeting";

export async function POST(request: Request) {
  const supabase = createSupabaseServerClient({ writableCookies: true });

  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Login required" }, { status: 401 });
  }

  const meeting = (await request.json()) as MeetingSnapshot;
  try {
    const [savedMeeting] = await upsertMeetingSnapshots(supabase, user.id, [meeting]);
    return NextResponse.json({ meeting: savedMeeting });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to import meeting" },
      { status: 500 }
    );
  }
}
