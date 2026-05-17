import type { SupabaseClient } from "@supabase/supabase-js";
import type { MeetingSnapshot } from "@/types/meeting";

export async function upsertMeetingSnapshots(
  supabase: SupabaseClient,
  userId: string,
  meetings: MeetingSnapshot[]
) {
  if (!meetings.length) {
    return [];
  }

  const rows = meetings.map((meeting) => ({
    user_id: userId,
    title: meeting.title,
    description: meeting.description ?? null,
    start_at: meeting.startAt,
    end_at: meeting.endAt,
    attendees: meeting.attendees,
    meeting_url: meeting.meetingUrl ?? null,
    source: meeting.source,
    source_event_id: meeting.sourceEventId ?? meeting.id,
    status: meeting.status
  }));

  const { data, error } = await supabase
    .from("meetings")
    .upsert(rows, { onConflict: "user_id,source,source_event_id" })
    .select();

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}
