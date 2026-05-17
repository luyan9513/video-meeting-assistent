import { sampleMeetings, sampleOutput, sampleTasks } from "@/data/sample";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ActionItem, MeetingOutput, MeetingSnapshot } from "@/types/meeting";

export async function getMeetingsForCurrentUser(): Promise<MeetingSnapshot[]> {
  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return sampleMeetings;
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return sampleMeetings;
  }

  const { data, error } = await supabase
    .from("meetings")
    .select("*")
    .eq("user_id", user.id)
    .order("start_at", { ascending: true });

  if (error || !data?.length) {
    return sampleMeetings;
  }

  return data.map((meeting) => ({
    id: meeting.id,
    title: meeting.title,
    description: meeting.description ?? undefined,
    startAt: meeting.start_at,
    endAt: meeting.end_at,
    attendees: meeting.attendees ?? [],
    meetingUrl: meeting.meeting_url ?? undefined,
    source: meeting.source,
    sourceEventId: meeting.source_event_id ?? undefined,
    status: meeting.status
  }));
}

export async function getMeetingDetail(id: string): Promise<{
  meeting: MeetingSnapshot;
  output: MeetingOutput;
  tasks: ActionItem[];
}> {
  const meetings = await getMeetingsForCurrentUser();
  const meeting = meetings.find((item) => item.id === id) ?? sampleMeetings[0]!;

  return {
    meeting,
    output: sampleOutput,
    tasks: sampleTasks.filter((task) => !task.meetingId || task.meetingId === meeting.id)
  };
}

