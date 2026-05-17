import type { CalendarEventLike, MeetingSnapshot } from "@/types/meeting";

export function mapGoogleEventToMeeting(event: CalendarEventLike): MeetingSnapshot {
  const sourceEventId = event.id ?? crypto.randomUUID();
  const videoEntry = event.conferenceData?.entryPoints?.find(
    (entry) => entry.entryPointType === "video" && entry.uri
  );

  return {
    id: sourceEventId,
    title: event.summary?.trim() || "Untitled meeting",
    description: event.description?.trim() || undefined,
    startAt: event.start?.dateTime ?? event.start?.date ?? "",
    endAt: event.end?.dateTime ?? event.end?.date ?? "",
    attendees:
      event.attendees?.map((attendee) => {
        if (attendee.displayName && attendee.email) {
          return `${attendee.displayName} <${attendee.email}>`;
        }

        return attendee.displayName ?? attendee.email ?? "Unknown attendee";
      }) ?? [],
    meetingUrl: event.hangoutLink ?? videoEntry?.uri ?? undefined,
    source: "google_calendar",
    sourceEventId,
    status: "scheduled"
  };
}

export function getMeetingTimeLabel(startAt: string, endAt: string) {
  const start = new Date(startAt);
  const end = new Date(endAt);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return `${startAt} - ${endAt}`;
  }

  return `${start.toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  })} - ${end.toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit"
  })}`;
}

